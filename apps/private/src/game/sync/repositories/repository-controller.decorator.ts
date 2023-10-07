import {GameSyncProfile, PrismaClient} from "../../../../prisma/client";
import {
    BadRequestException,
    Body,
    Controller, Delete,
    Get,
    Inject,
    NotFoundException,
    Param, Patch,
    Post,
    UnauthorizedException
} from "@nestjs/common";
import {PrismaService} from "../../../prisma.service";
import {Payload} from "@core/security/auth/payload.decorator";
import {JwtPayload} from "@core/security/auth/jwt-payload.interface";
import {GameSyncProfilesService} from "../profiles/profiles.service";
import {ZodSchema} from "zod";

type Table = {
    [key in keyof PrismaClient]: key extends `$${string}` ? never : key extends symbol ? never : key
}[keyof PrismaClient]

type FindManyOptions<T extends Table> = Parameters<PrismaClient[T]['findMany']>[0]

type Options<T extends Table> = {
    accessor: keyof PrismaClient[T]['fields'],
    include: FindManyOptions<T> extends { include?: infer I } ? I : never,
    syncProfile: { use: boolean, inject: boolean },
    data: {
        getAll?: ZodSchema,
        get?: ZodSchema,
        create?: ZodSchema,
        update?: ZodSchema,
        delete?: ZodSchema,
    }
}

export default function RepositoryController<T extends Table>(name: string, tableName: T, options?: Partial<Options<T>>) {
    const finalOptions: Options<T> = {
        accessor: options?.accessor ?? 'id',
        include: options?.include,
        syncProfile: options?.syncProfile ?? { use: false, inject: false },
        data: options?.data ?? {}
    }
    return <T extends Function>(constructor: T) => {
        @Controller(name)
            // @ts-expect-error
        class Inner extends constructor {
            @Inject()
            public prismaService: PrismaService
            @Inject()
            public syncProfilesService: GameSyncProfilesService

            @Get()
            async getAll(@Payload() payload: JwtPayload) {
                const syncProfile: GameSyncProfile = await this.checkProfile(payload);

                // @ts-expect-error
                const items = await this.prismaService[tableName].findMany({
                    where: { syncProfileUuid: syncProfile?.uuid },
                    include: finalOptions.include
                });

                const parsedItems = finalOptions.data.getAll?.safeParse(items) ?? items;
                if (parsedItems.success === false || parsedItems.data === undefined) throw new NotFoundException();
                return parsedItems.data;
            }

            @Get(':id')
            async getById(@Param('id') id: string, @Payload() payload: JwtPayload) {
                const syncProfile: GameSyncProfile = await this.checkProfile(payload);

                const table = this.prismaService[tableName];
                const accessorQuery = this.getAccessorQuery(id);
                // @ts-expect-error
                const item = await table.findUnique({
                    where: { [finalOptions.accessor]: accessorQuery, syncProfileUuid: syncProfile?.uuid },
                    include: finalOptions.include
                });

                const parsedItem = finalOptions.data.get?.safeParse(item) ?? undefined
                if (parsedItem === undefined || parsedItem.success === false) throw new NotFoundException();
                return parsedItem.data;
            }

            @Post()
            async create(@Payload() payload: JwtPayload, @Body() body: Record<string, string>) {
                const parsedBody = finalOptions.data.create?.safeParse(body) ?? undefined;
                if (parsedBody === undefined || parsedBody.success === false) throw new BadRequestException();

                const data = parsedBody.data;

                if (finalOptions.syncProfile.inject) {
                    const syncProfile: GameSyncProfile = await this.checkProfile(payload);
                    Object.assign(data, { syncProfileUuid: syncProfile.uuid });
                }

                const table = this.prismaService[tableName];
                // @ts-expect-error
                const createdItem = await table.create({ data });

                return finalOptions.data.get?.parse(createdItem) ?? createdItem;
            }

            @Patch(':id')
            async update(@Payload() payload: JwtPayload, @Param('id') id: string, @Body() body: Record<string, string>) {
                const syncProfile: GameSyncProfile = await this.checkProfile(payload);

                const accessorQuery = this.getAccessorQuery(id);
                const parsedBody = finalOptions.data.update?.safeParse(body) ?? undefined;

                if (parsedBody === undefined || parsedBody.success === false) throw new BadRequestException();
                const data = parsedBody.data

                const table = this.prismaService[tableName];

                // @ts-expect-error
                const item = await table.findUnique({
                    where: { [finalOptions.accessor]: accessorQuery, syncProfileUuid: syncProfile?.uuid },
                })

                if (!item) throw new NotFoundException();

                // @ts-expect-error
                const updatedItem = await table.update({
                    where: { [finalOptions.accessor]: accessorQuery, syncProfileUuid: syncProfile?.uuid },
                    data
                })
                return finalOptions.data.get?.parse(updatedItem) ?? updatedItem;
            }

            @Delete(':id')
            async delete(@Payload() payload: JwtPayload, @Param('id') id: string, @Body() body: Record<string, string>) {
                const syncProfile: GameSyncProfile = await this.checkProfile(payload);
                const accessorQuery = this.getAccessorQuery(id);

                const table = this.prismaService[tableName];

                // @ts-expect-error
                const item = await table.findUnique({
                    where: { [finalOptions.accessor]: accessorQuery, syncProfileUuid: syncProfile?.uuid },
                })
                if (!item) throw new NotFoundException();

                // @ts-expect-error
                const deletedItem = await table.delete({
                    where: { [finalOptions.accessor]: accessorQuery, syncProfileUuid: syncProfile?.uuid },
                })
                return finalOptions.data.get?.parse(deletedItem) ?? deletedItem;
            }

            private async checkProfile(payload: JwtPayload): Promise<GameSyncProfile> {
                let syncProfile: GameSyncProfile;
                if (finalOptions.syncProfile.use) syncProfile = await this.syncProfilesService.findOne(payload.applicationId);
                if (finalOptions.syncProfile.use && syncProfile == undefined) throw new UnauthorizedException('Unable to retrieve Game Sync Profile');
                return syncProfile;
            }

            private getAccessorQuery(id: string) {
                const table = this.prismaService[tableName];
                const columnType = table.fields[finalOptions.accessor as keyof typeof table.fields].typeName
                const query = columnType === 'Int' ? parseInt(id) : id
                if (typeof query === 'number' && isNaN(query)) {
                    throw new NotFoundException();
                }
                return query;
            }
        }
        return Inner
    }
}
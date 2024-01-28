import * as schema from "../../../../db/schemas/schema";
import { GameServerProfilesService } from "../profiles/profiles.service";
import { BadRequestException, Body, Delete, Get, Inject, InternalServerErrorException, NotFoundException, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { Payload } from "@libs/security/modules/auth/payload.decorator";
import { JwtPayload } from "@libs/security/modules/auth/jwt-payload.interface";
import { ZodObject } from "zod";
import { uuid } from "uuidv4";
import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { MySql2Database } from "drizzle-orm/mysql2";
import { MySqlTableWithColumns } from "drizzle-orm/mysql-core";
import { and, eq } from "drizzle-orm";
import { HasPrivileges } from "@libs/security/modules/auth/privileges/privileges.guard";
import { parseInStringJson } from "apps/private/src/utils/json-parse";

type Table = { [key in keyof typeof schema]: typeof schema[key] extends MySqlTableWithColumns<any> ? key : never; }[keyof typeof schema];
type TableSchema = { [key in keyof typeof schema]: typeof schema[key] extends ZodObject<any, any, any, any> ? key : never; }[keyof typeof schema];

export class GameServerRepositoryController {

  @Inject(DatabaseAsyncProvider)
  //@ts-expect-error
  private readonly db: MySql2Database<typeof schema>;

  @Inject(GameServerProfilesService)
  //@ts-expect-error
  private readonly profilesService: GameServerProfilesService;

  private readonly table: MySqlTableWithColumns<any>;
  private readonly createSchemaDto: ZodObject<any, any, any, any>;
  private readonly updateSchemaDto: ZodObject<any, any, any, any>;

  private readonly privilege: string;

  constructor(tableName: Table, tableSchema: TableSchema, privilege: string) {
    this.table = schema[tableName];
    this.createSchemaDto = (schema[tableSchema] as any).omit({ serverProfileId: true, id: true });
    this.updateSchemaDto = (schema[tableSchema] as any).partial().omit({ serverProfileId: true, id: true });
    this.privilege = privilege;
  }
 
  @Post()
  async create(@Body() body, @Payload() payload: JwtPayload) {
    HasPrivileges(`${this.privilege}.create`);

    const serverProfile: schema.IGameServerProfile = await this.getServerProfile(payload.sub);

    const parsedBody = this.createSchemaDto.safeParse(body) ?? undefined;
    if (parsedBody === undefined || parsedBody.success === false) throw new BadRequestException();

    const data = parsedBody.data;
    const itemUuid = uuid();

    try {
      await this.db.insert(this.table).values(Object.assign(data, { id: itemUuid, serverProfileId: serverProfile.id }));
    } catch (e) {
      throw new InternalServerErrorException(`Failed to create ${this.table}`);
    }

    const item = await this.db.select().from(this.table).where(and(eq(this.table.id, itemUuid), eq(this.table.serverProfileId, serverProfile.id))).limit(1);

    if (!item[0]) throw new InternalServerErrorException(`Failed to create ${this.table}`);

    return parseInStringJson(item[0]);
  }

  @Get()
  async findAll(@Payload() payload: JwtPayload) {
    HasPrivileges(`${this.privilege}.get`);

    const serverProfile: schema.IGameServerProfile = await this.getServerProfile(payload.sub);

    const items = await this.db.select().from(this.table).where(eq(this.table.serverProfileId, serverProfile.id));

    if (!items) throw new NotFoundException(`Failed to fetch ${this.table}`)

    return items.map(item => parseInStringJson(item));
  }

  @Get(':uuid')
  async findOne(@Param('uuid', ParseUUIDPipe) uuid: string, @Payload() payload: JwtPayload) {
    HasPrivileges(`${this.privilege}.get`);

    const serverProfile: schema.IGameServerProfile = await this.getServerProfile(payload.sub);

    const item = await this.db.select().from(this.table).where(and(eq(this.table.id, uuid), eq(this.table.serverProfileId, serverProfile.id))).limit(1);

    if (!item[0]) throw new NotFoundException(`Failed to fetch ${this.table}`);

    return parseInStringJson(item[0]);
  }

  @Patch(':uuid')
  async update(@Param('uuid', ParseUUIDPipe) uuid: string, @Body() body, @Payload() payload: JwtPayload) {
    HasPrivileges(`${this.privilege}.update`);

    const serverProfile: schema.IGameServerProfile = await this.getServerProfile(payload.sub);

    const parsedBody = this.updateSchemaDto.safeParse(body) ?? undefined;
    if (parsedBody === undefined || parsedBody.success === false) throw new BadRequestException();

    const data = parsedBody.data;

    try {
      await this.db.update(this.table).set(data).where(and(eq(this.table.id, uuid), eq(this.table.serverProfileId, serverProfile.id)));
    } catch (e) {
      throw new InternalServerErrorException(`Failed to update ${this.table}`);
    }

    const item = await this.db.select().from(this.table).where(and(eq(this.table.id, uuid), eq(this.table.serverProfileId, serverProfile.id))).limit(1);

    if (!item[0]) throw new InternalServerErrorException(`Failed to update ${this.table}`);

    return parseInStringJson(item[0]);
  }

  @Delete(':uuid')
  async remove(@Param('uuid', ParseUUIDPipe) uuid: string, @Payload() payload: JwtPayload) {
    HasPrivileges(`${this.privilege}.delete`);

    const serverProfile: schema.IGameServerProfile = await this.getServerProfile(payload.sub);

    try {
      await this.db.delete(this.table).where(and(eq(this.table.id, uuid), eq(this.table.serverProfileId, serverProfile.id)));
    } catch (e) {
      throw new InternalServerErrorException(`Failed to delete ${this.table}`)
    }
  }

  private async getServerProfile(applicationId: string): Promise<schema.IGameServerProfile> {
    const serverProfile: schema.IGameServerProfile | null = await this.profilesService.findFirst(applicationId) ?? null;

    if (!serverProfile) {
      throw new NotFoundException('Game Server Profile not found');
    }

    return serverProfile;
  }
}


import {Injectable} from "@nestjs/common";
import {PrismaService} from "../../../prisma.service";
import * as crypto from "crypto";
import {GameSyncProfile} from "../../../../prisma/client";
import {JwtPayload} from "@core/security/auth/jwt-payload.interface";

@Injectable()
export class GameSyncProfilesService {
    constructor(private prismaService: PrismaService) {}

    async createProfile(applicationId: string): Promise<GameSyncProfile | null> {
        return this.prismaService.gameSyncProfile.create({
            data: {
                uuid: crypto.randomUUID(),
                userApplication: { connect: { applicationId } }
            }
        });
    }

    async findOneByApplicationId(applicationId: string): Promise<GameSyncProfile | null> {
        return this.prismaService.gameSyncProfile.findUnique({
            where: { applicationId }
        })
    }

    async deleteProfile(uuid: string): Promise<GameSyncProfile> {
        return this.prismaService.gameSyncProfile.delete({
            where: { uuid }
        })
    }
}
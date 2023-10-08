import * as crypto from "crypto";
import { JwtPayload } from "@core/security/auth/jwt-payload.interface";
import { Injectable } from "@nestjs/common";
import { GameSyncProfile } from "../../../../prisma/client";
import { PrismaService } from "../../../prisma.service";

@Injectable()
export class GameSyncProfilesService {
	constructor(private prismaService: PrismaService) {}

	async createProfile(applicationId: string): Promise<GameSyncProfile | null> {
		return this.prismaService.gameSyncProfile.create({
			data: {
				uuid: crypto.randomUUID(),
				userApplication: { connect: { applicationId } },
			},
		});
	}

	async findOne(applicationId: string): Promise<GameSyncProfile | null> {
		return this.prismaService.gameSyncProfile.findUnique({
			where: { applicationId },
		});
	}

	async deleteProfile(uuid: string): Promise<GameSyncProfile> {
		return this.prismaService.gameSyncProfile.delete({
			where: { uuid },
		});
	}
}

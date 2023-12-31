import { Module } from "@nestjs/common";
import { PrismaService } from "../../../prisma.service";
import { GameSyncProfilesService } from "./profiles.service";

@Module({
	providers: [GameSyncProfilesService, PrismaService],
	exports: [GameSyncProfilesService],
})
export class GameSyncProfilesModule {}

import { Module } from "@nestjs/common";
import { PrismaService } from "../../../prisma.service";
import { GameSyncProfilesModule } from "../profiles/profiles.module";
import { GameSyncAreaRepository } from "./area.repository";
import {GameSyncSpawnRepository} from "./spawn.repository";
import {GameSyncWarpRepository} from "./warp.repository";
import {GameSyncAfkLocationRepository} from "./afkLocation.repository";

@Module({
	imports: [GameSyncProfilesModule],
	controllers: [GameSyncAreaRepository, GameSyncSpawnRepository, GameSyncWarpRepository, GameSyncAfkLocationRepository],
	providers: [PrismaService],
})
export class GameSyncRepositoriesModule {}

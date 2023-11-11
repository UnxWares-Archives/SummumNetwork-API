import { Module } from "@nestjs/common";
import { PrismaService } from "../../../prisma.service";
import { GameSyncProfilesModule } from "../profiles/profiles.module";
import { GameSyncAreaRepository } from "./area.repository";
import {GameSyncSpawnRepository} from "./spawn.repository";
import {GameSyncWarpRepository} from "./warp.repository";
import {GameSyncPlayerRepository} from "./player.repository";

@Module({
	imports: [GameSyncProfilesModule],
	controllers: [GameSyncAreaRepository, GameSyncSpawnRepository, GameSyncWarpRepository, GameSyncPlayerRepository],
	providers: [PrismaService],
})
export class GameSyncRepositoriesModule {}

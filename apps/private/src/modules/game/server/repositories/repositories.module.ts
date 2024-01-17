import { Module } from "@nestjs/common";
import { GameServerAreaRepository } from "./area.repository";
import { GameServerAfkLocationsRepository } from "./afkLocation.repository";
import { GameServerSpawnRepository } from "./spawn.repository";
import { GameServerWarpRepository } from "./warp.repository";
import { GameServerProfilesModule } from "../profiles/profiles.module";

@Module({
  imports: [GameServerProfilesModule],
  controllers: [GameServerAreaRepository, GameServerAfkLocationsRepository, GameServerSpawnRepository, GameServerWarpRepository],
})
export class GameSyncRepositoriesModule {}

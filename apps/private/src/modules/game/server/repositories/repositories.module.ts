import { Module } from "@nestjs/common";
import { GameServerAreaRepository } from "./area.repository";
import { GameServerAfkLocationsRepository } from "./afkLocation.repository";
import { GameServerSpawnRepository } from "./spawn.repository";
import { GameServerWarpRepository } from "./warp.repository";
import { GameServerProfilesModule } from "../profiles/profiles.module";
import { GameServerIslandRepository } from "./skyblock/island.repository";
import { GameServerIslandTeamRepository } from "./skyblock/islandTeam.repository";

@Module({
  imports: [GameServerProfilesModule],
  controllers: [GameServerAreaRepository, GameServerAfkLocationsRepository, GameServerSpawnRepository, 
    GameServerWarpRepository, GameServerIslandRepository, GameServerIslandTeamRepository],
})
export class GameSyncRepositoriesModule {}

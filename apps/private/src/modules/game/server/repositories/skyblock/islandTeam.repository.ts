import { Controller } from "@nestjs/common";
import { GameServerRepositoryController } from "../repository.controller";

@Controller('game/server/repositories/islandTeams')
export class GameServerIslandTeamRepository extends GameServerRepositoryController {

  constructor() {
    super('GameServerIslandTeam', 'InsertGameServerIslandTeamSchema', 'game.server.repository.islandTeam');
  }
}

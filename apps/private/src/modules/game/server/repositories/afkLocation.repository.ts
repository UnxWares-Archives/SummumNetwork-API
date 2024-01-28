import { Controller } from "@nestjs/common";
import { GameServerRepositoryController } from "./repository.controller";

@Controller('game/server/repositories/afklocations')
export class GameServerAfkLocationsRepository extends GameServerRepositoryController {

  constructor() {
    super('GameServerAfkLocation', 'InsertGameServerAfkLocationSchema', 'game.server.repository.afklocation');
  }
}

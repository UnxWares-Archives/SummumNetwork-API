import { Controller } from "@nestjs/common";
import { GameServerRepositoryController } from "./repository.controller";

@Controller('game/server/repositories/areas')
export class GameServerAreaRepository extends GameServerRepositoryController {

  constructor() {
    super('GameServerArea', 'InsertGameServerAreaSchema', 'game.server.repository.area'); 
  }
}

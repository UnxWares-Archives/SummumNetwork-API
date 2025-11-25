import { Controller } from "@nestjs/common";
import { GameServerRepositoryController } from "../repository.controller";

@Controller('game/server/repositories/islands')
export class GameServerIslandRepository extends GameServerRepositoryController {
   
  constructor() {
    super('GameServerIsland', 'InsertGameServerIslandSchema', 'game.server.repository.islands')
  }
}

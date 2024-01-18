import { Controller } from "@nestjs/common";
import { GameServerRepositoryController } from "./repository.controller";

@Controller('game/server/repositories/spawns')
export class GameServerSpawnRepository extends GameServerRepositoryController {

  constructor() {
    super('GameServerSpawn', 'InsertGameServerSpawnSchema', 'game.server.repository.spawn');
  }
}

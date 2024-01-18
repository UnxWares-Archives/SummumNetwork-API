import { Controller } from "@nestjs/common";
import { GameServerRepositoryController } from "./repository.controller";

@Controller('game/server/repositories/warps')
export class GameServerWarpRepository extends GameServerRepositoryController {

  constructor() {
    super('GameServerWarp', 'InsertGameServerWarpSchema', 'game.server.repository.warp');
  }
}

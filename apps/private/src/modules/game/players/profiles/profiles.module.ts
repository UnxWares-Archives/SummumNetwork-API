import { Module } from "@nestjs/common";
import { GamePlayersSkyblockProfileService } from "./skyblock/skyblock.service";
import { GamePlayersSkyblockProfileController } from "./skyblock/skyblock.controller";

@Module({
  providers: [GamePlayersSkyblockProfileService],
  controllers: [GamePlayersSkyblockProfileController]
})
export class GamePlayersProfilesModule {}

import { Module } from "@nestjs/common";
import { GamePlayersController } from "./players.controller";
import { GamePlayersService } from "./players.service";

@Module({
  controllers: [GamePlayersController],
  providers: [GamePlayersService]
})
export class GamePlayersModule {}

import { Module } from "@nestjs/common";
import { GamePlayersController } from "./players.controller";
import { GamePlayersService } from "./players.service";
import { GamePlayersProfilesModule } from "./profiles/profiles.module";

@Module({
  imports: [GamePlayersProfilesModule],
  controllers: [GamePlayersController],
  providers: [GamePlayersService]
})
export class GamePlayersModule {}

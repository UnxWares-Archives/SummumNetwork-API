import { Module } from "@nestjs/common";
import { GameServerModule } from "./server/servers.module";
import { GamePlayersModule } from "./players/players.module";

@Module({
	imports: [GameServerModule, GamePlayersModule],
})
export class GameModule {}

import { Module } from "@nestjs/common";
import { GameServerModule } from "./server/server.module";

@Module({
	imports: [GameServerModule],
})
export class GameModule {}

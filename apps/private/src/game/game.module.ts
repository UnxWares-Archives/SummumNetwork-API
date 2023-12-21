import { Module } from "@nestjs/common";
import { GameSyncModule } from "./sync/sync.module";
import { PlayerModule } from "./player/player.module";

@Module({
	imports: [GameSyncModule, PlayerModule],
})
export class GameModule {}

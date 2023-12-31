import { Module } from "@nestjs/common";
import { PlayerModule } from "./player/player.module";
import { GameSyncModule } from "./sync/sync.module";

@Module({
	imports: [GameSyncModule, PlayerModule],
})
export class GameModule {}

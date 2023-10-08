import { Module } from "@nestjs/common";
import { GameSyncModule } from "./sync/sync.module";

@Module({
	imports: [GameSyncModule],
})
export class GameModule {}

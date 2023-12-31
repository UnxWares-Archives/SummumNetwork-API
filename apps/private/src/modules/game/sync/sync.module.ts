import { Module } from "@nestjs/common";
import { GameSyncProfilesModule } from "./profiles/profiles.module";
import { GameSyncRepositoriesModule } from "./repositories/repositories.module";
import { GameSyncController } from "./sync.controller";

@Module({
	imports: [GameSyncProfilesModule, GameSyncRepositoriesModule],
	controllers: [GameSyncController],
})
export class GameSyncModule {}

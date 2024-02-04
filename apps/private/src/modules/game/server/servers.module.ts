import { Module } from "@nestjs/common";
import { GameServerProfilesModule } from "./profiles/profiles.module";
import { GameSyncRepositoriesModule } from "./repositories/repositories.module";

@Module({
	imports: [GameServerProfilesModule, GameSyncRepositoriesModule],
})
export class GameServerModule {}

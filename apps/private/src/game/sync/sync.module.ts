import {Module} from "@nestjs/common";
import {GameSyncController} from "./sync.controller";
import {GameSyncProfilesModule} from "./profiles/profiles.module";
import {GameSyncRepositoriesModule} from "./repositories/repositories.module";

@Module({
    imports: [GameSyncProfilesModule, GameSyncRepositoriesModule],
    controllers: [GameSyncController]
})
export class GameSyncModule {}
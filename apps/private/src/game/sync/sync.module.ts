import {Module} from "@nestjs/common";
import {GameSyncController} from "./sync.controller";
import {GameSyncProfilesModule} from "./profiles/profiles.module";

@Module({
    imports: [GameSyncProfilesModule],
    controllers: [GameSyncController]
})
export class GameSyncModule {}
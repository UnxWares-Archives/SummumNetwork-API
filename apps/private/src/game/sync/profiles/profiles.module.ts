import {Module} from "@nestjs/common";
import {GameSyncProfilesService} from "./profiles.service";
import {PrismaService} from "../../../prisma.service";

@Module({
    providers: [GameSyncProfilesService, PrismaService],
    exports: [GameSyncProfilesService]
})
export class GameSyncProfilesModule {}
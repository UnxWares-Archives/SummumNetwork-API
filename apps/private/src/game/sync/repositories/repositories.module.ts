import {Module} from "@nestjs/common";
import {GameSyncTestRepository} from "./test.repository";
import {PrismaService} from "../../../prisma.service";
import {GameSyncProfilesModule} from "../profiles/profiles.module";

@Module({
    imports: [GameSyncProfilesModule],
    controllers: [GameSyncTestRepository],
    providers: [PrismaService]
})
export class GameSyncRepositoriesModule {}
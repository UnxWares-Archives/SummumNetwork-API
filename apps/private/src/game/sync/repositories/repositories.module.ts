import {Module} from "@nestjs/common";
import {GameSyncTestRepository} from "./test.repository";
import {PrismaService} from "../../../prisma.service";
import {GameSyncProfilesModule} from "../profiles/profiles.module";
import {GameSyncAreaRepository} from "./area.repository";

@Module({
    imports: [GameSyncProfilesModule],
    controllers: [GameSyncTestRepository, GameSyncAreaRepository],
    providers: [PrismaService]
})
export class GameSyncRepositoriesModule {}
import { Module } from "@nestjs/common";
import { PrismaService } from "../../../prisma.service";
import { GameSyncProfilesModule } from "../profiles/profiles.module";
import { GameSyncAreaRepository } from "./area.repository";

@Module({
	imports: [GameSyncProfilesModule],
	controllers: [GameSyncAreaRepository],
	providers: [PrismaService],
})
export class GameSyncRepositoriesModule {}

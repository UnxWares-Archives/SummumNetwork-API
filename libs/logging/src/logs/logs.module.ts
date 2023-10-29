import { PrismaService } from "@core/logging/prisma.service";
import { Module } from "@nestjs/common";
import { LogsService } from "./logs.service";

@Module({
	providers: [LogsService, PrismaService],
	exports: [LogsService],
})
export class LogsModule {}

import { Module } from "@nestjs/common";
import { LoggingInterceptor } from "./logging.interceptor";
import { LoggingService } from "./logging.service";
import { LogsService } from "./modules/logs/logs.service";

@Module({
	providers: [LogsService, LoggingService, LoggingInterceptor],
	exports: [LoggingService, LoggingInterceptor],
})
export class LoggingModule {}

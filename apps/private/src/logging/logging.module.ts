import { Module } from "@nestjs/common";
import { LoggingInterceptor } from "./logging.interceptor";
import { LoggingService } from "./logging.service";
import { LogsModule } from "./logs/logs.module";

@Module({
	imports: [LogsModule],
	providers: [LoggingService, LoggingInterceptor],
	exports: [LoggingService, LoggingInterceptor],
})
export class LoggingModule {}

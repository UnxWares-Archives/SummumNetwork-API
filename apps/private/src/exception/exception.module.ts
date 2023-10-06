import { Module } from "@nestjs/common";
import { LoggingModule } from "../logging/logging.module";
import { AllExceptionsFiler } from "./all-exceptions.filter";

@Module({
	imports: [LoggingModule],
	providers: [AllExceptionsFiler],
	exports: [AllExceptionsFiler],
})
export class ExceptionModule {}

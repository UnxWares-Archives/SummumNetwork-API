import { LoggingModule } from "@libs/logging";
import { Module } from "@nestjs/common";
import { AllExceptionsFiler } from "./all-exceptions.filter";

@Module({
	imports: [LoggingModule],
	providers: [AllExceptionsFiler],
	exports: [AllExceptionsFiler],
})
export class ExceptionModule {}

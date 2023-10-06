import { Module } from "@nestjs/common";
import { AllExceptionsFiler } from "./all-exceptions.filter";
import {LoggingModule} from "@core/logging";

@Module({
	imports: [LoggingModule],
	providers: [AllExceptionsFiler],
	exports: [AllExceptionsFiler],
})
export class ExceptionModule {}

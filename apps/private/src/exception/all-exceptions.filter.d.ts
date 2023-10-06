import { ArgumentsHost, ExceptionFilter } from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import { LoggingService } from "../logging/logging.service";
export declare class AllExceptionsFiler implements ExceptionFilter {
	private readonly httpAdapterHost;
	private loggingService;
	constructor(httpAdapterHost: HttpAdapterHost, loggingService: LoggingService);
	catch(exception: unknown, host: ArgumentsHost): Promise<void>;
}

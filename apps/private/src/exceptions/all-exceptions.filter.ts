import { LoggingService } from "@libs/logging";
import {
	ArgumentsHost,
	Catch,
	ExceptionFilter,
	HttpException,
	HttpStatus,
} from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import { FastifyReply, FastifyRequest } from "fastify";
import { ZodValidationException } from "nestjs-zod";

@Catch()
export class AllExceptionsFiler implements ExceptionFilter {
	constructor(
		private readonly httpAdapterHost: HttpAdapterHost,
		private loggingService: LoggingService,
	) {}

	async catch(exception: unknown, host: ArgumentsHost): Promise<void> {
		const request: FastifyRequest = host.switchToHttp().getRequest();
		const response: FastifyReply = host.switchToHttp().getResponse();

		const httpStatus: number =
			exception instanceof HttpException
				? exception.getStatus()
				: HttpStatus.INTERNAL_SERVER_ERROR;

		response.statusCode = httpStatus;

		const responseBody = {
			// eslint-disable-next-line @typescript-eslint/ban-ts-comment
			// @ts-ignore
			error: exception.message,
			statusCode: httpStatus,
			timestamp: new Date().toISOString(),
			path: request.url,
		};

    if (exception instanceof ZodValidationException) Object.assign(responseBody, { errors: exception.getZodError() });

		await this.loggingService.log(request, response, responseBody, 0);

		this.httpAdapterHost.httpAdapter.reply(response, responseBody, httpStatus);
	}
}

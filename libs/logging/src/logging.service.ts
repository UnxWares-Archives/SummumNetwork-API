import { Injectable } from "@nestjs/common";
import { FastifyReply, FastifyRequest } from "fastify";
import { LogsService } from "./modules/logs/logs.service";

@Injectable()
export class LoggingService {
	constructor(private logsService: LogsService) {}

	async log(
		request: FastifyRequest,
		response: FastifyReply,
		data: unknown,
		timeToHandle: number,
	): Promise<void> {
		const requestId = await this.logsService.createRequest(
			request.ip,
			request.headers["user-agent"] ?? "none",
			request.method,
			request.url,
			JSON.stringify(request.query),
			JSON.stringify(request.headers),
			JSON.stringify(request.body),
			JSON.stringify(request.headers.cookie),
		);

		const responseId = await this.logsService.createResponse(
			response.statusCode,
			JSON.stringify(response.getHeaders()),
			JSON.stringify(data),
			timeToHandle,
    );

		await this.logsService.createLog(request.ip, requestId, responseId);

		console.log(
			`[Logging] ${request.ip} | ${request.method}  ${request.url}  (${request.headers["user-agent"]}) - ${timeToHandle}ms`,
		);
	}
}

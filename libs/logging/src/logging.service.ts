import { Injectable } from "@nestjs/common";
import { LoggedRequest, LoggedResponse } from "../prisma/client";
import { LogsService } from "./logs/logs.service";
import {FastifyReply, FastifyRequest} from "fastify";

@Injectable()
export class LoggingService {
	constructor(private logsService: LogsService) {}

	async log(
		request: FastifyRequest,
		response: FastifyReply,
		data: unknown,
		timeToHandle: number,
	): Promise<void> {
		const prismaRequest: LoggedRequest = await this.logsService.createRequest(
			request.ip,
			request.headers["user-agent"],
			request.method,
			request.url,
			JSON.stringify(request.query),
			JSON.stringify(request.headers),
			JSON.stringify(request.body),
			JSON.stringify(request.headers.cookie),
		);

		const prismaResponse: LoggedResponse =
			await this.logsService.createResponse(
				response.statusCode,
				JSON.stringify(response.getHeaders()),
				JSON.stringify(data),
				timeToHandle,
			);

		await this.logsService.createLog(request.ip, prismaRequest, prismaResponse);

		console.log(
			`[Logging] ${request.ip} | ${request.method}  ${
				request.url
			}  (${request.headers["user-agent"]}) - ${timeToHandle}ms`,
		);
	}
}

import { Injectable } from "@nestjs/common";
import { Request, Response } from "express";
import { LoggedRequest, LoggedResponse } from "../prisma/client";
import { LogsService } from "./logs/logs.service";

@Injectable()
export class LoggingService {
	constructor(private logsService: LogsService) {}

	async log(
		request: Request,
		response: Response,
		data: unknown,
		timeToHandle: number,
	): Promise<void> {
		const prismaRequest: LoggedRequest = await this.logsService.createRequest(
			request.ip,
			request.get("user-agent"),
			request.method,
			request.url,
			JSON.stringify(request.query),
			JSON.stringify(request.headers),
			JSON.stringify(request.body),
			JSON.stringify(request.cookies),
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
			}  (${request.get("user-agent")}) ${
				request.statusCode
			} - ${timeToHandle}ms`,
		);
	}
}

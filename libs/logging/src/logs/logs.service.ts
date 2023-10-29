import { PrismaService } from "@core/logging/prisma.service";
import { Injectable } from "@nestjs/common";
import { LoggedRequest, LoggedResponse } from "../../prisma/client";

@Injectable()
export class LogsService {
	constructor(private prismaService: PrismaService) {}

	async createLog(
		ip: string,
		request: LoggedRequest,
		response: LoggedResponse,
	): Promise<void> {
		await this.prismaService.log.create({
			data: {
				ip,
				request: { connect: { id: request.id } },
				response: { connect: { id: response.id } },
			},
		});
	}

	async createRequest(
		ipAddress: string,
		agent: string,
		method: string,
		url: string,
		queryParameters: string,
		requestHeaders: string,
		requestBody: string,
		requestCookies: string,
	): Promise<LoggedRequest> {
		return this.prismaService.loggedRequest.create({
			data: {
				ipAddress,
				agent,
				method,
				url,
				queryParameters,
				requestHeaders,
				requestBody,
				requestCookies,
			},
		});
	}

	async createResponse(
		responseStatusCode: number,
		responseHeaders: string,
		responseBody: string,
		responseTime: number,
	): Promise<LoggedResponse> {
		return this.prismaService.loggedResponse.create({
			data: {
				responseStatusCode,
				responseHeaders,
				responseBody,
				responseTime,
			},
		});
	}
}

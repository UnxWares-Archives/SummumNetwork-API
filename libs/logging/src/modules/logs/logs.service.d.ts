import { LoggedRequest, LoggedResponse } from "@prisma/client";
import { PrismaService } from "../../prisma.service";
export declare class LogsService {
	private prismaService;
	constructor(prismaService: PrismaService);
	createLog(
		ip: string,
		request: LoggedRequest,
		response: LoggedResponse,
	): Promise<void>;
	createRequest(
		ipAddress: string,
		agent: string,
		method: string,
		url: string,
		queryParameters: string,
		requestHeaders: string,
		requestBody: string,
		requestCookies: string,
	): Promise<LoggedRequest>;
	createResponse(
		responseStatusCode: number,
		responseHeaders: string,
		responseBody: string,
		responseTime: number,
	): Promise<LoggedResponse>;
}

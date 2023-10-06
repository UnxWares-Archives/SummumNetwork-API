import { Request, Response } from "express";
import { LogsService } from "./logs/logs.service";
export declare class LoggingService {
	private logsService;
	constructor(logsService: LogsService);
	log(
		request: Request,
		response: Response,
		data: any,
		timeToHandle: number,
	): Promise<void>;
}

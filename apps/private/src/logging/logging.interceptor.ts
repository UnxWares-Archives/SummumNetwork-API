import {
	CallHandler,
	ExecutionContext,
	Injectable,
	NestInterceptor,
} from "@nestjs/common";
import { Request, Response } from "express";
import { Observable, tap } from "rxjs";
import { LoggingService } from "./logging.service";

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
	constructor(private loggingService: LoggingService) {}

	intercept(
		context: ExecutionContext,
		next: CallHandler<any>,
	): Observable<any> {
		const request: Request = context.switchToHttp().getRequest();
		const response: Response = context.switchToHttp().getResponse();
		const now: number = Date.now();

		return next.handle().pipe(
			tap(async (data): Promise<void> => {
				await this.loggingService.log(
					request,
					response,
					data,
					Date.now() - now,
				);
			}),
		);
	}
}

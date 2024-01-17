import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { FastifyRequest } from "fastify";
import { UserAgentService } from "./user-agent.service";

@Injectable()
export class UserAgentGuard implements CanActivate {
	constructor(private userAgentService: UserAgentService) {}

	canActivate = async (context: ExecutionContext) => {
		const request: FastifyRequest = context.switchToHttp().getRequest();

		return await this.userAgentService.validate(request.headers["user-agent"] ?? "none");
	};
}

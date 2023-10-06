import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request } from "express";
import { UserAgentService } from "./user-agent.service";

@Injectable()
export class UserAgentGuard implements CanActivate {
	constructor(private userAgentService: UserAgentService) {}

	canActivate = async (context: ExecutionContext) => {
		const request: Request = context.switchToHttp().getRequest();

		return await this.userAgentService.validate(request.get("user-agent"));
	};
}

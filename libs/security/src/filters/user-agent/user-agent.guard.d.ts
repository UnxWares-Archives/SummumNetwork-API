import { CanActivate, ExecutionContext } from "@nestjs/common";
import { UserAgentService } from "./user-agent.service";
export declare class UserAgentGuard implements CanActivate {
	private userAgentService;
	constructor(userAgentService: UserAgentService);
	canActivate: (context: ExecutionContext) => Promise<boolean>;
}

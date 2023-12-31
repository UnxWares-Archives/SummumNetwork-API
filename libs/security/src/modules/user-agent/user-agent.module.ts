import { Module } from "@nestjs/common";
import { UserAgentGuard } from "./user-agent.guard";
import { UserAgentService } from "./user-agent.service";

@Module({
	providers: [UserAgentService, UserAgentGuard],
	exports: [UserAgentService, UserAgentGuard],
})
export class UserAgentModule {}

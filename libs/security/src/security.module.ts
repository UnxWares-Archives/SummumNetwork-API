import { AuthModule } from "@libs/security/modules/auth/auth.module";
import { Module } from "@nestjs/common";
import { IpModule } from "./modules/ip/ip.module";
import { UserAgentModule } from "./modules/user-agent/user-agent.module";

@Module({
	imports: [AuthModule, IpModule, UserAgentModule],
  exports: [AuthModule, IpModule, UserAgentModule]
})
export class SecurityModule {}

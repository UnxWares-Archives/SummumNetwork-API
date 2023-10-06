import { Module } from "@nestjs/common";
import { IpModule } from "./ip/ip.module";
import { UserAgentModule } from "./user-agent/user-agent.module";

@Module({
	imports: [IpModule, UserAgentModule],
	exports: [IpModule, UserAgentModule],
})
export class FiltersModule {}

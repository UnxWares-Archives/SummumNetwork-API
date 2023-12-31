import { Module } from "@nestjs/common";
import { IpGuard } from "./ip.guard";
import { IpService } from "./ip.service";

@Module({
	providers: [IpService, IpGuard],
	exports: [IpService, IpGuard],
})
export class IpModule {}

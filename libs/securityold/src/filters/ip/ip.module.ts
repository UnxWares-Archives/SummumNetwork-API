import { Module } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";
import { IpGuard } from "./ip.guard";
import { IpService } from "./ip.service";

@Module({
	providers: [IpService, IpGuard, PrismaService],
	exports: [IpService, IpGuard],
})
export class IpModule {}

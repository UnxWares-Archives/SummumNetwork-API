import { Module } from "@nestjs/common";
import { PrivilegesGuard } from "./privileges.guard";

@Module({
	providers: [PrivilegesGuard],
	exports: [PrivilegesGuard],
})
export class PrivilegesModule {}

import { AuthModule } from "@core/security/auth/auth.module";
import { FiltersModule } from "@core/security/filters/filters.module";
import { Module } from "@nestjs/common";

@Module({
	imports: [SecurityModule, AuthModule, FiltersModule],
	providers: [],
	exports: [AuthModule, FiltersModule],
})
export class SecurityModule {}

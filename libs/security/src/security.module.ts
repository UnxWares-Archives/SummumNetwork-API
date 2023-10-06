import {Module} from "@nestjs/common";
import {FiltersModule} from "@core/security/filters/filters.module";
import {AuthModule} from "@core/security/auth/auth.module";

@Module({
    imports: [SecurityModule, AuthModule, FiltersModule],
    providers: [],
    exports: [AuthModule, FiltersModule]
})
export class SecurityModule {}
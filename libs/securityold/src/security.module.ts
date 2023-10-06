import {DynamicModule, Module} from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { FiltersModule } from "./filters/filters.module";
import {SecurityModuleOptions, SecurityModuleOptionsAsync} from "@core/security/securityOptions.type";
import {AuthModuleOptions} from "@core/security/auth/authOptions.type";

@Module({})
export class SecurityModule {
	static register(options: SecurityModuleOptions): DynamicModule {
		return {
			module: SecurityModule,
			imports: [AuthModule.register(options.authOptions), FiltersModule],
			exports: [AuthModule, FiltersModule],
		};
	}

	static async registerAsync(options: SecurityModuleOptionsAsync): Promise<DynamicModule> {
		const securityModuleOptions: SecurityModuleOptions = await options.useFactory();

		return {
			module: SecurityModule,
			imports: [/*await AuthModule.registerAsync({
				imports: [],
				useFactory: async (): Promise<AuthModuleOptions> => {
					return securityModuleOptions.authOptions
				}
			}),*/ FiltersModule, ...(options.imports || [])],
			exports: [/*AuthModule,*/ FiltersModule],
		}
	}
}

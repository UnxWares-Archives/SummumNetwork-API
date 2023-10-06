import {DynamicModule, forwardRef, Module} from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./jwt.strategy";
import { LocalStrategy } from "./local.strategy";
import { UsersModule } from "./users/users.module";
import {SecurityModule} from "@core/security";
import {SecurityModuleOptions} from "@core/security/securityOptions.type";
import {AuthModuleOptions, AuthModuleOptionsAsync} from "@core/security/auth/authOptions.type";

@Module({})
export class AuthModule {
	static register(options: AuthModuleOptions): DynamicModule {
		return {
			module: AuthModule,
			imports: [
				forwardRef(() => SecurityModule),
				UsersModule,
				PassportModule,
				forwardRef(() => JwtModule.register({
						secret: options.jwtSecret,
						signOptions: { expiresIn: options.jwtExpire },
				})),
			],
			controllers: [AuthController],
			//providers: [AuthService, LocalStrategy, JwtStrategy]
		}
	}

	static async registerAsync(options: AuthModuleOptionsAsync): Promise<DynamicModule> {
		const authModuleOptions: AuthModuleOptions = await options.useFactory();

		return {
			module: AuthModule,
			imports: [
				forwardRef(() => SecurityModule),
				UsersModule,
				PassportModule,
				forwardRef(() => JwtModule.register({
					secret: authModuleOptions.jwtSecret,
					signOptions: { expiresIn: authModuleOptions.jwtExpire },
				})),
				...(options.imports || [])
			],
			controllers: [AuthController],
			//providers: [AuthService, LocalStrategy, JwtStrategy]
		};
	}
}

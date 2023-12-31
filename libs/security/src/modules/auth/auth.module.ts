import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { JwtModule, JwtModuleOptions } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { JwtStrategy } from "./jwt.strategy";
import { LocalStrategy } from "./local.strategy";
import { PrivilegesGuard } from "./privileges/privileges.guard";
import { ApplicationService } from "./application/application.service";

@Module({
	imports: [
		PassportModule,
		JwtModule.registerAsync({
			imports: [ConfigModule],
			useFactory: (configService: ConfigService): JwtModuleOptions => ({
				secret: configService.get<string>("JWT_SECRET"),
				signOptions: { expiresIn: configService.get<string>("JWT_EXPIRE") },
			}),
			inject: [ConfigService],
		}),
	],
	controllers: [AuthController],
	providers: [AuthService, LocalStrategy, JwtStrategy, PrivilegesGuard, ApplicationService],
	exports: [AuthService],
})
export class AuthModule {}

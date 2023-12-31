import { LoggingModule } from "@core/logging";
import { LoggingInterceptor } from "@core/logging/logging.interceptor";
import { SecurityModule } from "@core/security";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { ZodValidationPipe } from "nestjs-zod";
import { AppController } from "./app.controller";
import { DatabaseModule } from "@core/database";
import * as schema from "./db/schemas/schema";
import { JwtAuthGuard } from "@core/security/modules/auth/jwt-auth.guard";
import { PrivilegesGuard } from "@core/security/modules/auth/privileges/privileges.guard";
import { IpGuard } from "@core/security/modules/ip/ip.guard";
import { UserAgentGuard } from "@core/security/modules/user-agent/user-agent.guard";
import { ExceptionModule } from "./exceptions/exception.module";
import { GameModule } from "./modules/game/game.module";
import { AllExceptionsFiler } from "./exceptions/all-exceptions.filter";

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true, envFilePath: ".env.private" }),
		ThrottlerModule.forRootAsync({
			imports: [ConfigModule],
			useFactory: (configService: ConfigService) => [
				{
					ttl: configService.get<number>("THROTTLE_TTL"),
					limit: configService.get<number>("THROTTLE_LIMIT"),
				},
			],
			inject: [ConfigService],
		}),
    DatabaseModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        host: configService.get<string>("DB_HOST"),
        port: configService.get<number>("DB_PORT"),
        user: configService.get<string>("DB_USER"),
        password: configService.get<string>("DB_PASSWORD"),
        database: configService.get<string>("DB_NAME"),
        schema: schema,
        isGlobal: true,
      }),
      inject: [ConfigService]
    }),
		SecurityModule,
		LoggingModule,
		ExceptionModule,
		GameModule,
	],
	controllers: [AppController],
	providers: [
		{
			provide: APP_GUARD,
			useClass: JwtAuthGuard,
		},
		{
			provide: APP_GUARD,
			useClass: PrivilegesGuard,
		},
		{
			provide: APP_GUARD,
			useClass: IpGuard,
		},
		{
			provide: APP_GUARD,
			useClass: UserAgentGuard,
		},
		{
			provide: APP_GUARD,
			useClass: ThrottlerGuard,
		},
		{
			provide: APP_INTERCEPTOR,
			useClass: LoggingInterceptor,
		},
		{
			provide: APP_FILTER,
			useClass: AllExceptionsFiler,
		},
		{
			provide: APP_PIPE,
			useClass: ZodValidationPipe,
		},
	],
})
export class AppModule {}

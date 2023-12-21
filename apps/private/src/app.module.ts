import { LoggingModule } from "@core/logging";
import { LoggingInterceptor } from "@core/logging/logging.interceptor";
import { SecurityModule } from "@core/security";
import { JwtAuthGuard } from "@core/security/auth/jwt-auth.guard";
import { PrivilegesGuard } from "@core/security/auth/privileges/privileges.guard";
import { IpGuard } from "@core/security/filters/ip/ip.guard";
import { UserAgentGuard } from "@core/security/filters/user-agent/user-agent.guard";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { AppController } from "./app.controller";
import { AllExceptionsFiler } from "./exception/all-exceptions.filter";
import { ExceptionModule } from "./exception/exception.module";
import { GameModule } from "./game/game.module";
import { PrismaService } from "./prisma.service";
import { ZodValidationPipe } from "nestjs-zod";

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
		PrismaService,
	],
	exports: [PrismaService],
})
export class AppModule {}

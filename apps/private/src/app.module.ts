import { LoggingModule } from "@libs/logging";
import { LoggingInterceptor } from "@libs/logging/logging.interceptor";
import { SecurityModule } from "@libs/security";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from "@nestjs/core";
import { ThrottlerGuard, ThrottlerModule } from "@nestjs/throttler";
import { ZodValidationPipe } from "nestjs-zod";
import { AppController } from "./app.controller";
import { DatabaseModule, DatabaseModuleOptions } from "@libs/database";
import { JwtAuthGuard } from "@libs/security/modules/auth/jwt-auth.guard";
import { PrivilegesGuard } from "@libs/security/modules/auth/privileges/privileges.guard";
import { IpGuard } from "@libs/security/modules/ip/ip.guard";
import { UserAgentGuard } from "@libs/security/modules/user-agent/user-agent.guard";
import { ExceptionModule } from "./exceptions/exception.module";
import { AllExceptionsFiler } from "./exceptions/all-exceptions.filter";
import * as schema from "./db/schemas/schema";
import { GameModule } from "./modules/game/game.module";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ".env.private" }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => [
        {
          ttl: configService.get<number>("THROTTLE_TTL") ?? 0,
          limit: configService.get<number>("THROTTLE_LIMIT") ?? 0,
        },
      ],
      inject: [ConfigService],
    }),
    DatabaseModule.forRootAsync({
      useFactory: (configService: ConfigService): DatabaseModuleOptions => ({
         host: configService.get<string>('DB_HOST') ?? '127.0.0.1',
        port: configService.get<number>('DB_PORT') ?? 3360,
        user: configService.get<string>('DB_USER') ?? 'user',
        password: configService.get<string>('DB_PASSWORD') ?? 'password',
        database: configService.get<string>('DB_NAME') ?? 'db',
        schema: schema,
      }),
      inject: [ConfigService],
    }),
    SecurityModule,
    LoggingModule,
    ExceptionModule,
    GameModule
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

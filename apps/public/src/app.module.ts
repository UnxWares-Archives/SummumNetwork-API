import { DatabaseModule, DatabaseModuleOptions } from "@libs/database";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { ThrottlerModule } from "@nestjs/throttler";
import * as schema from "./db/schemas/schema";
import { AppController } from "./app.controller";
import { GameModule } from "./modules/game/game.module";
import { APP_PIPE } from "@nestjs/core";
import { ZodValidationPipe } from "nestjs-zod";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: ".env.public" }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => [
        {
          ttl: configService.get<number>('THROTTLE_TTL') ?? 0,
          limit: configService.get<number>('THROTTLE_LIMIT') ?? 0,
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
    GameModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_PIPE,
      useClass: ZodValidationPipe,
    },
  ]
})
export class AppModule {}

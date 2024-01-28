import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import helmet from "@fastify/helmet";
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app: NestFastifyApplication =
    await NestFactory.create<NestFastifyApplication>(
      AppModule,
      new FastifyAdapter(),
    );

  const configService: ConfigService = app.get(ConfigService);

  //@ts-expect-error
  await app.register(helmet);

  await app.listen(configService.get<number>('PORT') ?? 3030, "0.0.0.0");
}
bootstrap();

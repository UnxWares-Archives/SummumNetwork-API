import { INestApplication } from "@nestjs/common";
import { NestFactory, Reflector } from "@nestjs/core";
import helmet from "@fastify/helmet";
import { AppModule } from "./app.module";
import {FastifyAdapter, NestFastifyApplication} from "@nestjs/platform-fastify";

async function bootstrap() {
	const app: NestFastifyApplication = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());

	await app.register(helmet);

	await app.listen(7070);
}

bootstrap();

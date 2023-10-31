import helmet from "@fastify/helmet";
import { INestApplication } from "@nestjs/common";
import { NestFactory, Reflector } from "@nestjs/core";
import {
	FastifyAdapter,
	NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { AppModule } from "./app.module";

async function bootstrap() {
	const app: NestFastifyApplication =
		await NestFactory.create<NestFastifyApplication>(
			AppModule,
			new FastifyAdapter(),
		);

	await app.register(helmet);

	await app.listen(7070, '0.0.0.0');
}

bootstrap();

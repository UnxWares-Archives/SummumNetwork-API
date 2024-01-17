import { NestFactory } from "@nestjs/core";
import {
	FastifyAdapter,
	NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { AppModule } from "./app.module";
import helmet from "@fastify/helmet";

async function bootstrap() {
	const app: NestFastifyApplication =
		await NestFactory.create<NestFastifyApplication>(
			AppModule,
			new FastifyAdapter(),
		);

  //@ts-expect-error
	await app.register(helmet);

	await app.listen(7070, "0.0.0.0");
}

bootstrap();

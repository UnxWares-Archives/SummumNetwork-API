import { INestApplication } from "@nestjs/common";
import { NestFactory, Reflector } from "@nestjs/core";
import { NestExpressApplication } from "@nestjs/platform-express";
import helmet from "helmet";
import { AppModule } from "./app.module";

async function bootstrap() {
	const app: INestApplication =
		await NestFactory.create<NestExpressApplication>(AppModule);

	app.use(helmet());

	app.listen(7070);
}

bootstrap();

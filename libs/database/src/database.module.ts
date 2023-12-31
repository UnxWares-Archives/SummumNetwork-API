import { Module } from "@nestjs/common";
import { DatabaseModuleClass } from "./database.module-definition";
import { DatabaseAsyncProvider, databaseProvider } from "./database.provider";
import { DatabaseSchema } from "./schema.type";

export interface DatabaseModuleOptions {
	host: string;
	port: number;
	user: string;
	password: string;
	database: string;
	schema: DatabaseSchema;
}

@Module({
	providers: [...databaseProvider],
	exports: [DatabaseAsyncProvider],
})
export class DatabaseModule extends DatabaseModuleClass {}

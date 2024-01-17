import { drizzle } from "drizzle-orm/mysql2";
import * as mysql from "mysql2/promise";
import { DatabaseModuleOptions } from "./database.module";
import { DATABASE_OPTIONS_TOKEN } from "./database.module-definition";

export const DatabaseAsyncProvider = "DatabaseAsyncProvider";

export const databaseProvider = [
	{
		provide: DatabaseAsyncProvider,
		useFactory: async (databaseOptions: DatabaseModuleOptions) => {
			const connection = await mysql.createConnection({
				host: databaseOptions.host,
				port: databaseOptions.port,
				user: databaseOptions.user,
				password: databaseOptions.password,
				database: databaseOptions.database,
			});

			const db = drizzle(connection, {
				schema: databaseOptions.schema,
				mode: "default",
			});

			return db;
		},
		inject: [DATABASE_OPTIONS_TOKEN],
		exports: [DatabaseAsyncProvider],
	},
];

import { Relations } from "drizzle-orm";
import { MySqlTableWithColumns } from "drizzle-orm/mysql-core";
import { ZodObject } from "zod";

export type DatabaseSchema = {
	[tableName: string]: MySqlTableWithColumns<any> | Relations<any> | ZodObject<any>;
};

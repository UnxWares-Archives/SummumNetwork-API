import { Relations } from "drizzle-orm";
import { MySqlTableWithColumns } from "drizzle-orm/mysql-core";

export type DatabaseSchema = {
	[tableName: string]: MySqlTableWithColumns<any> | Relations<any>;
};

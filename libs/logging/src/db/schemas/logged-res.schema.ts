import { InferInsertModel, InferSelectModel, sql } from "drizzle-orm";
import { datetime, int, json, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";

export const LoggedResponse = mysqlTable('logged_response', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  statusCode: int('status_code').notNull(),
  headers: json('headers'),
  body: json('body'),
  responseTime: int('response_time').notNull(),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(), 
});

export type ILoggedResponse = InferSelectModel<typeof LoggedResponse>;
export type ICreateLoggedResponse = InferInsertModel<typeof LoggedResponse>;

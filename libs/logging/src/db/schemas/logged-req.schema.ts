import { InferInsertModel, InferSelectModel, sql } from "drizzle-orm";
import { datetime, json, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";

export const LoggedRequest = mysqlTable('logged_request', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  ip: varchar('ip', { length: 50 }).notNull(),
  agent: varchar('agent', { length: 255 }).notNull(),
  method: varchar('method', { length: 50 }).notNull(),
  url: varchar('url', { length: 255 }).notNull(),
  queryParams: json('query_params'),
  headers: json('headers'),
  body: json('body'),
  cookies: json('cookies'),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export type ILoggedRequest = InferSelectModel<typeof LoggedRequest>;
export type ICreateLoggedRequest = InferInsertModel<typeof LoggedRequest>;

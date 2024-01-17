import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { LoggedResponse } from "./logged-res.schema";
import { LoggedRequest } from "./logged-req.schema";

export const Log = mysqlTable('log', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  ip: varchar('ip', { length: 50 }).notNull(),
  requestId: varchar('request_id', { length: 36 }).notNull().references(() => LoggedRequest.id),
  responseId: varchar('response_id', { length: 36 }).notNull().references(() => LoggedResponse.id),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const LogRelations = relations(Log, ({ one }) => ({
  request: one(LoggedRequest, {
    fields: [Log.requestId],
    references: [LoggedRequest.id]
  }),
  response: one(LoggedResponse, {
    fields: [Log.responseId],
    references: [LoggedResponse.id]
  }),
}));

export type ILog = InferSelectModel<typeof Log>;
export type ICreateLog = InferInsertModel<typeof Log>;

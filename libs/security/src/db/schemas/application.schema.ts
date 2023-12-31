import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { ApplicationPrivilege } from "./application_privilege.schema";

export const Application = mysqlTable('application', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  secret: varchar('secret', { length: 255 }).notNull(),
  description: varchar('description', { length: 255 }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const ApplicationRelations = relations(Application, ({ many }) => ({
  privileges: many(ApplicationPrivilege, { relationName: 'application_privilege' })
}))

export type IApplication = InferSelectModel<typeof Application>;
export type ICreateApplication = InferInsertModel<typeof Application>;

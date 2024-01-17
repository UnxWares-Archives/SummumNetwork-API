import { sql, InferSelectModel, InferInsertModel, relations } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { ApplicationPrivilege } from "./application_privilege.schema";

export const Privilege = mysqlTable('privilege', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  name: varchar('name', { length: 100 }).notNull(),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
})

export const PrivilegeRelations = relations(Privilege, ({ many }) => ({
  applications: many(ApplicationPrivilege)
}));

export type IPrivilege = InferSelectModel<typeof Privilege>;
export type ICreatePrivilege = InferInsertModel<typeof Privilege>;

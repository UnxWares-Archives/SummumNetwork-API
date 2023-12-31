import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";

export const AuthorizedIp = mysqlTable('authorized_ip', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  ip: varchar('ip', { length: 50 }).notNull()
})

export type IAuthorizedIp = InferSelectModel<typeof AuthorizedIp>;
export type ICreateAuthorizedIp = InferInsertModel<typeof AuthorizedIp>;

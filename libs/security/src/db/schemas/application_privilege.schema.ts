import { mysqlTable, primaryKey, varchar } from "drizzle-orm/mysql-core";
import { Application, IApplication } from "./application.schema";
import { IPrivilege, Privilege } from "./privilege.schema";
import { relations } from "drizzle-orm";

export const ApplicationPrivilege = mysqlTable('application_privilege', {
  applicationId: varchar('application_id', { length: 36 }).notNull().references(() => Application.id),
  privilegeId: varchar('privilege_id', { length: 36 }).notNull().references(() => Privilege.id),
}, (t) => ({
  pk: primaryKey({ columns: [t.applicationId, t.privilegeId] })
}));

export const ApplicationPrivilegeRelations = relations(ApplicationPrivilege, ({ one }) => ({
  application: one(Application, {
    fields: [ApplicationPrivilege.applicationId],
    references: [Application.id]
  }),
  privilege: one(Privilege, {
    fields: [ApplicationPrivilege.privilegeId],
    references: [Privilege.id]
  })
}));

export type IApplicationWithPrivileges = IApplication & {
  privileges: IPrivilege[]
}

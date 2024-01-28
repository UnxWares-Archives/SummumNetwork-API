import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameLauncherManifest } from "./manifest.schema";
import { GameLauncherInstanceGameLauncherInstanceLink } from "./instance_instance-link.schema";
import { createInsertSchema } from "drizzle-zod";

export const GameLauncherInstance = mysqlTable('game_launcher_instance', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  title: varchar('title', { length: 72 }).notNull(),
  updateId: varchar('update_id', { length: 36 }).notNull(),
  logo: varchar('logo', { length: 255 }).notNull(),
  icon: varchar('icon', { length: 255 }).notNull(),
  changelog: varchar('changelog', { length: 255 }).notNull(),
  manifestId: varchar('manifest_id', { length: 36 }).notNull().references(() => GameLauncherManifest.id, { onDelete: 'cascade' }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
})

export const GameLauncherInstanceRelations = relations(GameLauncherInstance, ({ one, many }) => ({
  launcherManifest: one(GameLauncherManifest, {
    fields: [GameLauncherInstance.manifestId],
    references: [GameLauncherManifest.id],
  }),
  link: many(GameLauncherInstanceGameLauncherInstanceLink),
}));

export type IGameLauncherInstance = InferSelectModel<typeof GameLauncherInstance>;
export type ICreateGameLauncherInstance = InferInsertModel<typeof GameLauncherInstance>;

export const InsertGameLauncherInstanceSchema = createInsertSchema(GameLauncherInstance);

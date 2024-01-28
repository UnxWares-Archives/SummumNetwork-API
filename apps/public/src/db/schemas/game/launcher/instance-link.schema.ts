import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameLauncherInstanceGameLauncherInstanceLink } from "./instance_instance-link.schema";

export const GameLauncherInstanceLink = mysqlTable('game_launcher_instance_link', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  icon: varchar('icon', { length: 255 }).notNull(),
  url: varchar('url', { length: 255 }).notNull(),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
})

export const GameLauncherInstanceLinkRelations = relations(GameLauncherInstanceLink, ({ many }) => ({
  instance: many(GameLauncherInstanceGameLauncherInstanceLink),
}));

export type IGameLauncherInstanceLink = InferSelectModel<typeof GameLauncherInstanceLink>;
export type ICreateGameLauncherInstanceLink = InferInsertModel<typeof GameLauncherInstanceLink>;

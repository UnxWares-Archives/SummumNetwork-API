import { mysqlTable, primaryKey, varchar } from "drizzle-orm/mysql-core";
import { GameLauncherInstance } from "./instance.schema";
import { GameLauncherInstanceLink } from "./instance-link.schema";
import { relations } from "drizzle-orm";

export const GameLauncherInstanceGameLauncherInstanceLink = mysqlTable('game_launcher_instance_game_launcher_instance_link', {
  instanceId: varchar('instance_id', { length: 36 }).notNull().references(() => GameLauncherInstance.id),
  linkId: varchar('link_id', { length: 36 }).notNull().references(() => GameLauncherInstanceLink.id),
}, (t) => ({
    pk: primaryKey({ columns: [t.instanceId, t.linkId] })
}));

export const GameLauncherInstanceGameLauncherInstanceLinkRelations = relations(GameLauncherInstanceGameLauncherInstanceLink, ({ one }) => ({
  instance: one(GameLauncherInstance, {
    fields: [GameLauncherInstanceGameLauncherInstanceLink.instanceId],
    references: [GameLauncherInstance.id],
  }),
  link: one(GameLauncherInstanceLink, {
    fields: [GameLauncherInstanceGameLauncherInstanceLink.linkId],
    references: [GameLauncherInstanceLink.id],
  })
})) 

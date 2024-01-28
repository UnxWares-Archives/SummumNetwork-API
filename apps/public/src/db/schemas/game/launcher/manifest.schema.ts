import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, int, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameLauncherInstance, IGameLauncherInstance } from "./instance.schema";
import { createInsertSchema } from "drizzle-zod";

export const GameLauncherManifest = mysqlTable('game_launcher_manifest', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  launcherVersion: int('launcher_version').notNull(),
  launcherChecksum: varchar('launcher_checksum', { length: 256 }).notNull(),
  launcherSize: int('launcher_size').notNull(),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameLauncherManifestRelations = relations(GameLauncherManifest, ({ many }) => ({
  launcherInstance: many(GameLauncherInstance),
}));

export type IGameLauncherManifest = InferSelectModel<typeof GameLauncherManifest>;
export type ICreateGameLauncherManifest = InferInsertModel<typeof GameLauncherManifest>;

export const InsertGameLauncherManifestSchema = createInsertSchema(GameLauncherManifest);

export type IGameLauncherManifestWithInstances = IGameLauncherManifest & {
  instances: IGameLauncherInstance[]
}

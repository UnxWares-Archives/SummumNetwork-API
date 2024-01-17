import { datetime, json, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameServerProfile } from "../server-profile.schema";
import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";

export const GameServerSpawn = mysqlTable('game_server_spawn', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  dimension: json('dimension').notNull(),
  position: json('position').notNull(),
  rotation: json('rotation').notNull(),
  serverProfileId: varchar('server_profile_id', { length: 36 }).notNull().references(() => GameServerProfile.id, { onDelete: 'cascade'}),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameServerSpawnRelations = relations(GameServerSpawn, ({ one }) => ({
  serverProfile: one(GameServerProfile, {
    fields: [GameServerSpawn.serverProfileId],
    references: [GameServerProfile.id],
    relationName: 'spawn_server_profile'
  })
}));

export type IGameServerSpawn = InferSelectModel<typeof GameServerSpawn>;
export type ICreateGameServerSpawn = InferInsertModel<typeof GameServerSpawn>;

export const InsertGameServerSpawnSchema = createInsertSchema(GameServerSpawn);

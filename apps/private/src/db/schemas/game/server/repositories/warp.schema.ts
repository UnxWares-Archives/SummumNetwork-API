import { datetime, json, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameServerProfile } from "../server-profile.schema";
import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";

export const GameServerWarp = mysqlTable('game_server_warp', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  name: varchar('name', { length: 256 }).notNull(),
  dimension: json('dimension').notNull(),
  position: json('position').notNull(),
  rotation: json('rotation').notNull(),
  serverProfileId: varchar('server_profile_id', { length: 36 }).notNull().references(() => GameServerProfile.id, { onDelete: 'cascade' }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameServerWarpRelations = relations(GameServerWarp, ({ one }) => ({
  serverProfile: one(GameServerProfile, {
    fields: [GameServerWarp.serverProfileId],
    references: [GameServerProfile.id],
    relationName: 'warp_server_profile',
  }) 
}));

export type IGameServerWarp = InferSelectModel<typeof GameServerWarp>;
export type ICreateGameServerWarp = InferInsertModel<typeof GameServerWarp>;

export const InsertGameServerWarpSchema = createInsertSchema(GameServerWarp);

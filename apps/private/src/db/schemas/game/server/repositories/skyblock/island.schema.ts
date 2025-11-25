import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, float, int, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { createInsertSchema } from "drizzle-zod";
import { uuid } from "uuidv4";
import { GameServerProfile } from "../../server-profile.schema";
import { GameServerArea } from "../area.schema";

export const GameServerIsland = mysqlTable('game_server_island', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  index: int('index').notNull(),
  serverProfileId: varchar('server_profile_id', { length: 36 }).notNull().references(() => GameServerProfile.id, { onDelete: 'cascade' }),
  areaId: varchar('area_id', { length: 36 }).unique().notNull().references(() => GameServerArea.id, { onDelete: 'cascade' }),
  level: int('level').notNull(),
  xp: float('xp').notNull(),
  bLimitUpgradeLevel: int('blimit_upgrade_level').notNull(),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
})

export const GameServerIslandRelations = relations(GameServerIsland, ({ one }) => ({
  serverProfile: one(GameServerProfile, {
    fields: [GameServerIsland.serverProfileId],
    references: [GameServerProfile.id]
  }),
  area: one(GameServerArea, {
    fields: [GameServerIsland.areaId],
    references: [GameServerArea.id]
  })
}));

export type IGameServerIsland = InferSelectModel<typeof GameServerIsland>;
export type ICreateGameServerIsland = InferInsertModel<typeof GameServerIsland>;

export const InsertGameServerIslandSchema = createInsertSchema(GameServerIsland);

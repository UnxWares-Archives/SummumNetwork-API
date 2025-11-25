import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, int, json, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameServerIsland } from "./island.schema";
import { GamePlayerSkyblockProfile, GameServerProfile } from "../../../../schema";
import { createInsertSchema } from "drizzle-zod";

export const GameServerIslandTeam = mysqlTable('game_server_island_team', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  serverProfileId: varchar('server_profile_id', { length: 36 }).notNull().references(() => GameServerProfile.id, { onDelete: 'cascade' }),
  islandId: varchar('island_id', { length: 36 }).unique().notNull().references(() => GameServerIsland.id, { onDelete: 'cascade' }),
  maxMembers: int('max_members').notNull(),
  ownerId: varchar('owner_id', { length: 36 }).unique().notNull().references(() => GamePlayerSkyblockProfile.id, { onDelete: 'cascade' }),
  privilege: json('privilege'),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameServerIslandTeamRelations = relations(GameServerIslandTeam, ({ one, many }) => ({
  serverProfile: one(GameServerProfile, {
    fields: [GameServerIsland.serverProfileId],
    references: [GameServerProfile.id]
  }),
  island: one(GameServerIsland, {
    fields: [GameServerIslandTeam.islandId],
    references: [GameServerIsland.id]
  }),
  owner: one(GamePlayerSkyblockProfile, {
    fields: [GameServerIslandTeam.ownerId],
    references: [GamePlayerSkyblockProfile.id]
  }),
  members: many(GamePlayerSkyblockProfile)
}));

export type IGameServerIslandTeam = InferSelectModel<typeof GameServerIslandTeam>;
export type ICreateGameServerIslandTeam = InferInsertModel<typeof GameServerIslandTeam>;

export const InsertGameServerIslandTeamSchema = createInsertSchema(GameServerIslandTeam);

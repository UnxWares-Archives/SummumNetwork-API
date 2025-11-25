import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GamePlayer } from "../player.schema";
import { createInsertSchema } from "drizzle-zod";
import { GameServerIslandTeam } from "../../../schema";

export const GamePlayerSkyblockProfile = mysqlTable('game_player_skyblock_profile', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  playerId: varchar('player_id', { length: 36 }).notNull().references(() => GamePlayer.id, { onDelete: 'cascade' }),
  islandTeamId: varchar('island_team_id', { length: 36 }).references(() => GameServerIslandTeam.id),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GamePlayerSkyblockProfileRelations = relations(GamePlayerSkyblockProfile, ({ one }) => ({
  player: one(GamePlayer, {
    fields: [GamePlayerSkyblockProfile.playerId],
    references: [GamePlayer.id],
  }),
  islandTeam: one(GameServerIslandTeam, {
    fields: [GamePlayerSkyblockProfile.islandTeamId],
    references: [GameServerIslandTeam.id]
  })
}));

export type IGamePlayerSkyblockProfile = InferSelectModel<typeof GamePlayerSkyblockProfile>;
export type ICreateGamePlayerSkyblockProfile = InferInsertModel<typeof GamePlayerSkyblockProfile>;

export const InsertGamePlayerSkyblockProfileSchema = createInsertSchema(GamePlayerSkyblockProfile);

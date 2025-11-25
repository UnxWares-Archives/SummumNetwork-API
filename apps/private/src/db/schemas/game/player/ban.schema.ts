import { datetime, mysqlTable, text, varchar } from "drizzle-orm/mysql-core";

import { uuid } from "uuidv4";
import { GamePlayer } from "./player.schema";
import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";

export const GamePlayerBan = mysqlTable('game_player_ban', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  bannedUntil: datetime('banned_until').notNull(),
  reason: text('reason'),
  bannedBy: varchar('banned_by', { length: 36 }).notNull(),
  playerId: varchar('player_id', { length: 36 }).notNull().references(() => GamePlayer.id, { onDelete: 'cascade' }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GamePlayerBanRelations = relations(GamePlayerBan, ({ one }) => ({
  player: one(GamePlayer, {
    fields: [GamePlayerBan.playerId],
    references: [GamePlayer.id],
  })
}));

export type IGamePlayerBan = InferSelectModel<typeof GamePlayerBan>;
export type ICreateGamePlayerBan = InferInsertModel<typeof GamePlayerBan>;

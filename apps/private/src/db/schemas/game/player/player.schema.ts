import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { boolean, datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GamePlayerBan } from "./ban.schema";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const GamePlayer = mysqlTable('game_player', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  name: varchar('name', { length: 256 }),
  lastLogin: datetime('last_login'),
  partreonIsPatron: boolean('patreon_is_patron'),
  patreonType: varchar('patreon_type', { length: 256 }),
  patreonUntil: datetime('patreon_until'),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),  
});

export const GamePlayerRelations = relations(GamePlayer, ({ many }) => ({
  bans: many(GamePlayerBan),
}));

export type IGamePlayer = InferSelectModel<typeof GamePlayer>;
export type ICreateGamePlayer = InferInsertModel<typeof GamePlayer>;

export const InsertGamePlayerSchema = createInsertSchema(GamePlayer).merge(z.object({ lastLogin: z.coerce.date() }));

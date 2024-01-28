import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { boolean, datetime, int, json, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameServerProfile } from "../server-profile.schema";
import { createInsertSchema } from "drizzle-zod";

export const GameServerArea = mysqlTable('game_server_area', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  name: varchar('name', { length: 256 }).notNull(),
  priority: int('priority').notNull(),
  isDefault: boolean('is_default').notNull(),
  time: int('time').notNull(),
  overrideTime: boolean('override_time').notNull(),
  weather: varchar('weather', { length: 256 }).notNull(),
  overrideWeather: boolean('override_weather').notNull(),
  flags: json('flags').$type<object>().notNull(),
  dimension: json('dimension').$type<{ namespace: string, path: string }>().notNull(),
  aPosition: json('a_position').$type<{ x: number, y: number, z: number }>().notNull(),
  bPosition: json('b_position').$type<{ x: number, y: number, z: number }>().notNull(),
  serverProfileId: varchar('server_profile_id', { length: 36 }).notNull().references(() => GameServerProfile.id, { onDelete: 'cascade' }),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameServerAreaRelations = relations(GameServerArea, ({ one }) => ({
  serverProfile: one(GameServerProfile, {
    fields: [GameServerArea.serverProfileId],
    references: [GameServerProfile.id],
  })
}));

export type IGameServerArea = InferSelectModel<typeof GameServerArea>;
export type ICreateGameServerArea = InferInsertModel<typeof GameServerArea>;

export const InsertGameServerAreaSchema = createInsertSchema(GameServerArea);

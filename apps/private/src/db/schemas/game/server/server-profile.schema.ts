import { Application } from "@core/security/db/schemas/application.schema";
import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameServerArea } from "./repositories/area.schema";
import { GameServerSpawn } from "./repositories/spawn.schema";
import { GameServerAfkLocation } from "./repositories/afk-location.schema";

export const GameServerProfile = mysqlTable('game_server_profile', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  applicationId: varchar('application_id', { length: 36 }).notNull().references(() => Application.id, { onDelete: 'cascade'}),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameServerProfileRelations = relations(GameServerProfile, ({ one, many }) => ({
  application: one(Application, {
    fields: [GameServerProfile.applicationId],
    references: [Application.id],
    relationName: 'server_profile_application',
  }),
  serverAreas: many(GameServerArea, { relationName: 'server_profile_area' }),
  serverSpawns: many(GameServerSpawn, { relationName: 'server_profile_spawn' }),
  serverWarps: many(GameServerSpawn, { relationName: 'server_profile_warp' }),
  serverAfkLocations: many(GameServerAfkLocation, { relationName: 'server_profile_afk_location' }),
}));

export type IGameServerProfile = InferSelectModel<typeof GameServerProfile>;
export type ICreateGameServerProfile = InferInsertModel<typeof GameServerProfile>;

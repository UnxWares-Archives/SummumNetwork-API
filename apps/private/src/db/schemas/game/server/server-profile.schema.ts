import { Application } from "@libs/security/db/schemas/application.schema";
import { InferInsertModel, InferSelectModel, relations, sql } from "drizzle-orm";
import { boolean, datetime, mysqlTable, varchar } from "drizzle-orm/mysql-core";
import { uuid } from "uuidv4";
import { GameServerArea } from "./repositories/area.schema";
import { GameServerSpawn } from "./repositories/spawn.schema";
import { GameServerAfkLocation } from "./repositories/afk-location.schema";
import { createInsertSchema } from "drizzle-zod";

export const GameServerProfile = mysqlTable('game_server_profile', {
  id: varchar('id', { length: 36 }).primaryKey().$defaultFn(() => uuid()).notNull(),
  applicationId: varchar('application_id', { length: 36 }).notNull().references(() => Application.id, { onDelete: 'cascade' }),
  isMaintenance: boolean("is_maintenance").default(false).notNull(),
  createdAt: datetime('created_at').default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: datetime('updated_at').default(sql`CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`).notNull(),
});

export const GameServerProfileRelations = relations(GameServerProfile, ({ one, many }) => ({
  application: one(Application, {
    fields: [GameServerProfile.applicationId],
    references: [Application.id],
  }),
  serverAreas: many(GameServerArea),
  serverSpawns: many(GameServerSpawn),
  serverWarps: many(GameServerSpawn),
  serverAfkLocations: many(GameServerAfkLocation),
}));

export type IGameServerProfile = InferSelectModel<typeof GameServerProfile>;
export type ICreateGameServerProfile = InferInsertModel<typeof GameServerProfile>;

export const InsertGameServerProfileSchema = createInsertSchema(GameServerProfile);

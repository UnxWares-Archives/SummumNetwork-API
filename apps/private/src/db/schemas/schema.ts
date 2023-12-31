import { DatabaseSchema } from '@core/database/schema.type';
import * as securitySchema from '@core/security/db/schemas/schema';
import * as loggingSchema from '@core/logging/db/schemas/schema';

exportSchema(securitySchema);
exportSchema(loggingSchema);

export * from "./game/server/server-profile.schema";
export * from "./game/server/repositories/afk-location.schema";
export * from "./game/server/repositories/area.schema";
export * from "./game/server/repositories/spawn.schema";
export * from "./game/server/repositories/warp.schema";
export * from "./game/player/player.schema";
export * from "./game/player/ban.schema";

function exportSchema(schema: DatabaseSchema) {
  for (const key in schema) {
    if (key !== '__esModule') {
      module.exports[key] = schema[key];
    }
  }
}

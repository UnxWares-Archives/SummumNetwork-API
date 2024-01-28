import { DatabaseSchema } from "@libs/database/schema.type";

export * from "./game/launcher/instance.schema";
export * from "./game/launcher/manifest.schema";
export * from "./game/launcher/instance-link.schema";
export * from "./game/launcher/instance_instance-link.schema";

function exportSchema(schema: DatabaseSchema) {
  for (const key in schema) {
    if (key !== '__esModule') {
      module.exports[key] = schema[key];
    }
  }
}

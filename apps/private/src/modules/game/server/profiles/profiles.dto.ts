import { InsertGameServerProfileSchema } from "apps/private/src/db/schemas/schema";
import { createZodDto } from "nestjs-zod";
import { z } from "zod";

export class UpdateGameServerProfileDto extends createZodDto(InsertGameServerProfileSchema.pick({ isMaintenance: true, serverType: true, enabledFeatures: true })) {}

const QueryGameServerProfileSchema = z.object({
  serverType: z.string(),
  enabledFeatures: z.string().array()
});

export class QueryGameServerProfileDto extends createZodDto(QueryGameServerProfileSchema) {}

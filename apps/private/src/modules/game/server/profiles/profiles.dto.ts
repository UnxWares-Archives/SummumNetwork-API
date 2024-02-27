import { InsertGameServerProfileSchema } from "apps/private/src/db/schemas/schema";
import { createZodDto } from "nestjs-zod";

export class UpdateGameServerProfileDto extends createZodDto(InsertGameServerProfileSchema.pick({ isMaintenance: true })) {}

import { InsertGameLauncherInstanceSchema } from "apps/public/src/db/schemas/schema";
import { createZodDto } from "nestjs-zod";

export class CreateGameLauncherInstanceDto extends createZodDto(InsertGameLauncherInstanceSchema.omit({ manifestId: true, id: true })) {}
export class UpdateGameLauncherInstanceDto extends createZodDto(InsertGameLauncherInstanceSchema.omit({ manifestId: true, id: true }).partial()) {}

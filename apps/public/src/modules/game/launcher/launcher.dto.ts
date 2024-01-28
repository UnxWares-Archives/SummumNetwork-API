import { InsertGameLauncherManifestSchema } from "apps/public/src/db/schemas/schema";
import { createZodDto } from "nestjs-zod";

export class CreateGameLauncherManifestDto extends createZodDto(InsertGameLauncherManifestSchema.omit({ id: true })) {}
export class UpdateGameLauncherManifestDto extends createZodDto(InsertGameLauncherManifestSchema.omit({ id: true }).partial()) {}

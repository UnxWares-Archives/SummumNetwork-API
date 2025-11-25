import { InsertGamePlayerSkyblockProfileSchema } from "apps/private/src/db/schemas/schema";
import { createZodDto } from "nestjs-zod";

export class UpdateGamePlayerSkyblockProfileDto extends createZodDto(InsertGamePlayerSkyblockProfileSchema.pick({ islandTeamId: true })) {}

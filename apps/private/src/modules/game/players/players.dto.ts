import { InsertGamePlayerSchema } from "apps/private/src/db/schemas/schema";
import { createZodDto } from "nestjs-zod";

export class UpdateGamePlayerDto extends createZodDto(InsertGamePlayerSchema.pick({ name: true, lastLogin: true }).partial()) {}

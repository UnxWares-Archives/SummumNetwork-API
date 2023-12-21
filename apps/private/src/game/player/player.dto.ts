import { createZodDto } from "nestjs-zod";
import { z } from "zod";

const createPlayerDto = z.object({
  uuid: z.string().uuid(),
  name: z.string(),
});

export class CreatePlayerDto extends createZodDto(createPlayerDto) {}

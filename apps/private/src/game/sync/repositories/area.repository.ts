import { HasPrivileges } from "@core/security/auth/privileges/privileges.guard";
import { z } from "zod";
import RepositoryController from "../../../utils/repository-controller.decorator";

const position = z.object({
	x: z.number(),
	y: z.number(),
  z: z.number(),
});

const area = z.object({
	id: z.number(),
	name: z.string(),
	priority: z.number(),
	time: z.number(),
	overrideTime: z.boolean(),
	weather: z.string(),
	overrideWeather: z.boolean(),
	flags: z.record(z.boolean()),
  	dimension: z.object({
		namespace: z.string(),
		path: z.string(),
	}),
	aPosition: position,
	bPosition: position,
});

@HasPrivileges("game-sync")
@RepositoryController(
	"game/sync/repositories/areas",
	"gameSyncAreaRepository",
	{
		syncProfile: {
			use: true,
			inject: true,
		},
		data: {
			getAll: z.array(area),
			get: area,
			create: area.omit({ id: true }),
			update: area.omit({ id: true }),
		},
	},
)
export class GameSyncAreaRepository {}

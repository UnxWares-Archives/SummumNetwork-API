import {HasPrivileges} from "@core/security/auth/privileges/privileges.guard";
import RepositoryController from "../../../utils/repository-controller.decorator";
import {z} from "zod";

const afkLocation = z.object({
    id: z.number(),
    dimension: z.object({
        namespace: z.string(),
        path: z.string(),
    }),
    position: z.object({
        x: z.number(),
        y: z.number(),
        z: z.number(),
    }),
    rotation: z.object({
        yaw: z.number(),
        pitch: z.number(),
    }),
});

@HasPrivileges('game-sync')
@RepositoryController(
    "game/sync/repositories/afklocations",
    "gameSyncAfkLocationRepository",
    {
        syncProfile: {
            use: true,
            inject: true
        },
        data: {
            getAll: z.array(afkLocation),
            get: afkLocation,
            create: afkLocation.omit({ id: true }),
            update: afkLocation.omit({ id: true }),
        },
    },
)
export class GameSyncAfkLocationRepository {}

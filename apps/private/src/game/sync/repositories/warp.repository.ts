import {HasPrivileges} from "@core/security/auth/privileges/privileges.guard";
import RepositoryController from "../../../utils/repository-controller.decorator";
import {z} from "zod";

const warp = z.object({
    id: z.number(),
    name: z.string(),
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
    "game/sync/repositories/warps",
    "gameSyncWarpRepository",
    {
        syncProfile: {
            use: true,
            inject: true
        },
        data: {
            getAll: z.array(warp),
            get: warp,
            create: warp.omit({ id: true }),
            update: warp.omit({ id: true }),
        },
    },
)
export class GameSyncWarpRepository {}

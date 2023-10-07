import RepositoryController from "./repository-controller.decorator";
import {z} from "zod";

@RepositoryController('game/sync/repositories/test', 'gameSyncTestRepository', {
    syncProfile: {
        use: true,
        inject: true
    },
    data: {
        getAll: z.array(z.object({
            id: z.number(),
            name: z.string()
        })),
        get: z.object({
            id: z.number(),
            name: z.string()
        }),
        create: z.object({
            name: z.string()
        }),
        update: z.object({
            name: z.string()
        })
    }
})
export class GameSyncTestRepository {}
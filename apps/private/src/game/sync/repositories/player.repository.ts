import {HasPrivileges} from "@core/security/auth/privileges/privileges.guard";
import RepositoryController from "../../../utils/repository-controller.decorator";
import {z} from "zod";

const player = z.object({
    id: z.number(),
    uuid: z.string(),
})

@HasPrivileges("game-sync")
@RepositoryController(
    "game/sync/repositories/players",
    "gameSyncPlayerRepository",
    {
        syncProfile: {
            use: true,
            inject: true
        },
        data: {
            getAll: z.array(player),
            get: player,
            create: player.omit({ id: true }),
            update: player.omit({ id: true })
        }
    }
)
export class GameSyncPlayerRepository {}
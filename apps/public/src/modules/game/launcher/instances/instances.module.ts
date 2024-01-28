import { Module, forwardRef } from "@nestjs/common";
import { GameLauncherInstancesService } from "./instances.service";
import { GameLauncherInstancesController } from "./instances.controller";
import { GameLauncherModule } from "../launcher.module";

@Module({
  imports: [forwardRef(() => GameLauncherModule)],
  providers: [GameLauncherInstancesService],
  controllers: [GameLauncherInstancesController],
})
export class GameLauncherInstancesModule {}

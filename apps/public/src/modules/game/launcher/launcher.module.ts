import { Module } from "@nestjs/common";
import { GameLauncherController } from "./launcher.controller";
import { GameLauncherService } from "./launcher.service";
import { GameLauncherInstancesModule } from "./instances/instances.module";

@Module({
  imports: [GameLauncherInstancesModule],
  providers: [GameLauncherService],
  controllers: [GameLauncherController],
  exports: [GameLauncherService]
})
export class GameLauncherModule {}

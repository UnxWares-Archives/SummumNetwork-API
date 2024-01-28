import { Module } from "@nestjs/common";
import { GameLauncherModule } from "./launcher/launcher.module";

@Module({
  imports: [GameLauncherModule]
})
export class GameModule {}

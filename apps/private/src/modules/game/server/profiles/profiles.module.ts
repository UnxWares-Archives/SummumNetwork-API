import { Module } from "@nestjs/common";
import { GameServerProfilesService } from "./profiles.service";
import { GameServerProfilesController } from "./profiles.controller";

@Module({
  providers: [GameServerProfilesService],
  controllers: [GameServerProfilesController], 
  exports: [GameServerProfilesService]
}) 
export class GameServerProfilesModule { }

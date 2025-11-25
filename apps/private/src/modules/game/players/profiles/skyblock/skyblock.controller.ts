import { HasPrivileges } from "@libs/security/modules/auth/privileges/privileges.guard";
import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch } from "@nestjs/common";
import { IGamePlayerSkyblockProfile } from "apps/private/src/db/schemas/schema";
import { GamePlayersSkyblockProfileService } from "./skyblock.service";
import { UpdateGamePlayerSkyblockProfileDto } from "./skyblock.dto";

@Controller('game/players/:playerId/skyblock')
export class GamePlayersSkyblockProfileController {

  constructor(private profilesService: GamePlayersSkyblockProfileService) {}

  @HasPrivileges('game.players.profiles.skyblock.get')
  @Get()
  async getProfile(@Param('playerId', ParseUUIDPipe) playerId: string) {
    const profile: IGamePlayerSkyblockProfile | null = await this.profilesService.findOne(playerId);
    
    if (profile) return await this.profilesService.parseProfileOutput(profile);

    return await this.profilesService.parseProfileOutput(this.profilesService.createProfile(playerId));
  }

  @HasPrivileges('game.players.profiles.skyblock.update')
  @Patch()
  async updateProfile(@Param('playerId', ParseUUIDPipe) playerId: string, @Body() body: UpdateGamePlayerSkyblockProfileDto) {
    return await this.profilesService.parseProfileOutput(this.profilesService.updateProfile(playerId, body));
  }

  @HasPrivileges('game.players.profiles.skyblock.delete')
  @Delete()
  async deleteProfile(@Param('playerId', ParseUUIDPipe) playerId: string) {
    await this.profilesService.deleteProfile(playerId);  
  }
}

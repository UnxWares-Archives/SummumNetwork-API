import { HasPrivileges } from "@libs/security/modules/auth/privileges/privileges.guard";
import { Controller, Delete, Get, InternalServerErrorException } from "@nestjs/common";
import { GameServerProfilesService } from "./profiles.service";
import { IGameServerProfile } from "apps/private/src/db/schemas/schema";
import { Payload } from "@libs/security/modules/auth/payload.decorator";
import { JwtPayload } from "@libs/security/modules/auth/jwt-payload.interface";

@HasPrivileges('game.server.profile')
@Controller('game/server/profile')
export class GameServerProfilesController {
 
  constructor(private profilesService: GameServerProfilesService) {}

  @HasPrivileges('game.server.profile.get')
  @Get()
  async getServerProfile(@Payload() payload: JwtPayload): Promise<IGameServerProfile> {
    const profile = await this.profilesService.findFirst(payload.sub);

    if (profile) return profile;

    const createdProfile: IGameServerProfile | null = await this.profilesService.createProfile(payload.sub);
    
    if (createdProfile) return createdProfile;

    throw new InternalServerErrorException('Failed to get Server Profile');
  }

  @HasPrivileges('game.server.profile.delete')
  @Delete()
  async deleteServerProfile(@Payload() payload: JwtPayload): Promise<{ message: string }> {
    await this.profilesService.deleteProfile(payload.sub);

    return { message: 'Successfully deleted Server Profile' }; 
  }
}

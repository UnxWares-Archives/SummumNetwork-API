import { HasPrivileges } from "@libs/security/modules/auth/privileges/privileges.guard";
import { Body, Controller, Delete, Get, InternalServerErrorException, NotFoundException, Patch, Query } from "@nestjs/common";
import { GameServerProfilesService } from "./profiles.service";
import { IGameServerProfile } from "apps/private/src/db/schemas/schema";
import { Payload } from "@libs/security/modules/auth/payload.decorator";
import { JwtPayload } from "@libs/security/modules/auth/jwt-payload.interface";
import { QueryGameServerProfileDto, UpdateGameServerProfileDto } from "./profiles.dto";

@HasPrivileges('game.server.profile')
@Controller('game/server')
export class GameServerProfilesController {
 
  constructor(private profilesService: GameServerProfilesService) {}

  @HasPrivileges('game.server.profile.get')
  @Get('profile')
  async getServerProfile(@Payload() payload: JwtPayload): Promise<IGameServerProfile> {
    const profile = await this.profilesService.findFirst(payload.sub);

    if (profile) return this.profilesService.parseProfile(profile);

    const createdProfile: IGameServerProfile | null = await this.profilesService.createProfile(payload.sub);
    
    if (createdProfile) return this.profilesService.parseProfile(createdProfile);

    throw new InternalServerErrorException('Failed to get Server Profile');
  }

  @HasPrivileges('game.server.profile.update')
  @Patch('profile')
  async updateServerProfile(@Payload() payload: JwtPayload, @Body() body: UpdateGameServerProfileDto): Promise<IGameServerProfile> {
    const profile: IGameServerProfile = await this.getServerProfile(payload)
    
    return this.profilesService.parseProfile(await this.profilesService.updateProfile(profile.id, body));
  }

  @HasPrivileges('game.server.profile.delete')
  @Delete('profile')
  async deleteServerProfile(@Payload() payload: JwtPayload): Promise<{ message: string }> {
    await this.profilesService.deleteProfile(payload.sub);

    return { message: 'Successfully deleted Server Profile' }; 
  }

  @HasPrivileges('game.server.profiles.get')
  @Get('profiles')
  async getServerProfiles(@Query('q') query: QueryGameServerProfileDto): Promise<IGameServerProfile[]> {
    const profiles: IGameServerProfile[] | null = await this.profilesService.findAll();

    let filteredProfiles = profiles;

    if (!profiles) throw new NotFoundException();

    if (query.serverType) filteredProfiles = profiles.filter((p) => this.profilesService.parseProfile(p).serverType === query.serverType);

    if (!filteredProfiles) throw new NotFoundException();

    console.log(query.enabledFeatures)

    if (query.enabledFeatures && Array.isArray(query.enabledFeatures)) {
        const filters = query.enabledFeatures.map(feature => feature.trim());
        filteredProfiles = filteredProfiles.filter((p) => {
            const parsedProfile = this.profilesService.parseProfile(p);
            return filters.every(filter => parsedProfile.enabledFeatures.includes(filter));
        });
    }

    if (!filteredProfiles) throw new NotFoundException();

    filteredProfiles.forEach((p, index) => {
      const parsedProfile = this.profilesService.parseProfile(p);
      //@ts-expect-error
      filteredProfiles[index] = parsedProfile;
    });

    return filteredProfiles;
  }
}

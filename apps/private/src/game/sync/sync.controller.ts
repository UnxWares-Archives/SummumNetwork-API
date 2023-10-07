import {
    BadRequestException,
    Controller,
    Delete,
    Get,
    InternalServerErrorException
} from "@nestjs/common";
import {JwtPayload} from "@core/security/auth/jwt-payload.interface";
import {Payload} from "@core/security/auth/payload.decorator";
import {GameSyncProfilesService} from "./profiles/profiles.service";
import {GameSyncProfile} from "../../../prisma/client";
import {HasPrivileges} from "@core/security/auth/privileges/privileges.guard";

@HasPrivileges('game-sync')
@Controller('game/sync')
export class GameSyncController {
    constructor(private profilesService: GameSyncProfilesService) {}

    @Get()
    async getSyncProfile(@Payload() payload: JwtPayload): Promise<GameSyncProfile> {
        try {
            const profile: GameSyncProfile = await this.profilesService.findOne(payload.applicationId);
            if (profile) {
                return profile;
            }

            const createdProfile: GameSyncProfile = await this.profilesService.createProfile(payload.applicationId);
            if (!createdProfile) {
                throw new InternalServerErrorException('Failed to create Game Sync Profile: Creation returned a null profile.');
            }

            return createdProfile;
        } catch (error) {
            throw new InternalServerErrorException(`Failed to get Game Sync Profile`);
        }
    }

    @Delete()
    async deleteSyncProfile(@Payload() payload: JwtPayload): Promise<{message: string}> {
        try {
            const profile: GameSyncProfile = await this.profilesService.findOne(payload.applicationId);
            if (!profile) throw new BadRequestException('No Game Sync Profile found for deletion.');


            await this.profilesService.deleteProfile(profile.uuid);
            return { message: 'Successfully deleted Game Sync Profile.' };
        } catch (error) {
            throw new InternalServerErrorException(`Failed to delete Game Sync Profile: ${error.message || error}`);
        }
    }
}
import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "../../../../../db/schemas/schema";
import { and, eq } from "drizzle-orm";
import { uuid } from "uuidv4";
import { UpdateGamePlayerSkyblockProfileDto } from "./skyblock.dto";

@Injectable()
export class GamePlayersSkyblockProfileService {
 
  constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>) {}

  async createProfile(playerId: string): Promise<schema.IGamePlayerSkyblockProfile> {
    const profileUuid = uuid();

    try {
      await this.db.insert(schema.GamePlayerSkyblockProfile).values({ id: profileUuid, playerId });
    } catch (e) {
      throw new InternalServerErrorException('Failed to create Game Player Skyblock Profile');
    }

    const createdProfile: schema.IGamePlayerSkyblockProfile | null = await this.db.query.GamePlayerSkyblockProfile.findFirst({
      where: and(eq(schema.GamePlayerSkyblockProfile.id, profileUuid), eq(schema.GamePlayerSkyblockProfile.playerId, playerId))
    }) ?? null;

    if (!createdProfile) throw new InternalServerErrorException('Failed to create Game Player Skyblock Profile');

    return createdProfile;
  }

  async updateProfile(playerId: string, updateDto: UpdateGamePlayerSkyblockProfileDto): Promise<schema.IGamePlayerSkyblockProfile> {
    try {
      await this.db.update(schema.GamePlayerSkyblockProfile).set(updateDto).where(eq(schema.GamePlayerSkyblockProfile.playerId, playerId));
    } catch(e) {
      throw new InternalServerErrorException('Failed to update Game Player Skyblock Profile');
    }

    const updatedProfile: schema.IGamePlayerSkyblockProfile | null = await this.db.query.GamePlayerSkyblockProfile.findFirst({
      where: eq(schema.GamePlayerSkyblockProfile.playerId, playerId)
    }) ?? null;

    if (!updatedProfile) throw new InternalServerErrorException('Failed to update Game Player Skyblock Profile');

    return updatedProfile;
  }

  async findOne(playerId: string): Promise<schema.IGamePlayerSkyblockProfile | null> {
    return await this.db.query.GamePlayerSkyblockProfile.findFirst({
      where: eq(schema.GamePlayerSkyblockProfile.playerId, playerId)
    }) ?? null;
  }

  async deleteProfile(id: string) {
    try {
      await this.db.delete(schema.GamePlayerSkyblockProfile).where(eq(schema.GamePlayerSkyblockProfile.id, id));
    } catch(e) {
      throw new InternalServerErrorException('Failed to delete Game Player Skyblock Profile');
    }
  }

  async parseProfileOutput(profile: schema.IGamePlayerSkyblockProfile) {
    if (profile.islandTeamId.length === 0) {
      return profile;
    }
    const islandTeam: schema.IGameServerIslandTeam | null = await this.db.query.GameServerIslandTeam.findFirst({
      where: eq(schema.GameServerIslandTeam.id, profile.islandTeamId)
    }) ?? null;

    if (!islandTeam) return profile;

    return Object.assign(profile, { islandServerId: islandTeam.serverProfileId });
  }
}

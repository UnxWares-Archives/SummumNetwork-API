import { uuid } from "uuidv4";
import { Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "../../../../db/schemas/schema";
import { eq } from "drizzle-orm";
import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { UpdateGameServerProfileDto } from "./profiles.dto";

@Injectable()
export class GameServerProfilesService {

  constructor(@Inject(DatabaseAsyncProvider) private readonly db: MySql2Database<typeof schema>) {}

  /** 
   * @throws {InternalServerErrorException}
   */
  async createProfile(applicationId: string): Promise<schema.IGameServerProfile | null> {
    const profileUuid = uuid();

    try {
      await this.db.insert(schema.GameServerProfile).values({
        id: profileUuid,
        applicationId
      });

    } catch (e) {
      throw new InternalServerErrorException('Failed to create Server Profile');
    }
    return await this.db.query.GameServerProfile.findFirst({
      where: eq(schema.GameServerProfile.id, profileUuid)
    }) ?? null;
    /* return this.prismaService.gameSyncProfile.create({
      data: {
        uuid: crypto.randomUUID(),
        userApplication: { connect: { applicationId } },
      },
    }); */
  }

  async updateProfile(id: string, updateDto: UpdateGameServerProfileDto): Promise<schema.IGameServerProfile> {
    try {
      await this.db.update(schema.GameServerProfile).set(updateDto).where(eq(schema.GameServerProfile.id, id));
    } catch (e) {
      throw new InternalServerErrorException('Failed to update Game Server Profile');
    }

    const updatedProfile: schema.IGameServerProfile | null = await this.db.query.GameServerProfile.findFirst({
      where: eq(schema.GameServerProfile.id, id)
    }) ?? null;

    if (!updatedProfile) throw new InternalServerErrorException('Failed to update Game Server Profile');

    return updatedProfile;
  }

  async findFirst(applicationId: string): Promise<schema.IGameServerProfile | null> {
    return await this.db.query.GameServerProfile.findFirst({
      where: eq(schema.GameServerProfile.applicationId, applicationId)
    }) ?? null;
    /* return this.prismaService.gameSyncProfile.findUnique({
      where: { applicationId },
    }); */
  }

  async findAll(): Promise<schema.IGameServerProfile[] | null> {
    return await this.db.query.GameServerProfile.findMany();
  }
  
  /**
   * @throws {InternalServerErrorException}
   */
  async deleteProfile(applicationId: string) {
    try {
      await this.db.delete(schema.GameServerProfile).where(eq(schema.GameServerProfile.applicationId, applicationId))
    } catch(e) {
      throw new InternalServerErrorException('Failed to delete Server Profile')
    }
    /* return this.prismaService.gameSyncProfile.delete({
      where: { uuid },
    }); */
  }

  parseProfile(profile: schema.IGameServerProfile) {
    return {
      ...profile,
      //@ts-expect-error
      enabledFeatures: JSON.parse(profile.enabledFeatures)
    }
  }
}

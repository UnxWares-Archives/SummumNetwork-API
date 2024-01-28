import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { Inject, Injectable, InternalServerErrorException, NotFoundException } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "../../../../db/schemas/schema";
import { CreateGameLauncherInstanceDto, UpdateGameLauncherInstanceDto } from "./instances.dto";
import { GameLauncherService } from "../launcher.service";
import { uuid } from "uuidv4";
import { and, eq } from "drizzle-orm";

@Injectable()
export class GameLauncherInstancesService {

  constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>, private launcherService: GameLauncherService) {}

  async createInstance(createDto: CreateGameLauncherInstanceDto): Promise<schema.IGameLauncherInstance> {
    const manifest: schema.IGameLauncherManifest = await this.getManifest();
    const instanceUuid = uuid();

    try {
      await this.db.insert(schema.GameLauncherInstance).values(Object.assign(createDto, { id: instanceUuid, manifestId: manifest.id }));
    } catch(e) {
      throw new InternalServerErrorException('Failed to create Game Launcher Instance');
    }

    const createdInstance: schema.IGameLauncherInstance | null = await this.db.query.GameLauncherInstance.findFirst({
      where: and(eq(schema.GameLauncherInstance.id, instanceUuid), eq(schema.GameLauncherInstance.manifestId, manifest.id))
    }) ?? null;

    if (!createdInstance) throw new InternalServerErrorException('Failed to create Game Launcher Instance');

    return createdInstance;
  }

  async findOne(uuid: string): Promise<schema.IGameLauncherInstance | null> {
    const manifest: schema.IGameLauncherManifest = await this.getManifest();
    
    return await this.db.query.GameLauncherInstance.findFirst({
      where: and(eq(schema.GameLauncherInstance.id, uuid), eq(schema.GameLauncherInstance.manifestId, manifest.id))
    }) ?? null;
  }

  async findMany(): Promise<schema.IGameLauncherInstance[] | null> {
    const manifest: schema.IGameLauncherManifest = await this.getManifest();

    return await this.db.query.GameLauncherInstance.findMany({
      where: eq(schema.GameLauncherInstance.manifestId, manifest.id)
    });
  }

  async updateInstance(updateDto: UpdateGameLauncherInstanceDto, uuid: string): Promise<schema.IGameLauncherInstance> {
    const manifest: schema.IGameLauncherManifest = await this.getManifest();

    try {
      await this.db.update(schema.GameLauncherInstance).set(updateDto).where(and(eq(schema.GameLauncherInstance.id, uuid), eq(schema.GameLauncherInstance.manifestId, manifest.id)));
    } catch (e) {
      throw new InternalServerErrorException('Failed to update Game Launcher Instance');
    }

    const updatedInstance: schema.IGameLauncherInstance | null = await this.db.query.GameLauncherInstance.findFirst({
      where: and(eq(schema.GameLauncherInstance.id, uuid), eq(schema.GameLauncherInstance.manifestId, manifest.id))
    }) ?? null;

    if (!updatedInstance) throw new InternalServerErrorException('Failed to update Game Launcher Instance');

    return updatedInstance;
  }

  async deleteInstance(uuid: string) {
    const manifest: schema.IGameLauncherManifest = await this.getManifest();

    try {
      await this.db.delete(schema.GameLauncherInstance).where(and(eq(schema.GameLauncherInstance.id, uuid), eq(schema.GameLauncherInstance.manifestId, manifest.id)))
    } catch (e) {
      throw new InternalServerErrorException('Failed to delete Game Launcher Instance');
    }
  }

  async getManifest(): Promise<schema.IGameLauncherManifest> {
    const manifest: schema.IGameLauncherManifest | null = await this.launcherService.getManifest();

    if (!manifest) throw new NotFoundException('Game Launcher Manifest not found. Create it before using instances');

    return manifest;
  }
}

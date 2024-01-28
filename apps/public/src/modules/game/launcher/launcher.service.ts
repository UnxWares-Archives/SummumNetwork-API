import { ConflictException, Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import * as schema from "../../../db/schemas/schema";
import { MySql2Database } from "drizzle-orm/mysql2";
import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { CreateGameLauncherManifestDto, UpdateGameLauncherManifestDto } from "./launcher.dto";
import { uuid } from "uuidv4";
import { eq } from "drizzle-orm";

@Injectable()
export class GameLauncherService {
  
  constructor(@Inject(DatabaseAsyncProvider) private readonly db: MySql2Database<typeof schema>) {}

  async createManifest(createDto: CreateGameLauncherManifestDto): Promise<schema.IGameLauncherManifest> {
    const manifestUuid = uuid();
    
    const existingManifest: schema.IGameLauncherManifest | null = await this.db.query.GameLauncherManifest.findFirst() ?? null;

    if (existingManifest) throw new ConflictException('Game Launcher Manifest already exists. Cannot create a duplicate');

    try {
      await this.db.insert(schema.GameLauncherManifest).values(Object.assign(createDto, { id: manifestUuid }));
    } catch (e) {
      throw new InternalServerErrorException('Failed to create Game Launcher Manifest');
    }

    const createdManifest: schema.IGameLauncherManifest | null = await this.db.query.GameLauncherManifest.findFirst({
      where: eq(schema.GameLauncherManifest.id, manifestUuid)
    }) ?? null;

    if (!createdManifest) throw new InternalServerErrorException('Failed to create Game Launcher Manifest');

    return createdManifest;
  }

  async getManifest(): Promise<schema.IGameLauncherManifestWithInstances | null> {
    const result = await this.db.select().from(schema.GameLauncherManifest)
      .leftJoin(schema.GameLauncherInstance, eq(schema.GameLauncherManifest.id, schema.GameLauncherInstance.manifestId));

    if (!result || !result[0].game_launcher_manifest) return null;

    return Object.assign(result[0].game_launcher_manifest, { instances: result.map(item => item.game_launcher_instance!).filter(item => item !== null) });
  }

  async updateManifest(id: string, updatedDto: UpdateGameLauncherManifestDto): Promise<schema.IGameLauncherManifest> {
    try {
      await this.db.update(schema.GameLauncherManifest).set(updatedDto).where(eq(schema.GameLauncherManifest.id, id));
    } catch (e) {
      throw new InternalServerErrorException('Failed to update Game Launcher Manifest');
    }
    
    const updatedManifest: schema.IGameLauncherManifest | null = await this.db.query.GameLauncherManifest.findFirst({
      where: eq(schema.GameLauncherManifest.id, id)
    }) ?? null;

    if (!updatedManifest) throw new InternalServerErrorException('Failed to update Game Launcher Manifest');

    return updatedManifest;
  } 
}

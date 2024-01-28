import { Body, Controller, Get, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { CreateGameLauncherManifestDto, UpdateGameLauncherManifestDto } from "./launcher.dto";
import { IGameLauncherManifest, IGameLauncherManifestWithInstances } from "apps/public/src/db/schemas/schema";
import { GameLauncherService } from "./launcher.service";

@Controller('game/launcher')
export class GameLauncherController {

  constructor(private readonly launcherService: GameLauncherService) {}

  @Post()
  async createManifest(@Body() createDto: CreateGameLauncherManifestDto): Promise<IGameLauncherManifest> {
    return await this.launcherService.createManifest(createDto);
  }

  @Get()
  async getManifest(): Promise<IGameLauncherManifestWithInstances> {
    const manifest: IGameLauncherManifestWithInstances | null = await this.launcherService.getManifest();

    if (!manifest) throw new NotFoundException();

    return Object.assign({ "manifestVersion": 1 }, manifest);
  }

  @Patch('manifest/:id')
  async updateManifest(@Param('id') id: string, @Body() updateManifest: UpdateGameLauncherManifestDto): Promise<IGameLauncherManifest> {
    return await this.launcherService.updateManifest(id, updateManifest);
  }
}


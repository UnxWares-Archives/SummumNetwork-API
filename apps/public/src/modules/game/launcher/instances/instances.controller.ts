import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { CreateGameLauncherInstanceDto, UpdateGameLauncherInstanceDto } from "./instances.dto";
import { IGameLauncherInstance } from "apps/public/src/db/schemas/schema";
import { GameLauncherInstancesService } from "./instances.service";

@Controller('game/launcher/instances')
export class GameLauncherInstancesController {
  
  constructor(private instancesService: GameLauncherInstancesService) {}

  @Post()
  async createInstance(@Body() body: CreateGameLauncherInstanceDto): Promise<IGameLauncherInstance> {
    return await this.instancesService.createInstance(body);
  }

  @Get(':uuid')
  async getInstance(@Param('uuid') uuid: string): Promise<IGameLauncherInstance> {
    const instance: IGameLauncherInstance | null = await this.instancesService.findOne(uuid);

    if (!instance) throw new NotFoundException('Game Launcher Instance not found');

    return instance;
  }

  @Get()
  async getAllInstances(): Promise<IGameLauncherInstance[]> {
    const instances: IGameLauncherInstance[] | null = await this.instancesService.findMany();

    if (!instances) throw new NotFoundException('Game Launcher Instances not found');

    return instances;
  }

  @Patch(':uuid')
  async updateInstance(@Param('uuid') uuid: string, @Body() body: UpdateGameLauncherInstanceDto): Promise<IGameLauncherInstance> {
    return await this.instancesService.updateInstance(body, uuid);
  }

  @Delete(':uuid')
  async deleteInstance(@Param('uuid') uuid: string) {
    await this.instancesService.deleteInstance(uuid);
  }
}

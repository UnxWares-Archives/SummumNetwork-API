import { Body, Controller, Get, NotFoundException, Param, ParseUUIDPipe, Post } from "@nestjs/common";
import { Player } from "apps/private/prisma/client";
import { PlayerService } from "./player.service";
import { CreatePlayerDto } from "./player.dto";

@Controller('/game/player')
export class PlayerController {
  
  constructor(private playerService: PlayerService) {}

  @Get(':uuid')
  async getByUuid(@Param('uuid', ParseUUIDPipe) uuid: string): Promise<Player> {
    const player: Player = await this.playerService.getByUuid(uuid);

    if (!player) throw new NotFoundException('Cannot find Player')
    
    return player;
  }

  @Post()
  async createPlayer(@Body() body: CreatePlayerDto): Promise<any> { 
    return body;
  }
}

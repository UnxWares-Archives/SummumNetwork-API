import { GamePlayersService } from "./players.service";
import { HasPrivileges } from "@libs/security/modules/auth/privileges/privileges.guard";
import { Body, Controller, Get, Param, ParseUUIDPipe, Patch } from "@nestjs/common";
import { IGamePlayer } from "apps/private/src/db/schemas/schema";
import { UpdateGamePlayerDto } from "./players.dto";

@Controller('game/players')
export class GamePlayersController {

  constructor(private playersService: GamePlayersService) {}
  
  @HasPrivileges('game.players.get')
  @Get(':id')
  async getPlayer(@Param('id', ParseUUIDPipe) id: string) {
    const player: IGamePlayer | null = await this.playersService.findOne(id);

    if (player) return this.playersService.parsePlayerOutput(player);

    return this.playersService.parsePlayerOutput(await this.playersService.createPlayer(id));
  }

  @HasPrivileges('game.players.update')
  @Patch(':id')
  async updatePlayer(@Param('id', ParseUUIDPipe) id: string, @Body() body: UpdateGamePlayerDto) {
    return this.playersService.parsePlayerOutput(await this.playersService.updatePlayer(id, body));
  }
}

import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { BadRequestException, Inject, Injectable, InternalServerErrorException } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "../../../db/schemas/schema";
import { eq } from "drizzle-orm";
import { UpdateGamePlayerDto } from "./players.dto";
import { async } from "rxjs";

@Injectable()
export class GamePlayersService {

  constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>) {}

  async createPlayer(id: string): Promise<schema.IGamePlayer> {
    try {
      await this.db.insert(schema.GamePlayer).values({ id });
    } catch(e) {
      throw new InternalServerErrorException('Failed to create Game Player');
    }

    const createdPlayer: schema.IGamePlayer | null = await this.db.query.GamePlayer.findFirst({
      where: eq(schema.GamePlayer.id, id)
    }) ?? null;

    if (!createdPlayer) throw new InternalServerErrorException('Failed to create Game Player');

    return createdPlayer;
  }

  async updatePlayer(id: string, updateDto: UpdateGamePlayerDto): Promise<schema.IGamePlayer> {
    try {
      await this.db.update(schema.GamePlayer).set(updateDto).where(eq(schema.GamePlayer.id, id));
    } catch(e) {
      throw new InternalServerErrorException('Failed to update Game Player');
    }

    const updatedPlayer: schema.IGamePlayer | null = await this.db.query.GamePlayer.findFirst({
      where: eq(schema.GamePlayer.id, id)
    }) ?? null;
    
    if (!updatedPlayer) throw new InternalServerErrorException('Failed to update Game Player');

    return updatedPlayer;
  }

  async findOne(id: string): Promise<schema.IGamePlayer | null> {
    return await this.db.query.GamePlayer.findFirst({
      where: eq(schema.GamePlayer.id, id)
    }) ?? null;
  }

  parsePlayerOutput(player: schema.IGamePlayer) {
    return {
      id: player.id,
      name: player.name,
      banned: false,
      bannedUntil: "",
      bansAmount: 0,
      lastLogin: player.lastLogin,
      patreon: {
        isPatron: player.partreonIsPatron,
        type: player.patreonType,
        until: player.patreonUntil
      },
      gameProfiles: {

      },
      createdAt: player.createdAt
    }
  }
} 

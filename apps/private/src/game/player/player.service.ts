import { Injectable } from "@nestjs/common";
import { Player } from "apps/private/prisma/client";
import { PrismaService } from "../../prisma.service";

@Injectable()
export class PlayerService {

  constructor(private prismaService: PrismaService) {}

  async getByUuid(uuid: string): Promise<Player | null> {
    return this.prismaService.player.findUnique({
      where: { uuid }
    });
  }
}

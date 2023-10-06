import { Injectable } from "@nestjs/common";
import { AuthorizedIp } from "../../../prisma/client";
import { PrismaService } from "../../prisma.service";

@Injectable()
export class IpService {
	constructor(private prismaService: PrismaService) {}

	async validate(ip: string): Promise<boolean> {
		const authorizedIp: AuthorizedIp =
			await this.prismaService.authorizedIp.findUnique({
				where: { ip },
			});

		return !!authorizedIp;
	}
}

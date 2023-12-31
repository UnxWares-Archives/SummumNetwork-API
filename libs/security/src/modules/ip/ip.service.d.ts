import { PrismaService } from "../../../prisma.service";
export declare class IpService {
	private prismaService;
	constructor(prismaService: PrismaService);
	validate(ip: string): Promise<boolean>;
}

import { PrismaService } from "@/prisma.service";
import { Privilege, UserApplication } from "@prisma/client";
export declare class UsersService {
	private prismaService;
	constructor(prismaService: PrismaService);
	findOne(applicationId: string): Promise<UserApplication | null>;
	getPrivileges(applicationId: string): Promise<Privilege[] | null>;
}

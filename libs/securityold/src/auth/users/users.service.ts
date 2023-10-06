import { PrismaService } from "../../prisma.service";
import { Injectable } from "@nestjs/common";
import { Privilege, UserApplication } from "../../../prisma/client";

@Injectable()
export class UsersService {
	constructor(private prismaService: PrismaService) {}

	async findOne(applicationId: string): Promise<UserApplication | null> {
		return this.prismaService.userApplication.findUnique({
			where: { applicationId },
			include: { privileges: true },
		});
	}

	async getPrivileges(applicationId: string): Promise<Privilege[] | null> {
		return this.prismaService.privilege.findMany({
			where: {
				userApplications: {
					some: {
						applicationId,
					},
				},
			},
		});
	}
}

import {Inject, Injectable} from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserApplication } from "../../prisma/client";
import * as argon2 from "argon2";
import { JwtPayload } from "./jwt-payload.interface";
import { UsersService } from "./users/users.service";

@Injectable()
export class AuthService {
	constructor(
		private usersService: UsersService,
		private jwtService: JwtService,
	) {}

	async validateUser(
		applicationId: string,
		applicationSecret: string,
	): Promise<any> {
		const user: UserApplication = await this.usersService.findOne(
			applicationId,
		);

		if (
			user &&
			(await argon2.verify(user.applicationSecret, applicationSecret))
		) {
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			const { applicationSecret, ...result } = user;
			return result;
		}
		console.log('Authentification failed for user ' + user.applicationId)
		return null;
	}

	async login(user: UserApplication) {
		const payload: JwtPayload = {
			sub: user.id,
			applicationId: user.applicationId,
			privileges: await this.usersService.getPrivileges(user.applicationId),
		};
		return {
			accessToken: await this.jwtService.signAsync(payload),
		};
	}

	async getProfile(payload: JwtPayload): Promise<UserApplication | null> {
		const user: UserApplication = await this.usersService.findOne(
			payload.applicationId,
		);

		if (user) return user;

		return null;
	}
}

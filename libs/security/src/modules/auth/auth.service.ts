import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as argon2 from "argon2";
import { JwtPayload } from "./jwt-payload.interface";
import { ApplicationService } from "./application/application.service";
import * as schema from "@libs/security/db/schemas/schema";

@Injectable()
export class AuthService {
	constructor(
		private applicationsService: ApplicationService,
		private jwtService: JwtService,
	) {}

	async validateUser(applicationId: string, applicationSecret: string) {
		const application: schema.IApplication | null = await this.applicationsService.findOne(
			applicationId,
		);

		if (
			application &&
			(await argon2.verify(application.secret, applicationSecret))
		) {
			const { secret, ...result } = application;
			return result;
		}
		return null;
	}

	async login(application: schema.IApplication) {
		const payload: JwtPayload = {
			sub: application.id,
			privileges: await this.applicationsService.getPrivileges(application.id) ?? [],
		};
		return {
			accessToken: await this.jwtService.signAsync(payload),
		};
	}

	async getProfile(payload: JwtPayload): Promise<schema.IApplication | null> {
		const application: schema.IApplication | null = await this.applicationsService.findOne(
			payload.sub,
		);

		if (application) return application;

		return null;
	} 
} 

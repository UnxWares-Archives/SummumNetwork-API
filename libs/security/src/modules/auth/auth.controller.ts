import { Controller, Get, NotFoundException, Post, Request, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { Public } from "./jwt-auth.guard";
import { JwtPayload } from "./jwt-payload.interface";
import { LocalAuthGuard } from "./local-auth.guard";
import { Payload } from "./payload.decorator";
import { IApplication } from "@libs/security/db/schemas/application.schema";

@Controller("auth")
export class AuthController {
	constructor(
		private authService: AuthService,
	) {}

	@Public()
	@UseGuards(LocalAuthGuard)
	@Post("login")
	async login(@Request() req) {
		return this.authService.login(req.user);
	}

	@Get("profile")
	async getProfile(@Payload() payload: JwtPayload) {
    const profile: IApplication | null = await this.authService.getProfile(payload);

    if (!profile) throw new NotFoundException();

    const { secret, ...profileWithoutSecret } = profile;

		return profileWithoutSecret;
	}
}

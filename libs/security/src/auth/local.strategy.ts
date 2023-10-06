import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ContextId, ContextIdFactory, ModuleRef } from "@nestjs/core";
import { PassportStrategy } from "@nestjs/passport";
import { Request } from "express";
import { Strategy } from "passport-local";
import { AuthService } from "./auth.service";

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
	constructor(private moduleRef: ModuleRef) {
		super({
			passReqToCallback: true,
			usernameField: "applicationId",
			passwordField: "applicationSecret",
		});
	}

	async validate(request: Request, username: string, password: string) {
		const contextId: ContextId = ContextIdFactory.getByRequest(request);
		const authService: AuthService = await this.moduleRef.resolve(
			AuthService,
			contextId,
		);

		const user = await authService.validateUser(username, password);
		if (!user) throw new UnauthorizedException();

		return user;
	}
}

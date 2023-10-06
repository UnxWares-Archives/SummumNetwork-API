import { ExecutionContext, createParamDecorator } from "@nestjs/common";
import { JwtPayload } from "./jwt-payload.interface";

export const Payload = createParamDecorator(
	(data: unknown, ctx: ExecutionContext): JwtPayload => {
		const request = ctx.switchToHttp().getRequest();
		return <JwtPayload>request.user;
	},
);

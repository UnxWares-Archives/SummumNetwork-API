import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { FastifyRequest } from "fastify";
import { IpService } from "./ip.service";

@Injectable()
export class IpGuard implements CanActivate {
	constructor(private ipService: IpService) {}

	canActivate = async (context: ExecutionContext) => {
		const request: FastifyRequest = context.switchToHttp().getRequest();

		return await this.ipService.validate(request.ip);
	};
}

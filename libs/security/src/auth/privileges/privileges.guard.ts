import {
	CanActivate,
	ExecutionContext,
	Injectable,
	SetMetadata,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { Privilege } from "../../../prisma/client";
import { JwtPayload } from "../jwt-payload.interface";

const PRIVILEGES = "privileges";
export const HasPrivileges = (...privileges: string[]) =>
	SetMetadata(PRIVILEGES, privileges);

@Injectable()
export class PrivilegesGuard implements CanActivate {
	constructor(private reflector: Reflector) {}

	canActivate(context: ExecutionContext) {
		const requiredPrivileges: string[] = this.reflector.getAllAndOverride<
			string[]
		>(PRIVILEGES, [context.getHandler(), context.getClass()]);

		if (!requiredPrivileges) return true;

		const request = context.switchToHttp().getRequest();
		const payload: JwtPayload = request.user;

		console.log("Privileges: \n");
		console.log(payload);

		const userPrivileges: Privilege[] = payload.privileges || [];

		return requiredPrivileges.every((requiredPrivilege: string) =>
			userPrivileges.some(
				(userPrivilege: Privilege): boolean =>
					userPrivilege.name === requiredPrivilege,
			),
		);
	}
}

import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { PrivilegesEnum } from "./privileges.enum";
export declare const HasPrivileges: (
	...privileges: PrivilegesEnum[]
) => import("@nestjs/common").CustomDecorator<string>;
export declare class PrivilegesGuard implements CanActivate {
	private reflector;
	constructor(reflector: Reflector);
	canActivate(context: ExecutionContext): boolean;
}

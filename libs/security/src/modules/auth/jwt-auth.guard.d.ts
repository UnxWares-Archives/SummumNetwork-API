import { ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
export declare const Public: () => import("@nestjs/common").CustomDecorator<string>;
declare const JwtAuthGuard_base: any;
export declare class JwtAuthGuard extends JwtAuthGuard_base {
	private reflector;
	constructor(reflector: Reflector);
	canActivate(context: ExecutionContext): any;
}

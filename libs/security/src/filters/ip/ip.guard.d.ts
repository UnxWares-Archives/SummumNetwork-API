import { CanActivate, ExecutionContext } from "@nestjs/common";
import { IpService } from "./ip.service";
export declare class IpGuard implements CanActivate {
	private ipService;
	constructor(ipService: IpService);
	canActivate: (context: ExecutionContext) => Promise<boolean>;
}

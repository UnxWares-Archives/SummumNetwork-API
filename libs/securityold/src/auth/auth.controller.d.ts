import { AuthService } from "./auth.service";
import { JwtPayload } from "./jwt-payload.interface";
export declare class AuthController {
	private authService;
	constructor(authService: AuthService);
	login(req: any): Promise<{
		accessToken: any;
	}>;
	getProfile(payload: JwtPayload): Promise<{
		id: number;
		applicationId: string;
		description: string;
		createdAt: Date;
	}>;
}

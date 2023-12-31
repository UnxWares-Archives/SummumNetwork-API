import { JwtService } from "@nestjs/jwt";
import { UserApplication } from "@prisma/client";
import { JwtPayload } from "./jwt-payload.interface";
import { UsersService } from "./users/users.service";
export declare class AuthService {
	private usersService;
	private jwtService;
	constructor(usersService: UsersService, jwtService: JwtService);
	validateUser(applicationId: string, applicationSecret: string): Promise<any>;
	login(user: UserApplication): Promise<{
		accessToken: any;
	}>;
	getProfile(payload: JwtPayload): Promise<UserApplication | null>;
}

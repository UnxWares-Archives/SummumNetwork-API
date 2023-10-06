import { Injectable } from "@nestjs/common";

@Injectable()
export class UserAgentService {
	async validate(userAgent: string): Promise<boolean> {
		return userAgent === "SummumClient/1.0";
	}
}

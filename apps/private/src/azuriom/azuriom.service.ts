import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { AzuriomUserDto } from "./azuriom.dto";

@Injectable()
export class AzuriomService {
	constructor(private configService: ConfigService) {}

	async validate(
		username: string,
		uuid: string,
		accessToken: string,
	): Promise<boolean> {
		try {
			const response: Response = await fetch(
				`${this.configService.get<string>("AZURIOM_URL")}/api/auth/verify`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ access_token: accessToken }),
				},
			);

			const data = await response.json();

			if (!response.ok || data.status === "error") return false;

			const azUser: AzuriomUserDto = <AzuriomUserDto>data;

			return !(
				!(azUser.username === username) ||
				!(azUser.uuid === uuid.replace(/-/g, ""))
			);
		} catch (e) {
			console.error(e);
			return false;
		}
	}
}

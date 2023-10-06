import { ConfigService } from "@nestjs/config";
export declare class AzuriomService {
	private configService;
	constructor(configService: ConfigService);
	validate(
		username: string,
		uuid: string,
		accessToken: string,
	): Promise<boolean>;
}

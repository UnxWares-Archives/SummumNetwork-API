export declare class AzuriomUserDto {
	id: number;
	username: string;
	email: string;
	email_verified: boolean;
	money: number;
	role: {
		id: number;
		name: string;
		color: string;
	};
	banned: boolean;
	uuid: string;
	access_token: string;
	created_at: string;
}

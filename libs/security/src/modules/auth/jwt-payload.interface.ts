import { IPrivilege } from "@libs/security/db/schemas/privilege.schema";

export interface JwtPayload {
	sub: string;
	privileges: IPrivilege[];
	iat?: number;
	exp?: number;
}

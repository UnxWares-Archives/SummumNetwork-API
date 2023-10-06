import { Privilege } from "../../prisma/client";

export interface JwtPayload {
	sub: number;
	applicationId: string;
	privileges: Privilege[];
	iat?: number;
	exp?: number;
}

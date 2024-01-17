import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { Inject, Injectable } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "@libs/security/db/schemas/schema"
import { eq } from "drizzle-orm";

@Injectable()
export class IpService {
	constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>) {}

	async validate(ip: string): Promise<boolean> {
		const authorizedIp: schema.IAuthorizedIp | null = 
      await this.db.query.AuthorizedIp.findFirst({
        where: eq(schema.AuthorizedIp.ip, ip)
    }) ?? null;

		return !!authorizedIp;
	}
}

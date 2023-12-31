import { DatabaseAsyncProvider } from "@core/database/database.provider";
import { Inject, Injectable } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "@core/security/db/schemas/schema";
import { eq } from "drizzle-orm";

@Injectable()
export class ApplicationService {
	constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>) {}

	async findOne(applicationId: string): Promise<schema.IApplication | null> {
		return this.db.query.Application.findFirst({
      where: eq(schema.Application.id, applicationId),
      with: {
        privileges: true
      }
    });
  }

	async getPrivileges(applicationId: string): Promise<schema.IPrivilege[] | null> {
	  const result = await this.db.query.ApplicationPrivilege.findMany({
      where: eq(schema.ApplicationPrivilege.applicationId, applicationId),
      columns: {
        applicationId: false,
        privilegeId: false,
      },
      with: {
        privilege: true
      }
    });

    if (!result || result.length === 0) {
      return null;
    }

    return result.map(p => p.privilege);
  }
}

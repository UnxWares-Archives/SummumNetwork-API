import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { Inject, Injectable } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "@libs/security/db/schemas/schema";
import { eq } from "drizzle-orm";

@Injectable()
export class ApplicationService {
  constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>) { }

  async findOne(applicationId: string): Promise<schema.IApplicationWithPrivileges | null> {
    const result = await this.db.select().from(schema.ApplicationPrivilege)
      .leftJoin(schema.Application, eq(schema.ApplicationPrivilege.applicationId, schema.Application.id))
      .leftJoin(schema.Privilege, eq(schema.ApplicationPrivilege.privilegeId, schema.Privilege.id))
      .where(eq(schema.Application.id, applicationId));

    if (!result || !result[0].application) return null;
    console.log(Object.assign(result[0].application, { privileges: result.map(item => item.privilege) }));

    return Object.assign(result[0].application, { privileges: result.map(item => item.privilege!) });
  }

  async getPrivileges(applicationId: string): Promise<schema.IPrivilege[] | null> {
    const result = await this.db.select().from(schema.ApplicationPrivilege)
      .leftJoin(schema.Privilege, eq(schema.ApplicationPrivilege.privilegeId, schema.Privilege.id))
      .where(eq(schema.ApplicationPrivilege.applicationId, applicationId));

    console.log(result)

    if (!result || !result[0].privilege) {
      return null;
    }

    return result.map(p => p.privilege!);
  }
}

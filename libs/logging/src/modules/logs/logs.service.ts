import { DatabaseAsyncProvider } from "@libs/database/database.provider";
import { Inject, Injectable } from "@nestjs/common";
import { MySql2Database } from "drizzle-orm/mysql2";
import * as schema from "@libs/logging/db/schemas/schema"
import { uuid } from "uuidv4";

@Injectable()
export class LogsService {
	constructor(@Inject(DatabaseAsyncProvider) private db: MySql2Database<typeof schema>) {}

	async createLog(
		ip: string,
		requestId:  string,
		responseId: string,
	): Promise<void> {
		await this.db.insert(schema.Log).values({
      ip,
      requestId: requestId,
      responseId: responseId,
    });
  }

	async createRequest(
		ipAddress: string,
		agent: string,
		method: string,
		url: string,
		queryParameters: string,
		requestHeaders: string,
		requestBody: string,
		requestCookies: string,
	): Promise<string> {
		const id = uuid();

    await this.db.insert(schema.LoggedRequest).values({
      id,
      ip: ipAddress,
      agent: agent,
      method: method,
      url: url,
      queryParams: queryParameters,
      headers: requestHeaders,
      body: requestBody,
      cookies: requestCookies
    }).execute();

    return id;
  }

	async createResponse(
		responseStatusCode: number,
		responseHeaders: string,
		responseBody: string,
		responseTime: number,
	): Promise<string> {
		const id = uuid();

    await this.db.insert(schema.LoggedResponse).values({
      id,
      statusCode: responseStatusCode,
      headers: responseHeaders,
      body: responseBody,
      responseTime
    });

    return id;
  }
}

import { ModuleRef } from "@nestjs/core";
import { Request } from "express";
declare const LocalStrategy_base: any;
export declare class LocalStrategy extends LocalStrategy_base {
	private moduleRef;
	constructor(moduleRef: ModuleRef);
	validate(request: Request, username: string, password: string): Promise<any>;
}

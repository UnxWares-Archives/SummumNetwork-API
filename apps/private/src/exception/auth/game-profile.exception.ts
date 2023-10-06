import { HttpException, HttpStatus } from "@nestjs/common";

export class AuthGameProfileException extends HttpException {
	constructor(message: string) {
		super(message, HttpStatus.UNAUTHORIZED);
	}
}

import {Controller, Get} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {Public} from "@core/security/auth/jwt-auth.guard";

@Controller()
export class AppController {

    constructor(private configService: ConfigService) {}

    @Public()
    @Get()
    get(): string {
        return this.configService.get<string>('JWT_SECRET');
    }
}
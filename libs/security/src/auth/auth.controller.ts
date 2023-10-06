import { Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Public } from './jwt-auth.guard';
import { JwtPayload } from './jwt-payload.interface';
import { LocalAuthGuard } from './local-auth.guard';
import { Payload } from './payload.decorator';
import {ConfigService} from "@nestjs/config";

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService,
              private configService: ConfigService) {}

  @Public()
  @UseGuards(LocalAuthGuard)
  @Post('login')
  async login(@Request() req) {
    console.log('route')
    return this.authService.login(req.user);
  }

  @Get('profile')
  async getProfile(@Payload() payload: JwtPayload) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { applicationSecret, ...profile } = await this.authService.getProfile(
      payload,
    );

    return profile;
  }
}

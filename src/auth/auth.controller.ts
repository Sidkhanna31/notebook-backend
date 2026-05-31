import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { LoginDto, RegisterDto } from 'src/dto/Auth.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // REGISTER
  @Post('/register')
  register(@Body() data: RegisterDto) {
    return this.authService.register(data);
  }

  // LOGIN
  @Post('/login')
  login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }

  // GET CURRENT USER
  @UseGuards(JwtAuthGuard)
  @Get('/me')
  getMe(@Request() req: { user: { userId: string } }) {
    return this.authService.getMe(req.user.userId);
  }
}

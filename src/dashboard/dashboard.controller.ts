import { Controller, Get, Request, UseGuards } from '@nestjs/common';

import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

interface AuthRequest {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  @Get('/stats')
  getDashboardStats(@Request() req: AuthRequest) {
    return this.dashboardService.getDashboardStats(
      req.user.userId,
      req.user.role,
    );
  }
}

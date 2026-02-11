import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { LeaderboardService } from './leaderboard.service';

@Controller('leaderboard')
@UseGuards(JwtAuthGuard) // Only logged-in users can see leaderboard
export class LeaderboardController {
  constructor(private readonly leaderboardService: LeaderboardService) {}

  // Get leaderboard for a specific contest
  @Get('contest/:contestId')
  getContestLeaderboard(@Param('contestId') contestId: number) {
    return this.leaderboardService.getLeaderboard(contestId);
  }

  // Optional: Get top N users overall
  @Get('top')
  getTopUsers(@Query('limit') limit?: number) {
    return this.leaderboardService.getTopUsers(limit ? Number(limit) : 10);
  }
}

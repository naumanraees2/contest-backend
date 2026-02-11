import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { PrizesService } from './prizes.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('prizes')
@UseGuards(JwtAuthGuard)
export class PrizesController {
  constructor(private readonly prizesService: PrizesService) {}

  // Create prize for a contest (admin only)
  @Post('contest/:contestId')
  createPrize(@Param('contestId') contestId: number, @Body() prizeData: any) {
    return this.prizesService.createPrize(contestId, prizeData);
  }

  // Assign prize to a user
  @Post(':prizeId/assign/:userId')
  assignPrize(
    @Param('prizeId') prizeId: number,
    @Param('userId') userId: number,
  ) {
    return this.prizesService.assignPrize(prizeId, userId);
  }

  // Get all prizes for a contest
  @Get('contest/:contestId')
  getPrizesByContest(@Param('contestId') contestId: number) {
    return this.prizesService.getPrizesByContest(contestId);
  }

  // Get all prizes won by a user
  @Get('user/me')
  getPrizesByUser(@Req() req) {
    return this.prizesService.getPrizesByUser(req.user.userId);
  }
}

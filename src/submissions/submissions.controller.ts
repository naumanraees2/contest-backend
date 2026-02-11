import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { SubmissionsService } from './submission.service';

@Controller('submissions')
@UseGuards(JwtAuthGuard)
export class SubmissionsController {
  constructor(private readonly submissionsService: SubmissionsService) {}

  // Submit answers for a contest
  @Post(':contestId')
  submitContest(
    @Param('contestId') contestId: number,
    @Body() answers: { questionId: number; selectedOptionIds: number[] }[],
    @Req() req,
  ) {
    // Pass answers to the service
    return this.submissionsService.submit(req.user.userId, contestId, answers);
  }

  // Get user's contest history
  @Get('history/me')
  getHistory(@Req() req) {
    return this.submissionsService.getUserHistory(req.user.userId);
  }

  // Get in-progress contests
  @Get('in-progress/me')
  getInProgress(@Req() req) {
    return this.submissionsService.getInProgress(req.user.userId);
  }
}

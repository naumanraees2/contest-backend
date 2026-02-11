import { Controller, Post, Body, Get, Param, UseGuards } from '@nestjs/common';
import { Roles, RolesGuard } from 'src/common/guards/role.guard';
import { QuestionsService } from './question.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { UserRole } from 'src/common/enums/user-roles.enum';

@Controller('questions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  // Admin creates question
  @Post(':contestId')
  @Roles(UserRole.ADMIN)
  createQuestion(@Param('contestId') contestId: number, @Body() body: any) {
    return this.questionsService.createQuestion(contestId, body);
  }

  // Admin adds option
  @Post('option/:questionId')
  @Roles(UserRole.ADMIN)
  addOption(@Param('questionId') questionId: number, @Body() body: any) {
    return this.questionsService.createQuestion(questionId, body);
  }

  // Get questions for a contest
  @Get('contest/:contestId')
  getQuestions(@Param('contestId') contestId: number) {
    return this.questionsService.getQuestionsByContest(contestId);
  }
}

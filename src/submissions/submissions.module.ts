import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contest } from 'src/contests/entities/contest.entity';
import { Question } from 'src/questions/entities/question.entity';
import { Submission } from './entities/submission.entity';
import { SubmissionsService } from './submission.service';
import { SubmissionsController } from './submissions.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Submission, Contest, Question, Option])],
  providers: [SubmissionsService],
  controllers: [SubmissionsController],
})
export class SubmissionsModule {}

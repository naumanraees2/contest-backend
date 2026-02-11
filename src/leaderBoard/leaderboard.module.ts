import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LeaderboardService } from './leaderboard.service';
import { UsersModule } from '../users/users.module';
import { Submission } from 'src/submissions/entities/submission.entity';
import { Contest } from 'src/contests/entities/contest.entity';
import { LeaderboardController } from './leaderboard.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Submission, Contest]),
    UsersModule, // Needed to fetch user details if required
  ],
  controllers: [LeaderboardController],
  providers: [LeaderboardService],
  exports: [LeaderboardService],
})
export class LeaderboardModule {}

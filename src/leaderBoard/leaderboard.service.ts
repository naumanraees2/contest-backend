import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SubmissionStatus } from 'src/common/enums/submission-status.enum';
import { Contest } from 'src/contests/entities/contest.entity';
import { Submission } from 'src/submissions/entities/submission.entity';
import { Repository } from 'typeorm';

@Injectable()
export class LeaderboardService {
  constructor(
    @InjectRepository(Submission)
    private submissionRepo: Repository<Submission>,
    @InjectRepository(Contest)
    private contestRepo: Repository<Contest>,
  ) {}

  // Get leaderboard for a specific contest
  async getLeaderboard(contestId: number) {
    const contest = await this.contestRepo.findOne({
      where: { id: contestId },
    });
    if (!contest) throw new NotFoundException('Contest not found');

    const leaderboard = await this.submissionRepo.find({
      where: { contest: { id: contestId }, status: SubmissionStatus.COMPLETED },
      relations: ['user'],
      order: { score: 'DESC' },
    });

    return leaderboard.map((s, index) => ({
      rank: index + 1,
      userId: s.user.id,
      email: s.user.email,
      score: s.score,
    }));
  }

  // Optional: Get top N users across all contests
  async getTopUsers(limit = 10) {
    const leaderboard = await this.submissionRepo.find({
      where: { status: SubmissionStatus.COMPLETED },
      relations: ['user', 'contest'],
      order: { score: 'DESC' },
      take: limit,
    });

    return leaderboard.map((s, index) => ({
      rank: index + 1,
      userId: s.user.id,
      email: s.user.email,
      contestId: s.contest.id,
      score: s.score,
    }));
  }
}

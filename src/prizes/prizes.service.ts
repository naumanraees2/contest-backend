import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Contest } from 'src/contests/entities/contest.entity';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { Prize } from './entities/prize.entity';

@Injectable()
export class PrizesService {
  constructor(
    @InjectRepository(Prize)
    private prizeRepo: Repository<Prize>,

    @InjectRepository(Contest)
    private contestRepo: Repository<Contest>,

    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  // Create a prize for a contest
  async createPrize(contestId: number, prizeData: Partial<Prize>) {
    const contest = await this.contestRepo.findOne({
      where: { id: contestId },
    });
    if (!contest) throw new NotFoundException('Contest not found');

    const prize = this.prizeRepo.create({
      ...prizeData,
      contest,
    });

    return this.prizeRepo.save(prize);
  }

  // Assign prize to a user after contest ends
  async assignPrize(prizeId: number, userId: number) {
    const prize = await this.prizeRepo.findOne({ where: { id: prizeId } });
    if (!prize) throw new NotFoundException('Prize not found');

    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new NotFoundException('User not found');

    prize.user = user;
    return this.prizeRepo.save(prize);
  }

  // Get all prizes for a contest
  async getPrizesByContest(contestId: number) {
    return this.prizeRepo.find({
      where: { contest: { id: contestId } },
      relations: ['user', 'contest'],
    });
  }

  // Get prizes won by a user
  async getPrizesByUser(userId: number) {
    return this.prizeRepo.find({
      where: { user: { id: userId } },
      relations: ['contest', 'user'],
    });
  }
}

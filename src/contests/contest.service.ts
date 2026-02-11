import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contest } from './entities/contest.entity';

@Injectable()
export class ContestsService {
  constructor(
    @InjectRepository(Contest)
    private contestRepo: Repository<Contest>,
  ) {}

  create(dto) {
    return this.contestRepo.save(this.contestRepo.create(dto));
  }

  findAll() {
    return this.contestRepo.find();
  }

  async findOne(id: number) {
    const contest = await this.contestRepo.findOne({
      where: { id },
    });
    if (!contest) throw new NotFoundException();
    return contest;
  }
}

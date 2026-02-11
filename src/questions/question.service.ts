import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Question } from './entities/question.entity';
import { OptionEntity } from './entities/option.entity';

@Injectable()
export class QuestionsService {
  constructor(
    @InjectRepository(Question)
    private questionRepo: Repository<Question>,
    @InjectRepository(Option)
    private optionRepo: Repository<OptionEntity>,
  ) {}

  async createQuestion(dto, body: any) {
    const question = await this.questionRepo.save(
      this.questionRepo.create(dto),
    );

    if (dto.options) {
      for (const option of dto.options) {
        await this.optionRepo.save(
          this.optionRepo.create({
            ...option,
            question,
          }),
        );
      }
    }

    return question;
  }
  async getQuestionsByContest(contestId) {
    try {
      return this.questionRepo.findOneBy({ id: contestId });
    } catch (error) {
      return null;
    }
  }
}

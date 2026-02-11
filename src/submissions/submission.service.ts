import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubmissionStatus } from '../common/enums/submission-status.enum';
import { Submission } from './entities/submission.entity';
import { Contest } from 'src/contests/entities/contest.entity';
import { Question } from 'src/questions/entities/question.entity';
import { OptionEntity } from 'src/questions/entities/option.entity';

@Injectable()
export class SubmissionsService {
  constructor(
    @InjectRepository(Submission)
    private submissionRepo: Repository<Submission>,
    @InjectRepository(Contest)
    private contestRepo: Repository<Contest>,
    @InjectRepository(Question)
    private questionRepo: Repository<Question>,
    @InjectRepository(Option)
    private optionRepo: Repository<OptionEntity>,
  ) {}

  // Submit answers for a contest
  async submit(
    userId: number,
    contestId: number,
    answers: { questionId: number; selectedOptionIds: number[] }[],
  ) {
    // Fetch the contest
    const contest = await this.contestRepo.findOne({
      where: { id: contestId },
    });
    if (!contest) throw new NotFoundException('Contest not found');

    // Fetch existing submission or create new
    let submission = await this.submissionRepo.findOne({
      where: { user: { id: userId }, contest: { id: contestId } },
    });

    if (!submission) {
      submission = this.submissionRepo.create({
        contest: contest,
        user: { id: userId },
        status: SubmissionStatus.IN_PROGRESS,
        score: 0,
      });
      submission = await this.submissionRepo.save(submission);
    }

    if (submission.status === SubmissionStatus.COMPLETED) {
      throw new BadRequestException('Already submitted');
    }

    // Calculate score
    let score = 0;

    for (const answer of answers) {
      const question = await this.questionRepo.findOne({
        where: { id: answer.questionId },
      });

      if (!question) continue;

      const options = await this.optionRepo.find({
        where: { question: { id: question.id } },
      });

      const correctIds = options.filter((o) => o.isCorrect).map((o) => o.id);

      // Check if selected answers match correct answers exactly
      if (
        correctIds.length === answer.selectedOptionIds.length &&
        correctIds.every((id) => answer.selectedOptionIds.includes(id))
      ) {
        score++;
      }
    }

    submission.score = score;
    submission.status = SubmissionStatus.COMPLETED;
    submission.submittedAt = new Date();

    return this.submissionRepo.save(submission);
  }

  // Get history of completed contests for a user
  async getUserHistory(userId: number) {
    return this.submissionRepo.find({
      where: { user: { id: userId }, status: SubmissionStatus.COMPLETED },
      relations: ['contest'],
      order: { submittedAt: 'DESC' },
    });
  }

  // Get in-progress contests for a user
  async getInProgress(userId: number) {
    return this.submissionRepo.find({
      where: { user: { id: userId }, status: SubmissionStatus.IN_PROGRESS },
      relations: ['contest'],
      order: { createdAt: 'DESC' },
    });
  }
}

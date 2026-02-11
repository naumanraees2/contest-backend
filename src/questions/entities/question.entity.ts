import { QuestionType } from 'src/common/enums/question-type.enum';
import { Contest } from 'src/contests/entities/contest.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  questionText: string;

  @Column({
    type: 'enum',
    enum: QuestionType,
  })
  type: QuestionType;

  @ManyToOne(() => Contest, { onDelete: 'CASCADE' })
  contest: Contest;
}

import { SubmissionStatus } from 'src/common/enums/submission-status.enum';
import { Contest } from 'src/contests/entities/contest.entity';
import { User } from 'src/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';

@Entity()
export class Submission {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  user: User;

  @ManyToOne(() => Contest)
  contest: Contest;

  @Column({ default: 0 })
  score: number;

  @Column({
    type: 'enum',
    enum: SubmissionStatus,
  })
  status: SubmissionStatus;

  @Column({ default: new Date() })
  createdAt: Date;

  @Column({ default: new Date() })
  updatedAt: Date;

  @Column({ nullable: true })
  submittedAt: Date;
}

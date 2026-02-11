import { Contest } from 'src/contests/entities/contest.entity';
import { User } from 'src/users/entities/user.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

@Entity()
export class Prize {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: 0 })
  amount: number;

  @ManyToOne(() => Contest, (contest) => contest.prizes)
  contest: Contest;

  @ManyToOne(() => User, (user) => user.prizes, { nullable: true })
  user: User | null;
}

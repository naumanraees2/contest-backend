import { ContestAccess } from 'src/common/enums/contest-access.enum';
import { Prize } from 'src/prizes/entities/prize.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

@Entity()
export class Contest {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('text')
  description: string;

  @Column({
    type: 'enum',
    enum: ContestAccess,
  })
  accessLevel: ContestAccess;

  @Column()
  startTime: Date;

  @Column()
  endTime: Date;

  @OneToMany(() => Prize, (prize) => prize.contest)
  prizes: Prize[];

  @Column()
  prizeDescription: string;
}

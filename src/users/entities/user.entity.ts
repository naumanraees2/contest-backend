import { UserRole } from 'src/common/enums/user-roles.enum';
import { Prize } from 'src/prizes/entities/prize.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
  role: UserRole;

  @OneToMany(() => Prize, (prize) => prize.user)
  prizes: Prize[];

  @Column({ default: new Date() })
  createdAt: Date;
}

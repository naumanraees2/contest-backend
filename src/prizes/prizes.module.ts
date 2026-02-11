import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PrizesService } from './prizes.service';
import { PrizesController } from './prizes.controller';
import { Contest } from 'src/contests/entities/contest.entity';
import { User } from 'src/users/entities/user.entity';
import { Prize } from './entities/prize.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Prize, Contest, User])],
  providers: [PrizesService],
  controllers: [PrizesController],
  exports: [PrizesService],
})
export class PrizesModule {}

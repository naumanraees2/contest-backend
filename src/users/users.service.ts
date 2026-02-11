import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private repo: Repository<User>,
  ) {}

  async findAll() {
    return this.repo.find();
  }
  async create(user: Partial<User>) {
    return await this.repo.save(this.repo.create(user));
  }

  async findOne(id: number) {
    return await this.repo.findOneBy({ id });
  }

  async findByEmail(email: string) {
    return await this.repo.findOne({ where: { email } });
  }

  findById(id: number) {
    return this.repo.findOne({ where: { id } });
  }

  async update(id: number, user: UpdateUserDto) {
    return this.repo.update({ id }, user);
  }

  async remove(id: number) {
    return this.remove(id);
  }
}

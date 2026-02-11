import { Optional } from '@nestjs/common';
import { IsDate, IsEmail, IsEnum, IsNumber, IsString } from 'class-validator';
import { UserRole } from 'src/common/enums/user-roles.enum';

export class CreateUserDto {
  @IsString()
  username: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  password: string;

  @IsEnum(UserRole)
  role: UserRole;

  @IsDate()
  createdAt: Date;
}

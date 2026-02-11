import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserRole } from 'src/common/enums/user-roles.enum';
import { RolesGuard } from 'src/common/guards/role.guard';
import { ContestsService } from './contest.service';

@Controller('contests')
export class ContestsController {
  constructor(private contestRepo: ContestsService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(UserRole.ADMIN)
  create(@Body() dto) {
    return this.contestRepo.create(dto);
  }

  @Get()
  findAll() {
    return this.contestRepo.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.contestRepo.findOne(+id);
  }
}
function Roles(
  ADMIN: UserRole,
): (
  target: ContestsController,
  propertyKey: 'create',
  descriptor: TypedPropertyDescriptor<(dto: any) => any>,
) => void | TypedPropertyDescriptor<(dto: any) => any> {
  throw new Error('Function not implemented.');
}

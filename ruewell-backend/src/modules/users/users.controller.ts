// ===== src/modules/users/users.controller.ts =====
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('users')
export class UsersController {
  constructor(private readonly svc: UsersService) {}
  @Get(':id') get(@Param('id') id: string) { return this.svc.findById(id); }
}

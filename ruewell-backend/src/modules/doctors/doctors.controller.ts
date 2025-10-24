// ===== src/modules/doctors/doctors.controller.ts =====
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DoctorsService } from './doctors.service';

@UseGuards(JwtAuthGuard)
@Controller('doctors')
export class DoctorsController {
  constructor(private readonly svc: DoctorsService) {}
  @Get(':id') get(@Param('id') id: string) { return this.svc.findById(id); }
}

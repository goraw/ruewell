// ===== src/modules/patients/patients.controller.ts =====
import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PatientsService } from './patients.service';

@UseGuards(JwtAuthGuard)
@Controller('patients')
export class PatientsController {
  constructor(private readonly svc: PatientsService) {}
  @Get(':id') get(@Param('id') id: string) { return this.svc.findById(id); }
}

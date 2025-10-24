// ===== src/modules/consultations/consultations.controller.ts =====
import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ConsultationsService } from './consultations.service';

@UseGuards(JwtAuthGuard)
@Controller('consultations')
export class ConsultationsController {
  constructor(private readonly svc: ConsultationsService) {}

  @Post(':appointment_id/start')
  start(@Param('appointment_id') id: string) { return this.svc.start(id); }

  @Patch(':appointment_id/end')
  end(@Param('appointment_id') id: string, @Body('summary') summary?: string) { return this.svc.end(id, summary); }

  @Get('by-appointment/:id')
  get(@Param('id') id: string) { return this.svc.getByAppointment(id); }
}

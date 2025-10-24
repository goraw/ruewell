// ===== src/modules/appointments/appointments.controller.ts =====
import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@UseGuards(JwtAuthGuard)
@Controller('appointments')
export class AppointmentsController {
  constructor(private readonly svc: AppointmentsService) {}

  @Post() create(@Body() dto: CreateAppointmentDto) { return this.svc.create(dto); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.get(id); }
  @Patch(':id/status') status(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.svc.setStatus(id, dto.status);
  }
}

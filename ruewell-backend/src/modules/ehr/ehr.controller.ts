// ===== src/modules/ehr/ehr.controller.ts =====
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { EHRService } from './ehr.service';

@UseGuards(JwtAuthGuard)
@Controller('ehr')
export class EHRController {
  constructor(private readonly svc: EHRService) {}

  @Post()
  create(@Body() body: any) { return this.svc.create(body); }

  @Get('patient/:patient_id')
  list(@Param('patient_id') id: string) { return this.svc.listByPatient(id); }
}

// ===== src/modules/prescriptions/prescriptions.controller.ts =====
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PrescriptionsService } from './prescriptions.service';

@UseGuards(JwtAuthGuard)
@Controller('prescriptions')
export class PrescriptionsController {
  constructor(private readonly svc: PrescriptionsService) {}

  @Post()
  create(@Body() body: any) { return this.svc.create(body); }

  @Get(':id')
  get(@Param('id') id: string) { return this.svc.get(id); }
}

// ===== src/modules/payments/payments.controller.ts =====
import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@UseGuards(JwtAuthGuard)
@Controller('payments')
export class PaymentsController {
  constructor(private readonly svc: PaymentsService) {}
  @Post() create(@Body() body: any) { return this.svc.create(body); }
  @Get(':id') get(@Param('id') id: string) { return this.svc.get(id); }
}

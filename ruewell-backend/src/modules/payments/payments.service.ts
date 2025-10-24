// ===== src/modules/payments/payments.service.ts =====
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './entities/payment.entity';
import { Appointment } from '../appointments/entities/appointment.entity';
import { PaymentProvider, PaymentStatus } from '../../common/enums';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment) private repo: Repository<Payment>,
    @InjectRepository(Appointment) private appts: Repository<Appointment>,
  ) {}

  async create(input: {
    appointment_id: string; amount_cents: number; provider: PaymentProvider;
    idempotency_key?: string; raw_response?: any; status?: PaymentStatus; currency?: string;
  }) {
    const appt = await this.appts.findOneBy({ id: input.appointment_id });
    if (!appt) throw new NotFoundException('Appointment not found');
    const pay = this.repo.create({
      appointment: appt,
      provider: input.provider,
      amount_cents: input.amount_cents,
      idempotency_key: input.idempotency_key,
      raw_response: input.raw_response,
      status: input.status ?? PaymentStatus.INITIATED,
      currency: input.currency ?? 'ETB',
    });
    return this.repo.save(pay);
  }

  get(id: string) { return this.repo.findOne({ where: { id }, relations: ['appointment'] }); }
}

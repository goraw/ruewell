// ===== src/modules/payments/entities/payment.entity.ts =====
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { PaymentProvider, PaymentStatus } from '../../../common/enums';

@Entity('payments')
export class Payment extends BaseEntity {
  @ManyToOne(() => Appointment) @JoinColumn({ name: 'appointment_id' }) appointment: Appointment;

  @Column({ type: 'enum', enum: PaymentProvider }) provider: PaymentProvider;
  @Index() @Column({ nullable: true }) provider_txn_id?: string;

  @Column({ type: 'int' }) amount_cents: number;
  @Column({ type: 'char', length: 3, default: 'ETB' }) currency: string;

  @Index() @Column({ type: 'enum', enum: PaymentStatus }) status: PaymentStatus;

  @Index({ unique: true, where: '"idempotency_key" IS NOT NULL' })
  @Column({ nullable: true }) idempotency_key?: string;

  @Column({ type: 'jsonb', nullable: true }) raw_response?: any;
}

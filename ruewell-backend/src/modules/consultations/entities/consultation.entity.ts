// ===== src/modules/consultations/entities/consultation.entity.ts =====
import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { Appointment } from '../../appointments/entities/appointment.entity';
import { ConsultationMode } from '../../../common/enums';

@Entity('consultations')
export class Consultation extends BaseEntity {
  @OneToOne(() => Appointment, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'appointment_id' }) appointment: Appointment;
  @Column({ type: 'timestamptz', nullable: true }) started_at?: Date;
  @Column({ type: 'timestamptz', nullable: true }) ended_at?: Date;
  @Column({ type: 'enum', enum: ConsultationMode, default: ConsultationMode.VIDEO }) mode: ConsultationMode;
  @Column({ type: 'text', nullable: true }) session_summary?: string;
  @Column({ nullable: true }) recording_url?: string;
}

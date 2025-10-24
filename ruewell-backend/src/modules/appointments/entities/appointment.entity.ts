// ===== src/modules/appointments/entities/appointment.entity.ts =====
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { PatientProfile } from '../../patients/entities/patient-profile.entity';
import { DoctorProfile } from '../../doctors/entities/doctor-profile.entity';
import { AppointmentStatus, AppointmentType, PayRequirement } from '../../../common/enums';

@Entity('appointments')
export class Appointment extends BaseEntity {
  @ManyToOne(() => PatientProfile) @JoinColumn({ name: 'patient_id' }) patient: PatientProfile;
  @ManyToOne(() => DoctorProfile) @JoinColumn({ name: 'doctor_id' }) doctor: DoctorProfile;

  @Column({ type: 'enum', enum: AppointmentType }) type: AppointmentType;
  @Index() @Column({ type: 'enum', enum: AppointmentStatus, default: AppointmentStatus.PENDING }) status: AppointmentStatus;

  @Index() @Column({ type: 'timestamptz' }) scheduled_start_at: Date;
  @Column({ type: 'timestamptz' }) scheduled_end_at: Date;

  @Column({ type: 'int', default: 0 }) price_cents: number;
  @Column({ type: 'char', length: 3, default: 'ETB' }) currency: string;

  @Column({ type: 'enum', enum: PayRequirement, default: PayRequirement.PENDING }) payment_status: PayRequirement;

  @Column({ type: 'text', nullable: true }) notes?: string;
}

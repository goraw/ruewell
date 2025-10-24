// ===== src/modules/prescriptions/entities/prescription.entity.ts =====
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { Consultation } from '../../consultations/entities/consultation.entity';
import { DoctorProfile } from '../../doctors/entities/doctor-profile.entity';
import { PatientProfile } from '../../patients/entities/patient-profile.entity';
import { PrescriptionItem } from './prescription-item.entity';

@Entity('prescriptions')
export class Prescription extends BaseEntity {
  @ManyToOne(() => Consultation, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'consultation_id' }) consultation?: Consultation;

  @ManyToOne(() => DoctorProfile) @JoinColumn({ name: 'doctor_id' }) doctor: DoctorProfile;
  @ManyToOne(() => PatientProfile) @JoinColumn({ name: 'patient_id' }) patient: PatientProfile;

  @Column({ nullable: true }) pdf_url?: string;
  @Column({ nullable: true }) signature_hash?: string;
  @Column({ nullable: true }) qr_code?: string;
  @Column({ type: 'text', nullable: true }) notes?: string;

  @OneToMany(() => PrescriptionItem, (it) => it.prescription, { cascade: true, eager: true })
  items: PrescriptionItem[];
}

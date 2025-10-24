// ===== src/modules/ehr/entities/ehr-document.entity.ts =====
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { PatientProfile } from '../../patients/entities/patient-profile.entity';
import { EHRType } from '../../../common/enums';

@Entity('ehr_documents')
export class EHRDocument extends BaseEntity {
  @Index() @ManyToOne(() => PatientProfile) @JoinColumn({ name: 'patient_id' }) patient: PatientProfile;
  @Column({ type: 'enum', enum: EHRType }) type: EHRType;
  @Column() title: string;
  @Column({ nullable: true }) file_url?: string;
  @Column({ type: 'jsonb', nullable: true }) data?: any;
}

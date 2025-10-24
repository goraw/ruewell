// ===== src/modules/patients/entities/patient-profile.entity.ts =====
import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('patient_profiles')
export class PatientProfile extends BaseEntity {
  @OneToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user: User;
  @Column() full_name: string;
  @Column({ type: 'date', nullable: true }) dob?: Date | null;
  @Column({ nullable: true }) sex?: string;
  @Column({ nullable: true }) blood_type?: string;
  @Column({ type: 'jsonb', nullable: true }) allergies?: any;
  @Column({ type: 'jsonb', nullable: true }) emergency_contact?: any;
}

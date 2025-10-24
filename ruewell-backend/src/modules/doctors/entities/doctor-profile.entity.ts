// ===== src/modules/doctors/entities/doctor-profile.entity.ts =====
import { Column, Entity, Index, JoinColumn, ManyToMany, OneToOne, JoinTable } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { User } from '../../users/entities/user.entity';
import { Specialty } from './specialty.entity';

@Entity('doctor_profiles')
export class DoctorProfile extends BaseEntity {
  @OneToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user: User;
  @Column() full_name: string;
  @Index({ unique: true }) @Column() license_no: string;
  @Column({ nullable: true }) license_country?: string;
  @Column({ type: 'int', nullable: true }) years_experience?: number;
  @Column({ type: 'text', array: true, nullable: true }) languages?: string[];
  @Column({ type: 'text', nullable: true }) bio?: string;
  @Column({ type: 'int', default: 0 }) consult_fee_cents: number;
  @Column({ nullable: true }) video_provider_id?: string;
  @Index() @Column({ default: false }) is_approved: boolean;

  @ManyToMany(() => Specialty, { cascade: true })
  @JoinTable({ name: 'doctor_specialties', joinColumn: { name: 'doctor_id' }, inverseJoinColumn: { name: 'specialty_id' } })
  specialties: Specialty[];
}

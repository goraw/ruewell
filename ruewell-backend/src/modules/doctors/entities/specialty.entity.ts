// ===== src/modules/doctors/entities/specialty.entity.ts =====
import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';

@Entity('specialties')
export class Specialty extends BaseEntity {
  @Column({ unique: true }) name: string;
  @Column({ nullable: true }) description?: string;
}

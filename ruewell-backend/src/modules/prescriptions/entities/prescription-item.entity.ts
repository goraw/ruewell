// ===== src/modules/prescriptions/entities/prescription-item.entity.ts =====
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { Prescription } from './prescription.entity';

@Entity('prescription_items')
export class PrescriptionItem extends BaseEntity {
  @ManyToOne(() => Prescription, (rx) => rx.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'prescription_id' }) prescription: Prescription;

  @Column() drug_name: string;
  @Column() dosage: string;
  @Column() route: string;
  @Column() frequency: string;
  @Column({ type: 'int' }) duration_days: number;
  @Column({ type: 'text', nullable: true }) instructions?: string;
}

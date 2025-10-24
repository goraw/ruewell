// ===== src/modules/audit/entities/audit-log.entity.ts =====
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('audit_logs')
export class AuditLog extends BaseEntity {
  @Index() @Column({ type: 'uuid', nullable: true }) user_id?: string;
  @ManyToOne(() => User) @JoinColumn({ name: 'actor_id' }) actor: User;
  @Column() action: string;
  @Index() @Column({ nullable: true }) entity?: string;
  @Index() @Column({ type: 'uuid', nullable: true }) entity_id?: string;
  @Column({ type: 'jsonb', nullable: true }) meta?: any;
}

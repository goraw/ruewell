// ===== src/modules/notifications/entities/notification.entity.ts =====
import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { User } from '../../users/entities/user.entity';

@Entity('notifications')
export class Notification extends BaseEntity {
  @Index() @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user: User;
  @Column() type: string;
  @Column({ type: 'jsonb', nullable: true }) payload?: any;
  @Column({ default: false }) is_read: boolean;
}

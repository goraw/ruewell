// ===== src/modules/users/entities/user.entity.ts =====
import { Column, Entity, Index } from 'typeorm';
import { BaseEntity } from '../../../common/base.entity';
import { UserRole } from '../../../common/enums';

@Entity('users')
export class User extends BaseEntity {
  @Index({ unique: true }) @Column({ type: 'citext', nullable: true }) email: string | null;
  @Index({ unique: true }) @Column({ type: 'citext', nullable: true }) phone: string | null;
  @Column() password_hash: string;
  @Index() @Column({ type: 'enum', enum: UserRole, default: UserRole.PATIENT }) role: UserRole;
  @Column({ nullable: true }) preferred_language?: string;
  @Column({ default: false }) is_verified: boolean;
  @Column({ type: 'timestamptz', nullable: true }) last_login_at?: Date;
}

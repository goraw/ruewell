// ===== src/modules/notifications/notifications.service.ts =====
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectRepository(Notification) private repo: Repository<Notification>,
    @InjectRepository(User) private users: Repository<User>,
  ) {}

  async send(user_id: string, type: string, payload?: any) {
    const user = await this.users.findOneBy({ id: user_id });
    if (!user) throw new NotFoundException('User not found');
    const notif = this.repo.create({ user, type, payload, is_read: false });
    return this.repo.save(notif);
  }

  list(user_id: string) {
    return this.repo.find({ where: { user: { id: user_id } }, order: { created_at: 'DESC' } });
  }

  async markRead(id: string) {
    await this.repo.update(id, { is_read: true });
    return this.repo.findOneBy({ id });
  }
}

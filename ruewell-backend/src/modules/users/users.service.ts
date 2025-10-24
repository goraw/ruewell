// ===== src/modules/users/users.service.ts =====
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}
  findById(id: string) { return this.repo.findOne({ where: { id } }); }
  findByEmailOrPhone(email?: string, phone?: string) {
    return this.repo.findOne({ where: [{ email: email ?? null }, { phone: phone ?? null }] });
  }
}

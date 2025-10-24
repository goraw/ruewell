// ===== src/modules/audit/audit.service.ts =====
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './entities/audit-log.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class AuditService {
  constructor(
    @InjectRepository(AuditLog) private repo: Repository<AuditLog>,
  ) {}

  record(input: { actor?: User; user_id?: string; action: string; entity?: string; entity_id?: string; meta?: any }) {
    const log = this.repo.create({
      actor: input.actor ?? null,
      user_id: input.user_id,
      action: input.action,
      entity: input.entity,
      entity_id: input.entity_id,
      meta: input.meta,
    });
    return this.repo.save(log);
  }
}

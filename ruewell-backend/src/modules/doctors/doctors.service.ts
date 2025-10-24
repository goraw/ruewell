// ===== src/modules/doctors/doctors.service.ts =====
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DoctorProfile } from './entities/doctor-profile.entity';

@Injectable()
export class DoctorsService {
  constructor(@InjectRepository(DoctorProfile) private repo: Repository<DoctorProfile>) {}
  findById(id: string) { return this.repo.findOne({ where: { id }, relations: ['user', 'specialties'] }); }
}

// ===== src/modules/patients/patients.service.ts =====
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PatientProfile } from './entities/patient-profile.entity';

@Injectable()
export class PatientsService {
  constructor(@InjectRepository(PatientProfile) private repo: Repository<PatientProfile>) {}
  findById(id: string) { return this.repo.findOne({ where: { id }, relations: ['user'] }); }
}

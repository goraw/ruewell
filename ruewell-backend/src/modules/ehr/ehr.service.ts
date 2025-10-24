// ===== src/modules/ehr/ehr.service.ts =====
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EHRDocument } from './entities/ehr-document.entity';
import { PatientProfile } from '../patients/entities/patient-profile.entity';
import { EHRType } from '../../common/enums';

@Injectable()
export class EHRService {
  constructor(
    @InjectRepository(EHRDocument) private repo: Repository<EHRDocument>,
    @InjectRepository(PatientProfile) private patients: Repository<PatientProfile>,
  ) {}

  async create(input: { patient_id: string; type: EHRType; title: string; file_url?: string; data?: any }) {
    const patient = await this.patients.findOneBy({ id: input.patient_id });
    if (!patient) throw new NotFoundException('Patient not found');
    const doc = this.repo.create({ patient, type: input.type, title: input.title, file_url: input.file_url, data: input.data });
    return this.repo.save(doc);
  }

  listByPatient(patient_id: string) {
    return this.repo.find({ where: { patient: { id: patient_id } }, order: { created_at: 'DESC' } });
  }
}

// ===== src/modules/prescriptions/prescriptions.service.ts =====
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Prescription } from './entities/prescription.entity';
import { Consultation } from '../consultations/entities/consultation.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { PatientProfile } from '../patients/entities/patient-profile.entity';

@Injectable()
export class PrescriptionsService {
  constructor(
    @InjectRepository(Prescription) private repo: Repository<Prescription>,
    @InjectRepository(Consultation) private consultations: Repository<Consultation>,
    @InjectRepository(DoctorProfile) private doctors: Repository<DoctorProfile>,
    @InjectRepository(PatientProfile) private patients: Repository<PatientProfile>,
  ) {}

  async create(input: {
    consultation_id?: string; doctor_id: string; patient_id: string;
    items: { drug_name: string; dosage: string; route: string; frequency: string; duration_days: number; instructions?: string }[];
    notes?: string;
  }) {
    const doctor = await this.doctors.findOneBy({ id: input.doctor_id });
    const patient = await this.patients.findOneBy({ id: input.patient_id });
    if (!doctor || !patient) throw new NotFoundException('Doctor or Patient not found');

    const consult = input.consultation_id ? await this.consultations.findOneBy({ id: input.consultation_id }) : null;
    const rx = this.repo.create({
      consultation: consult ?? null, doctor, patient, notes: input.notes,
      items: input.items?.map(i => ({ ...i })) ?? [],
    });
    return this.repo.save(rx);
  }

  get(id: string) { return this.repo.findOne({ where: { id }, relations: ['doctor', 'patient', 'consultation'] }); }
}

// ===== src/modules/appointments/appointments.service.ts =====
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { PatientProfile } from '../patients/entities/patient-profile.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { AppointmentStatus } from '../../common/enums';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private repo: Repository<Appointment>,
    @InjectRepository(PatientProfile) private patients: Repository<PatientProfile>,
    @InjectRepository(DoctorProfile) private doctors: Repository<DoctorProfile>,
  ) {}

  async create(dto: CreateAppointmentDto) {
    const patient = await this.patients.findOneBy({ id: dto.patient_id });
    const doctor = await this.doctors.findOneBy({ id: dto.doctor_id });
    if (!patient || !doctor) throw new NotFoundException('Patient or Doctor not found');

    const appt = this.repo.create({
      patient, doctor,
      type: dto.type,
      scheduled_start_at: new Date(dto.scheduled_start_at),
      scheduled_end_at: new Date(dto.scheduled_end_at),
      price_cents: dto.price_cents ?? 0,
    });
    return this.repo.save(appt);
  }

  get(id: string) { return this.repo.findOne({ where: { id }, relations: ['patient', 'doctor'] }); }

  async setStatus(id: string, status: AppointmentStatus) {
    await this.repo.update(id, { status });
    return this.get(id);
  }
}

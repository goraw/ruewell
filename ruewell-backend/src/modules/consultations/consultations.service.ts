// ===== src/modules/consultations/consultations.service.ts =====
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Consultation } from './entities/consultation.entity';
import { Appointment } from '../appointments/entities/appointment.entity';

@Injectable()
export class ConsultationsService {
  constructor(
    @InjectRepository(Consultation) private repo: Repository<Consultation>,
    @InjectRepository(Appointment) private appts: Repository<Appointment>,
  ) {}

  async start(appointment_id: string) {
    const appt = await this.appts.findOne({ where: { id: appointment_id } });
    if (!appt) throw new NotFoundException('Appointment not found');
    let consult = await this.repo.findOne({ where: { appointment: { id: appointment_id } } });
    if (!consult) {
      consult = this.repo.create({ appointment: appt, started_at: new Date() });
    } else {
      consult.started_at = new Date();
    }
    return this.repo.save(consult);
  }

  async end(appointment_id: string, summary?: string) {
    const consult = await this.repo.findOne({ where: { appointment: { id: appointment_id } } });
    if (!consult) throw new NotFoundException('Consultation not found');
    consult.ended_at = new Date();
    consult.session_summary = summary ?? consult.session_summary;
    return this.repo.save(consult);
  }

  getByAppointment(id: string) {
    return this.repo.findOne({ where: { appointment: { id } }, relations: ['appointment'] });
  }
}

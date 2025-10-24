// ===== src/config/database.config.ts =====
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import { User } from '../modules/users/entities/user.entity';
import { PatientProfile } from '../modules/patients/entities/patient-profile.entity';
import { DoctorProfile } from '../modules/doctors/entities/doctor-profile.entity';
import { Specialty } from '../modules/doctors/entities/specialty.entity';
import { Appointment } from '../modules/appointments/entities/appointment.entity';
import { Consultation } from '../modules/consultations/entities/consultation.entity';
import { Prescription } from '../modules/prescriptions/entities/prescription.entity';
import { PrescriptionItem } from '../modules/prescriptions/entities/prescription-item.entity';
import { Payment } from '../modules/payments/entities/payment.entity';
import { EHRDocument } from '../modules/ehr/entities/ehr-document.entity';
import { Notification } from '../modules/notifications/entities/notification.entity';
import { AuditLog } from '../modules/audit/entities/audit-log.entity';

export const typeOrmConfig = (): TypeOrmModuleOptions & DataSourceOptions => ({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [
    User, PatientProfile, DoctorProfile, Specialty,
    Appointment, Consultation, Prescription, PrescriptionItem,
    Payment, EHRDocument, Notification, AuditLog,
  ],
  synchronize: false, // keep false in prod; use SQL migrations
  logging: process.env.NODE_ENV !== 'production',
});

// ===== src/modules/auth/auth.service.ts =====
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { PatientProfile } from '../patients/entities/patient-profile.entity';
import { DoctorProfile } from '../doctors/entities/doctor-profile.entity';
import { comparePassword, hashPassword } from '../../common/utils/password.util';
import { UserRole } from '../../common/enums';

@Injectable()
export class AuthService {
  constructor(
    private jwt: JwtService,
    @InjectRepository(User) private users: Repository<User>,
    @InjectRepository(PatientProfile) private patients: Repository<PatientProfile>,
    @InjectRepository(DoctorProfile) private doctors: Repository<DoctorProfile>,
  ) {}

  async login(identifier: { email?: string; phone?: string }, password: string) {
    const user = await this.users.findOne({
      where: [{ email: identifier.email ?? null }, { phone: identifier.phone ?? null }],
    });
    if (!user || !(await comparePassword(password, user.password_hash))) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { access_token: token, user };
  }

  async registerPatient(input: {
    email?: string; phone?: string; password: string; full_name: string; dob?: string; sex?: string;
  }) {
    const u = this.users.create({
      email: input.email ?? null,
      phone: input.phone ?? null,
      role: UserRole.PATIENT,
      password_hash: await hashPassword(input.password),
      is_verified: false,
    });
    const user = await this.users.save(u);
    const profile = this.patients.create({
      user,
      full_name: input.full_name,
      dob: input.dob ? new Date(input.dob) : null,
      sex: input.sex,
    });
    await this.patients.save(profile);
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { access_token: token, user };
  }

  async registerDoctor(input: {
    email?: string; phone?: string; password: string; full_name: string; license_no: string;
    license_country?: string; years_experience?: number;
  }) {
    const u = this.users.create({
      email: input.email ?? null,
      phone: input.phone ?? null,
      role: UserRole.DOCTOR,
      password_hash: await hashPassword(input.password),
      is_verified: false,
    });
    const user = await this.users.save(u);
    const doc = this.doctors.create({
      user, full_name: input.full_name, license_no: input.license_no,
      license_country: input.license_country, years_experience: input.years_experience ?? 0,
      is_approved: false,
    });
    await this.doctors.save(doc);
    const token = await this.jwt.signAsync({ sub: user.id, role: user.role });
    return { access_token: token, user };
  }
}

// ===== src/modules/appointments/dto/create-appointment.dto.ts =====
import { IsEnum, IsISO8601, IsInt, IsOptional, IsUUID } from 'class-validator';
import { AppointmentType } from '../../../common/enums';

export class CreateAppointmentDto {
  @IsUUID() patient_id: string;
  @IsUUID() doctor_id: string;
  @IsEnum(AppointmentType) type: AppointmentType;
  @IsISO8601() scheduled_start_at: string;
  @IsISO8601() scheduled_end_at: string;
  @IsInt() @IsOptional() price_cents?: number;
}

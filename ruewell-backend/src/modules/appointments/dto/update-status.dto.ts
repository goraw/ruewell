// ===== src/modules/appointments/dto/update-status.dto.ts =====
import { IsEnum } from 'class-validator';
import { AppointmentStatus } from '../../../common/enums';
export class UpdateStatusDto { @IsEnum(AppointmentStatus) status: AppointmentStatus; }

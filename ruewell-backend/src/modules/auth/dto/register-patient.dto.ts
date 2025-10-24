// ===== src/modules/auth/dto/register-patient.dto.ts =====
import { IsDateString, IsOptional, IsString } from 'class-validator';
export class RegisterPatientDto {
  @IsString() password: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsString() full_name: string;
  @IsOptional() @IsDateString() dob?: string;
  @IsOptional() @IsString() sex?: string;
}

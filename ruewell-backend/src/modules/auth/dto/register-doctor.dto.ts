// ===== src/modules/auth/dto/register-doctor.dto.ts =====
import { IsString, IsOptional, IsInt, Min } from 'class-validator';
export class RegisterDoctorDto {
  @IsString() password: string;
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsString() full_name: string;
  @IsString() license_no: string;
  @IsOptional() @IsString() license_country?: string;
  @IsOptional() @IsInt() @Min(0) years_experience?: number;
}

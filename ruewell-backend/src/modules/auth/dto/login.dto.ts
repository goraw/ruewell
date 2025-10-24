// ===== src/modules/auth/dto/login.dto.ts =====
import { IsString, IsOptional } from 'class-validator';
export class LoginDto {
  @IsOptional() @IsString() email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsString() password: string;
}

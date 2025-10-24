import { IsNotEmpty, IsString } from 'class-validator';

export class PresignDto {
  @IsString() @IsNotEmpty()
  filename!: string;

  @IsString() @IsNotEmpty()
  contentType!: string;
}

import { Body, Controller, Post } from '@nestjs/common';
import { StorageService } from './storage.service';
import { PresignDto } from './storage.dto';

@Controller('uploads')
export class StorageController {
  constructor(private readonly storage: StorageService) {}

  // TODO: protect with AuthGuard/JWT in production
  @Post('presign')
  async presign(@Body() body: PresignDto) {
    const key = `uploads/${Date.now()}_${body.filename}`;
    return this.storage.presignPut(key, body.contentType);
  }
}

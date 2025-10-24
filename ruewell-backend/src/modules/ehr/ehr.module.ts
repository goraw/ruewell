// ===== src/modules/ehr/ehr.module.ts =====
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EHRDocument } from './entities/ehr-document.entity';
import { PatientProfile } from '../patients/entities/patient-profile.entity';
import { EHRService } from './ehr.service';
import { EHRController } from './ehr.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EHRDocument, PatientProfile])],
  providers: [EHRService],
  controllers: [EHRController],
  exports: [EHRService],
})
export class EHRModule {}

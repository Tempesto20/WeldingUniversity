import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeldResult } from './weld-result.entity';
import { WeldResultController } from './weld-result.controller';
import { WeldResultService } from './weld-result.service';
import { ConfigurationModule } from '../configuration/configuration.module';
import { Model3DModule } from '../model-3d/model-3d.module';
import { EmployeeModule } from '../employee/employee.module';
import { DefectModule } from '../defect/defect.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([WeldResult]),
    ConfigurationModule,
    Model3DModule,
    EmployeeModule,
    DefectModule,
  ],
  controllers: [WeldResultController],
  providers: [WeldResultService],
  exports: [WeldResultService],
})
export class WeldResultModule {}
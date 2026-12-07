import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Configuration } from './configuration.entity';
import { ConfigurationController } from './configuration.controller';
import { ConfigurationService } from './configuration.service';
import { RobotModule } from '../robot/robot.module';
import { WeldingEquipmentModule } from '../welding-equipment/welding-equipment.module';
import { WeldingGaseModule } from '../welding-gase/welding-gase.module';
import { WeldingWireModule } from '../welding-wire/welding-wire.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Configuration]),
    RobotModule,
    WeldingEquipmentModule,
    WeldingGaseModule,
    WeldingWireModule,
  ],
  controllers: [ConfigurationController],
  providers: [ConfigurationService],
  exports: [ConfigurationService],
})
export class ConfigurationModule {}
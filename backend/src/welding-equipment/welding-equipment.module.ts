import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeldingEquipment } from './welding-equipment.entity';
import { WeldingEquipmentController } from './welding-equipment.controller';
import { WeldingEquipmentService } from './welding-equipment.service';

@Module({
  imports: [TypeOrmModule.forFeature([WeldingEquipment])],
  controllers: [WeldingEquipmentController],
  providers: [WeldingEquipmentService],
  exports: [WeldingEquipmentService],
})
export class WeldingEquipmentModule {}
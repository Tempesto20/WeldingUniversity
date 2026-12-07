import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeldingWire } from './welding-wire.entity';
import { WeldingWireController } from './welding-wire.controller';
import { WeldingWireService } from './welding-wire.service';

@Module({
  imports: [TypeOrmModule.forFeature([WeldingWire])],
  controllers: [WeldingWireController],
  providers: [WeldingWireService],
  exports: [WeldingWireService],
})
export class WeldingWireModule {}
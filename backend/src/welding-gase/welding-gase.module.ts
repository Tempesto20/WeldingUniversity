import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WeldingGase } from './welding-gase.entity';
import { WeldingGaseController } from './welding-gase.controller';
import { WeldingGaseService } from './welding-gase.service';

@Module({
  imports: [TypeOrmModule.forFeature([WeldingGase])],
  controllers: [WeldingGaseController],
  providers: [WeldingGaseService],
  exports: [WeldingGaseService],
})
export class WeldingGaseModule {}
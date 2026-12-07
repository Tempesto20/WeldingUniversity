import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Defect } from './defect.entity';
import { DefectController } from './defect.controller';
import { DefectService } from './defect.service';

@Module({
  imports: [TypeOrmModule.forFeature([Defect])],
  controllers: [DefectController],
  providers: [DefectService],
  exports: [DefectService],
})
export class DefectModule {}
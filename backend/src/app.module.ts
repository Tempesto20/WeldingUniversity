import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RobotModule } from './robot/robot.module';
import { WeldingEquipmentModule } from './welding-equipment/welding-equipment.module';
import { WeldingGaseModule } from './welding-gase/welding-gase.module';
import { WeldingWireModule } from './welding-wire/welding-wire.module';
import { ConfigurationModule } from './configuration/configuration.module';
import { PositionModule } from './position/position.module';
import { EmployeeModule } from './employee/employee.module';
import { Model3DModule } from './model-3d/model-3d.module';
import { DefectModule } from './defect/defect.module';
import { WeldResultModule } from './weld-result/weld-result.module';
import { AppUserModule } from './app-user/app-user.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '1',
      database: 'WeldingUniversity',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: false,
    }),
    RobotModule,
    WeldingEquipmentModule,
    WeldingGaseModule,
    WeldingWireModule,
    ConfigurationModule,
    PositionModule,
    EmployeeModule,
    Model3DModule,
    DefectModule,
    WeldResultModule,
    AppUserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
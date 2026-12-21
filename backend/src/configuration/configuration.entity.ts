import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Robot } from '../robot/robot.entity';
import { WeldingEquipment } from '../welding-equipment/welding-equipment.entity';
import { WeldingGase } from '../welding-gase/welding-gase.entity';
import { WeldingWire } from '../welding-wire/welding-wire.entity';

@Entity('configuration')
export class Configuration {
  @PrimaryGeneratedColumn('increment', { name: 'configuration_id' })
  configurationId!: number;

  @Column({
    type: 'integer',
    name: 'robot_id',
    nullable: false,
  })
  robotId!: number;

  @Column({
    type: 'integer',
    name: 'equipment_id',
    nullable: false,
  })
  equipmentId!: number;

  @Column({
    type: 'integer',
    name: 'gas_id',
    nullable: true,
  })
  gasId!: number | null;

  @Column({
    type: 'integer',
    name: 'wire_id',
    nullable: true,
  })
  wireId!: number | null;

  @Column({
    type: 'varchar',
    length: 200,
    name: 'configuration_name',
    nullable: false,
  })
  configurationName!: string;

  // ===== Связи =====
  @ManyToOne(() => Robot, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'robot_id' })
  robot!: Robot;

  @ManyToOne(() => WeldingEquipment, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'equipment_id' })
  equipment!: WeldingEquipment;

  @ManyToOne(() => WeldingGase, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'gas_id' })
  gas!: WeldingGase | null;

  @ManyToOne(() => WeldingWire, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'wire_id' })
  wire!: WeldingWire | null;
}
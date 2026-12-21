import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('welding_equipment')
export class WeldingEquipment {
  @PrimaryGeneratedColumn('increment', { name: 'equipment_id' })
  equipmentId!: number;

  @Column({
    type: 'varchar',
    length: 200,
    name: 'equipment_name',
    nullable: false,
  })
  equipmentName!: string;

  @Column({
    type: 'text',
    name: 'characteristic',
    nullable: true,
  })
  characteristic!: string | null;
}
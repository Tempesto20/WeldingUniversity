import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('welding_wire')
export class WeldingWire {
  @PrimaryGeneratedColumn('increment', { name: 'wire_id' })
  wireId!: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'wire_name',
    nullable: false,
  })
  wireName!: string;

  @Column({
    type: 'text',
    name: 'characteristic',
    nullable: true,
  })
  characteristic!: string | null;
}
import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('welding_wire')
export class WeldingWire {
  @PrimaryColumn({
    type: 'integer',
    name: 'wire_id',
  })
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
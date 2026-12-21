import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('welding_gase')
export class WeldingGase {
  @PrimaryGeneratedColumn('increment', { name: 'gas_id' })
  gasId!: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'gas_name',
    nullable: false,
  })
  gasName!: string;

  @Column({
    type: 'text',
    name: 'characteristic',
    nullable: true,
  })
  characteristic!: string | null;
}
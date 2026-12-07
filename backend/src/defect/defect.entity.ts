import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('defect')
export class Defect {
  @PrimaryColumn({
    type: 'integer',
    name: 'defect_id',
  })
  defectId!: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'defect_type',
    nullable: false,
  })
  defectType!: string;
}
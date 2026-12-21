import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('defect')
export class Defect {
  @PrimaryGeneratedColumn('increment', { name: 'defect_id' })
  defectId!: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'defect_type',
    nullable: false,
  })
  defectType!: string;
}
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('position')
export class Position {
  @PrimaryGeneratedColumn('increment', { name: 'position_id' })
  positionId!: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'position_name',
    unique: true,
    nullable: false,
  })
  positionName!: string;
}
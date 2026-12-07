import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('position')
export class Position {
  @PrimaryColumn({
    type: 'integer',
    name: 'position_id',
  })
  positionId!: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'position_name',
    nullable: false,
    unique: true,
  })
  positionName!: string;
}
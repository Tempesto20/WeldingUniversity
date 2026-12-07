import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('robot')
export class Robot {
  @PrimaryColumn({
    type: 'integer',
    name: 'robot_id',
  })
  robotId!: number;

  @Column({
    type: 'varchar',
    length: 200,
    name: 'robot_name',
    nullable: false,
  })
  robotName!: string;

  @Column({
    type: 'text',
    name: 'characteristic',
    nullable: true,
  })
  characteristic!: string | null;
}
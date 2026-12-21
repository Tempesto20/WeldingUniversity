import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('robot')
export class Robot {
  @PrimaryGeneratedColumn('increment', { name: 'robot_id' })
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
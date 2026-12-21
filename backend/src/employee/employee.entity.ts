import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Position } from '../position/position.entity';

@Entity('employee')
export class Employee {
  @PrimaryGeneratedColumn('increment', { name: 'employee_id' })
  employeeId!: number;

  @Column({
    type: 'varchar',
    length: 200,
    name: 'full_name',
    nullable: false,
  })
  fullName!: string;

  @Column({
    type: 'integer',
    name: 'position_id',
    nullable: false,
  })
  positionId!: number;

  @ManyToOne(() => Position, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'position_id' })
  position!: Position;
}
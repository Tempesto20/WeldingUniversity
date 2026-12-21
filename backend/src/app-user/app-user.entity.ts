import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Employee } from '../employee/employee.entity';

export enum UserRole {
  ADMIN = 'admin',
  OPERATOR = 'operator',
  WELDER = 'welder',
  OTK = 'otk',
  DIRECTOR = 'director',
  MANAGER = 'manager',
  TECHNIC = 'technic',
}

@Entity('app_user')
export class AppUser {
  @PrimaryGeneratedColumn('increment', { name: 'user_id' })
  userId!: number;

  @Column({ type: 'varchar', length: 100, name: 'login', unique: true, nullable: false })
  login!: string;

  @Column({ type: 'text', name: 'password', nullable: false })
  password!: string;

  @Column({ type: 'varchar', length: 200, name: 'full_name', nullable: false })
  fullName!: string;

  @Column({ type: 'enum', enum: UserRole, name: 'role', nullable: false })
  role!: UserRole;

  @Column({ type: 'integer', name: 'employee_id', nullable: true })
  employeeId!: number | null;

  @Column({ type: 'boolean', name: 'is_active', default: true })
  isActive!: boolean;

  @Column({ type: 'timestamptz', name: 'created_at', default: () => 'NOW()' })
  createdAt!: Date;

  @Column({ type: 'timestamptz', name: 'updated_at', default: () => 'NOW()' })
  updatedAt!: Date;

  @ManyToOne(() => Employee, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'employee_id' })
  employee!: Employee | null;
}
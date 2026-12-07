import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  IsBoolean,
  IsEnum,
  Min,
} from 'class-validator';
import { UserRole } from '../app-user.entity';

export class CreateAppUserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  login!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  fullName!: string;

  @IsEnum(UserRole)
  role!: UserRole;

  @IsInt()
  @Min(1)
  @IsOptional()
  employeeId?: number | null;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
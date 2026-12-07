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

export class UpdateAppUserDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @IsOptional()
  login?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  password?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @IsOptional()
  fullName?: string;

  @IsEnum(UserRole)
  @IsOptional()
  role?: UserRole;

  @IsInt()
  @Min(1)
  @IsOptional()
  employeeId?: number | null;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
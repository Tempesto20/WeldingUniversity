import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';

export class UpdateEmployeeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @IsOptional()
  fullName?: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  positionId?: number;
}
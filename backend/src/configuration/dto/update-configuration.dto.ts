import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';

export class UpdateConfigurationDto {
  @IsInt()
  @Min(1)
  @IsOptional()
  robotId?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  equipmentId?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  gasId?: number | null;

  @IsInt()
  @Min(1)
  @IsOptional()
  wireId?: number | null;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @IsOptional()
  configurationName?: string;
}
import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';

export class CreateConfigurationDto {
  @IsInt()
  @Min(1)
  robotId!: number;

  @IsInt()
  @Min(1)
  equipmentId!: number;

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
  configurationName!: string;
}
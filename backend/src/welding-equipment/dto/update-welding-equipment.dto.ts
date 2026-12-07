import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class UpdateWeldingEquipmentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @IsOptional()
  equipmentName?: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
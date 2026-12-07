import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class CreateWeldingEquipmentDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  equipmentName!: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
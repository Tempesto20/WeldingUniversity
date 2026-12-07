import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class UpdateWeldingGaseDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @IsOptional()
  gasName?: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
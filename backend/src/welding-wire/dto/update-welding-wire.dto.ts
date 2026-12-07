import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class UpdateWeldingWireDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @IsOptional()
  wireName?: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
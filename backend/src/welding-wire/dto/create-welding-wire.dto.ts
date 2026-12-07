import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class CreateWeldingWireDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  wireName!: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
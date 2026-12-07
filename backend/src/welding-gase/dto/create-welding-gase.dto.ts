import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class CreateWeldingGaseDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  gasName!: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
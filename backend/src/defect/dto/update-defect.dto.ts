import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class UpdateDefectDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @IsOptional()
  defectType?: string;
}
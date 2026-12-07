import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateDefectDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  defectType!: string;
}
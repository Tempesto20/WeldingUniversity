import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class UpdateRobotDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  @IsOptional()
  robotName?: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
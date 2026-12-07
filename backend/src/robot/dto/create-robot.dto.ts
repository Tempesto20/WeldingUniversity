import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class CreateRobotDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  robotName!: string;

  @IsString()
  @IsOptional()
  characteristic?: string | null;
}
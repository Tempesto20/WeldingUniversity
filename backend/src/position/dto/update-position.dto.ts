import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class UpdatePositionDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @IsOptional()
  positionName?: string;
}
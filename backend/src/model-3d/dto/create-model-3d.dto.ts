import { IsString, IsNotEmpty, MaxLength, IsOptional } from 'class-validator';

export class CreateModel3DDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  modelName!: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  dimensions?: string | null;

  @IsString()
  @IsOptional()
  screenshotPath?: string | null;

  @IsString()
  @IsOptional()
  filePath?: string | null;
}
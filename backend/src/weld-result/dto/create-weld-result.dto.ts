import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  IsBoolean,
  IsDateString,
  IsIn,
  Min,
  Max,
  IsNumberString,
} from 'class-validator';

export class CreateWeldResultDto {
  // ===== Внешние ключи =====
  @IsInt()
  @Min(1)
  configurationId!: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  modelId?: number | null;

  @IsInt()
  @Min(1)
  employeeId!: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  welderId?: number | null;

  @IsInt()
  @Min(1)
  @IsOptional()
  defectId?: number | null;

  // ===== Основные параметры сварки =====
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  jointType!: string;

  @IsNumberString()
  metalThickness!: string;

  @IsString()
  @IsIn(['V', 'L'])
  weldType!: string;

  @IsNumberString()
  @IsOptional()
  filletSize?: string | null;

  @IsString()
  @IsIn(['unary', 'separate'])
  welderParamType!: string;

  @IsString()
  @IsIn(['DC', 'Pulse'])
  welderCurrent!: string;

  @IsNumberString()
  @IsOptional()
  weldSpeed?: string | null;

  @IsNumberString()
  @IsOptional()
  maxRotation?: string | null;

  @IsNumberString()
  @IsOptional()
  lowPassFilter?: string | null;

  @IsBoolean()
  @IsOptional()
  enableTouchBasedSearch?: boolean;

  // ===== Старт дуги =====
  @IsNumberString()
  @IsOptional()
  startArcTime?: string | null;

  @IsNumberString()
  @IsOptional()
  startArcCurrentAmperage?: string | null;

  @IsNumberString()
  @IsOptional()
  startArcVoltage?: string | null;

  @IsNumberString()
  @IsOptional()
  startGasTime?: string | null;

  @IsNumberString()
  @IsOptional()
  startRampUpTime?: string | null;

  // ===== Рабочая дуга =====
  @IsNumberString()
  @IsOptional()
  workArcTime?: string | null;

  @IsNumberString()
  @IsOptional()
  workArcCurrentAmperage?: string | null;

  @IsNumberString()
  @IsOptional()
  workArcVoltage?: string | null;

  @IsNumberString()
  @IsOptional()
  workGasTime?: string | null;

  @IsNumberString()
  @IsOptional()
  workRampUpTime?: string | null;

  // ===== Конец дуги =====
  @IsNumberString()
  @IsOptional()
  endArcTime?: string | null;

  @IsNumberString()
  @IsOptional()
  endArcCurrentAmperage?: string | null;

  @IsNumberString()
  @IsOptional()
  endArcVoltage?: string | null;

  @IsNumberString()
  @IsOptional()
  endGasTime?: string | null;

  @IsNumberString()
  @IsOptional()
  endRampUpTime?: string | null;

  // ===== Колебания =====
  @IsBoolean()
  @IsOptional()
  weaving?: boolean;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  weavingMethod?: string | null;

  @IsNumberString()
  @IsOptional()
  swingLAmplitude?: string | null;

  @IsNumberString()
  @IsOptional()
  swingRAmplitude?: string | null;

  @IsNumberString()
  @IsOptional()
  weaveFreq?: string | null;

  @IsNumberString()
  @IsOptional()
  leftDwell?: string | null;

  @IsNumberString()
  @IsOptional()
  rightDwell?: string | null;

  // ===== Коррекция =====
  @IsBoolean()
  @IsOptional()
  enableArcTracking?: boolean;

  @IsBoolean()
  @IsOptional()
  noLateralCorrection?: boolean;

  @IsBoolean()
  @IsOptional()
  noVerticalCorrection?: boolean;

  @IsNumberString()
  @IsOptional()
  maxVerticalCorrAngle?: string | null;

  @IsNumberString()
  @IsOptional()
  maxLateralCorrAngle?: string | null;

  @IsNumberString()
  @IsOptional()
  verticalOffsetLimit?: string | null;

  @IsNumberString()
  @IsOptional()
  lateralOffsetLimit?: string | null;

  @IsNumberString()
  @IsOptional()
  leftAndRightCurrentComp?: string | null;

  // ===== Результат =====
  @IsString()
  @IsOptional()
  resultPhotoPath?: string | null;

  @IsString()
  @IsOptional()
  comment?: string | null;

  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  qualityScoreWelder?: number | null;

  @IsInt()
  @Min(1)
  @Max(10)
  @IsOptional()
  qualityScoreOtk?: number | null;

  @IsBoolean()
  @IsOptional()
  isMetalCleaned?: boolean;

  @IsDateString()
  weldingDate!: string;
}
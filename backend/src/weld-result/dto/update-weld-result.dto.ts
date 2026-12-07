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

export class UpdateWeldResultDto {
  @IsInt()
  @Min(1)
  @IsOptional()
  configurationId?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  modelId?: number | null;

  @IsInt()
  @Min(1)
  @IsOptional()
  employeeId?: number;

  @IsInt()
  @Min(1)
  @IsOptional()
  welderId?: number | null;

  @IsInt()
  @Min(1)
  @IsOptional()
  defectId?: number | null;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @IsOptional()
  jointType?: string;

  @IsNumberString()
  @IsOptional()
  metalThickness?: string;

  @IsString()
  @IsIn(['V', 'L'])
  @IsOptional()
  weldType?: string;

  @IsNumberString()
  @IsOptional()
  filletSize?: string | null;

  @IsString()
  @IsIn(['unary', 'separate'])
  @IsOptional()
  welderParamType?: string;

  @IsString()
  @IsIn(['DC', 'Pulse'])
  @IsOptional()
  welderCurrent?: string;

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
  @IsOptional()
  weldingDate?: string;
}
import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from 'typeorm';
import { Configuration } from '../configuration/configuration.entity';
import { Model3D } from '../model-3d/model-3d.entity';
import { Employee } from '../employee/employee.entity';
import { Defect } from '../defect/defect.entity';

@Entity('weld_result')
export class WeldResult {
  @PrimaryGeneratedColumn('increment', { name: 'result_id' })
  resultId!: number;

  @Column({ type: 'integer', name: 'configuration_id', nullable: false })
  configurationId!: number;

  @Column({ type: 'integer', name: 'model_id', nullable: true })
  modelId!: number | null;

  @Column({ type: 'integer', name: 'employee_id', nullable: false })
  employeeId!: number;

  @Column({ type: 'integer', name: 'welder_id', nullable: true })
  welderId!: number | null;

  @Column({ type: 'integer', name: 'defect_id', nullable: true })
  defectId!: number | null;

  @Column({ type: 'varchar', length: 50, name: 'joint_type', nullable: false })
  jointType!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'metal_thickness', nullable: false })
  metalThickness!: string;

  @Column({ type: 'varchar', length: 20, name: 'weld_type', nullable: false })
  weldType!: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'fillet_size', nullable: true })
  filletSize!: string | null;

  @Column({ type: 'varchar', length: 20, name: 'welder_param_type', nullable: false })
  welderParamType!: string;

  @Column({ type: 'varchar', length: 20, name: 'welder_current', nullable: false })
  welderCurrent!: string;

  @Column({ type: 'decimal', precision: 8, scale: 2, name: 'weld_speed', nullable: true })
  weldSpeed!: string | null;

  @Column({ type: 'decimal', precision: 8, scale: 2, name: 'max_rotation', nullable: true })
  maxRotation!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'low_pass_filter', nullable: true })
  lowPassFilter!: string | null;

  @Column({ type: 'boolean', name: 'enable_touch_based_search', default: false })
  enableTouchBasedSearch!: boolean;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'start_arc_time', nullable: true })
  startArcTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'start_arc_current_amperage', nullable: true })
  startArcCurrentAmperage!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'start_arc_voltage', nullable: true })
  startArcVoltage!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'start_gas_time', nullable: true })
  startGasTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'start_ramp_up_time', nullable: true })
  startRampUpTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'work_arc_time', nullable: true })
  workArcTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'work_arc_current_amperage', nullable: true })
  workArcCurrentAmperage!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'work_arc_voltage', nullable: true })
  workArcVoltage!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'work_gas_time', nullable: true })
  workGasTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'work_ramp_up_time', nullable: true })
  workRampUpTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'end_arc_time', nullable: true })
  endArcTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'end_arc_current_amperage', nullable: true })
  endArcCurrentAmperage!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'end_arc_voltage', nullable: true })
  endArcVoltage!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'end_gas_time', nullable: true })
  endGasTime!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'end_ramp_up_time', nullable: true })
  endRampUpTime!: string | null;

  @Column({ type: 'boolean', name: 'weaving', default: true })
  weaving!: boolean;

  @Column({ type: 'varchar', length: 100, name: 'weaving_method', nullable: true })
  weavingMethod!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'swing_l_amplitude', nullable: true })
  swingLAmplitude!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'swing_r_amplitude', nullable: true })
  swingRAmplitude!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'weave_freq', nullable: true })
  weaveFreq!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'left_dwell', nullable: true })
  leftDwell!: string | null;

  @Column({ type: 'numeric', precision: 10, scale: 5, name: 'right_dwell', nullable: true })
  rightDwell!: string | null;

  @Column({ type: 'boolean', name: 'enable_arc_tracking', default: false })
  enableArcTracking!: boolean;

  @Column({ type: 'boolean', name: 'no_lateral_correction', default: false })
  noLateralCorrection!: boolean;

  @Column({ type: 'boolean', name: 'no_vertical_correction', default: false })
  noVerticalCorrection!: boolean;

  @Column({ type: 'decimal', precision: 8, scale: 2, name: 'max_vertical_corr_angle', nullable: true })
  maxVerticalCorrAngle!: string | null;

  @Column({ type: 'decimal', precision: 8, scale: 2, name: 'max_lateral_corr_angle', nullable: true })
  maxLateralCorrAngle!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'vertical_offset_limit', nullable: true })
  verticalOffsetLimit!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'lateral_offset_limit', nullable: true })
  lateralOffsetLimit!: string | null;

  @Column({ type: 'decimal', precision: 6, scale: 2, name: 'left_and_right_current_comp', nullable: true })
  leftAndRightCurrentComp!: string | null;

  @Column({ type: 'text', name: 'result_photo_path', nullable: true })
  resultPhotoPath!: string | null;

  @Column({ type: 'text', name: 'comment', nullable: true })
  comment!: string | null;

  @Column({ type: 'integer', name: 'quality_score_welder', nullable: true })
  qualityScoreWelder!: number | null;

  @Column({ type: 'integer', name: 'quality_score_otk', nullable: true })
  qualityScoreOtk!: number | null;

  @Column({ type: 'boolean', name: 'is_metal_cleaned', default: false })
  isMetalCleaned!: boolean;

  @Column({ type: 'date', name: 'welding_date', nullable: false })
  weldingDate!: string;

  // ===== Связи =====
  @ManyToOne(() => Configuration, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'configuration_id' })
  configuration!: Configuration;

  @ManyToOne(() => Model3D, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'model_id' })
  model!: Model3D | null;

  @ManyToOne(() => Employee, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'employee_id' })
  employee!: Employee;

  @ManyToOne(() => Employee, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'welder_id' })
  welder!: Employee | null;

  @ManyToOne(() => Defect, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'defect_id' })
  defect!: Defect | null;
}
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WeldResult } from './weld-result.entity';
import { CreateWeldResultDto } from './dto/create-weld-result.dto';
import { UpdateWeldResultDto } from './dto/update-weld-result.dto';
import { ConfigurationService } from '../configuration/configuration.service';
import { Model3DService } from '../model-3d/model-3d.service';
import { EmployeeService } from '../employee/employee.service';
import { DefectService } from '../defect/defect.service';

@Injectable()
export class WeldResultService {
  constructor(
    @InjectRepository(WeldResult)
    private weldResultRepository: Repository<WeldResult>,
    private readonly configurationService: ConfigurationService,
    private readonly model3DService: Model3DService,
    private readonly employeeService: EmployeeService,
    private readonly defectService: DefectService,
  ) {}

  async findAll(): Promise<WeldResult[]> {
    return this.weldResultRepository.find({
      order: { resultId: 'ASC' },
      relations: {
        configuration: true,
        model: true,
        employee: true,
        welder: true,
        defect: true,
      },
    });
  }

  async findOne(id: number): Promise<WeldResult> {
    const result = await this.weldResultRepository.findOne({
      where: { resultId: id },
      relations: {
        configuration: true,
        model: true,
        employee: true,
        welder: true,
        defect: true,
      },
    });

    if (!result) {
      throw new NotFoundException(`Результат сварки с ID ${id} не найден`);
    }

    return result;
  }

  /**
   * Проверяет существование связанных сущностей.
   */
  private async validateRelations(dto: {
    configurationId?: number;
    modelId?: number | null;
    employeeId?: number;
    welderId?: number | null;
    defectId?: number | null;
  }): Promise<void> {
    if (dto.configurationId !== undefined && dto.configurationId !== null) {
      await this.configurationService.findOne(dto.configurationId);
    }
    if (dto.modelId !== undefined && dto.modelId !== null) {
      await this.model3DService.findOne(dto.modelId);
    }
    if (dto.employeeId !== undefined && dto.employeeId !== null) {
      await this.employeeService.findOne(dto.employeeId);
    }
    if (dto.welderId !== undefined && dto.welderId !== null) {
      await this.employeeService.findOne(dto.welderId);
    }
    if (dto.defectId !== undefined && dto.defectId !== null) {
      await this.defectService.findOne(dto.defectId);
    }
  }

  async create(createWeldResultDto: CreateWeldResultDto): Promise<WeldResult> {
    await this.validateRelations(createWeldResultDto);

    // Генерация нового ID
    const maxId = await this.weldResultRepository
      .createQueryBuilder('weld_result')
      .select('MAX(weld_result.resultId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const result = this.weldResultRepository.create({
      resultId: newId,
      ...createWeldResultDto,
      modelId: createWeldResultDto.modelId ?? null,
      welderId: createWeldResultDto.welderId ?? null,
      defectId: createWeldResultDto.defectId ?? null,
      filletSize: createWeldResultDto.filletSize ?? null,
      weldSpeed: createWeldResultDto.weldSpeed ?? null,
      maxRotation: createWeldResultDto.maxRotation ?? null,
      lowPassFilter: createWeldResultDto.lowPassFilter ?? null,
      startArcTime: createWeldResultDto.startArcTime ?? null,
      startArcCurrentAmperage:
        createWeldResultDto.startArcCurrentAmperage ?? null,
      startArcVoltage: createWeldResultDto.startArcVoltage ?? null,
      startGasTime: createWeldResultDto.startGasTime ?? null,
      startRampUpTime: createWeldResultDto.startRampUpTime ?? null,
      workArcTime: createWeldResultDto.workArcTime ?? null,
      workArcCurrentAmperage:
        createWeldResultDto.workArcCurrentAmperage ?? null,
      workArcVoltage: createWeldResultDto.workArcVoltage ?? null,
      workGasTime: createWeldResultDto.workGasTime ?? null,
      workRampUpTime: createWeldResultDto.workRampUpTime ?? null,
      endArcTime: createWeldResultDto.endArcTime ?? null,
      endArcCurrentAmperage:
        createWeldResultDto.endArcCurrentAmperage ?? null,
      endArcVoltage: createWeldResultDto.endArcVoltage ?? null,
      endGasTime: createWeldResultDto.endGasTime ?? null,
      endRampUpTime: createWeldResultDto.endRampUpTime ?? null,
      weavingMethod: createWeldResultDto.weavingMethod ?? null,
      swingLAmplitude: createWeldResultDto.swingLAmplitude ?? null,
      swingRAmplitude: createWeldResultDto.swingRAmplitude ?? null,
      weaveFreq: createWeldResultDto.weaveFreq ?? null,
      leftDwell: createWeldResultDto.leftDwell ?? null,
      rightDwell: createWeldResultDto.rightDwell ?? null,
      maxVerticalCorrAngle:
        createWeldResultDto.maxVerticalCorrAngle ?? null,
      maxLateralCorrAngle: createWeldResultDto.maxLateralCorrAngle ?? null,
      verticalOffsetLimit:
        createWeldResultDto.verticalOffsetLimit ?? null,
      lateralOffsetLimit:
        createWeldResultDto.lateralOffsetLimit ?? null,
      leftAndRightCurrentComp:
        createWeldResultDto.leftAndRightCurrentComp ?? null,
      resultPhotoPath: createWeldResultDto.resultPhotoPath ?? null,
      comment: createWeldResultDto.comment ?? null,
      qualityScoreWelder: createWeldResultDto.qualityScoreWelder ?? null,
      qualityScoreOtk: createWeldResultDto.qualityScoreOtk ?? null,
      enableTouchBasedSearch:
        createWeldResultDto.enableTouchBasedSearch ?? false,
      weaving: createWeldResultDto.weaving ?? true,
      enableArcTracking: createWeldResultDto.enableArcTracking ?? false,
      noLateralCorrection:
        createWeldResultDto.noLateralCorrection ?? false,
      noVerticalCorrection:
        createWeldResultDto.noVerticalCorrection ?? false,
      isMetalCleaned: createWeldResultDto.isMetalCleaned ?? false,
    });

    return this.weldResultRepository.save(result);
  }

  async update(
    id: number,
    updateWeldResultDto: UpdateWeldResultDto,
  ): Promise<WeldResult> {
    const result = await this.findOne(id);

    await this.validateRelations(updateWeldResultDto);

    // Применяем только те поля, которые переданы
    Object.assign(result, updateWeldResultDto);

    return this.weldResultRepository.save(result);
  }

  async remove(id: number): Promise<void> {
    const result = await this.findOne(id);

    try {
      await this.weldResultRepository.remove(result);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить результат: на него ссылаются другие записи',
      );
    }
  }
}
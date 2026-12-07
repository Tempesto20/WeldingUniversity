import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Configuration } from './configuration.entity';
import { CreateConfigurationDto } from './dto/create-configuration.dto';
import { UpdateConfigurationDto } from './dto/update-configuration.dto';
import { RobotService } from '../robot/robot.service';
import { WeldingEquipmentService } from '../welding-equipment/welding-equipment.service';
import { WeldingGaseService } from '../welding-gase/welding-gase.service';
import { WeldingWireService } from '../welding-wire/welding-wire.service';

@Injectable()
export class ConfigurationService {
  constructor(
    @InjectRepository(Configuration)
    private configurationRepository: Repository<Configuration>,
    private readonly robotService: RobotService,
    private readonly weldingEquipmentService: WeldingEquipmentService,
    private readonly weldingGaseService: WeldingGaseService,
    private readonly weldingWireService: WeldingWireService,
  ) {}

  async findAll(): Promise<Configuration[]> {
    return this.configurationRepository.find({
      order: { configurationId: 'ASC' },
      relations: {
        robot: true,
        equipment: true,
        gas: true,
        wire: true,
      },
    });
  }

  async findOne(id: number): Promise<Configuration> {
    const configuration = await this.configurationRepository.findOne({
      where: { configurationId: id },
      relations: {
        robot: true,
        equipment: true,
        gas: true,
        wire: true,
      },
    });

    if (!configuration) {
      throw new NotFoundException(`Конфигурация с ID ${id} не найдена`);
    }

    return configuration;
  }


  private async validateRelations(dto: {
    robotId?: number;
    equipmentId?: number;
    gasId?: number | null;
    wireId?: number | null;
  }): Promise<void> {
    if (dto.robotId !== undefined && dto.robotId !== null) {
      await this.robotService.findOne(dto.robotId); // бросит 404, если нет
    }
    if (dto.equipmentId !== undefined && dto.equipmentId !== null) {
      await this.weldingEquipmentService.findOne(dto.equipmentId);
    }
    if (dto.gasId !== undefined && dto.gasId !== null) {
      await this.weldingGaseService.findOne(dto.gasId);
    }
    if (dto.wireId !== undefined && dto.wireId !== null) {
      await this.weldingWireService.findOne(dto.wireId);
    }
  }

  async create(
    createConfigurationDto: CreateConfigurationDto,
  ): Promise<Configuration> {
    // Проверяем, что все связанные сущности существуют
    await this.validateRelations(createConfigurationDto);

    // Генерация нового ID
    const maxId = await this.configurationRepository
      .createQueryBuilder('configuration')
      .select('MAX(configuration.configurationId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const configuration = this.configurationRepository.create({
      configurationId: newId,
      robotId: createConfigurationDto.robotId,
      equipmentId: createConfigurationDto.equipmentId,
      gasId: createConfigurationDto.gasId ?? null,
      wireId: createConfigurationDto.wireId ?? null,
      configurationName: createConfigurationDto.configurationName,
    });

    return this.configurationRepository.save(configuration);
  }

  async update(
    id: number,
    updateConfigurationDto: UpdateConfigurationDto,
  ): Promise<Configuration> {
    const configuration = await this.findOne(id);

    // Проверяем только те связи, которые меняются
    await this.validateRelations(updateConfigurationDto);

    if (updateConfigurationDto.robotId !== undefined) {
      configuration.robotId = updateConfigurationDto.robotId;
    }
    if (updateConfigurationDto.equipmentId !== undefined) {
      configuration.equipmentId = updateConfigurationDto.equipmentId;
    }
    if (updateConfigurationDto.gasId !== undefined) {
      configuration.gasId = updateConfigurationDto.gasId;
    }
    if (updateConfigurationDto.wireId !== undefined) {
      configuration.wireId = updateConfigurationDto.wireId;
    }
    if (updateConfigurationDto.configurationName !== undefined) {
      configuration.configurationName =
        updateConfigurationDto.configurationName;
    }

    return this.configurationRepository.save(configuration);
  }

  async remove(id: number): Promise<void> {
    const configuration = await this.findOne(id);


    try {
      await this.configurationRepository.remove(configuration);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить конфигурацию: на неё ссылаются другие записи',
      );
    }
  }
}
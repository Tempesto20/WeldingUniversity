import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Defect } from './defect.entity';
import { CreateDefectDto } from './dto/create-defect.dto';
import { UpdateDefectDto } from './dto/update-defect.dto';

@Injectable()
export class DefectService {
  constructor(
    @InjectRepository(Defect)
    private defectRepository: Repository<Defect>,
  ) {}

  async findAll(): Promise<Defect[]> {
    console.log('[DefectService] findAll');
    return this.defectRepository.find({
      order: { defectId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Defect> {
    console.log('[DefectService] findOne', id);
    const defect = await this.defectRepository.findOne({
      where: { defectId: id },
    });

    if (!defect) {
      throw new NotFoundException(`Дефект с ID ${id} не найден`);
    }

    return defect;
  }

  async create(createDefectDto: CreateDefectDto): Promise<Defect> {
    console.log('[DefectService] create', createDefectDto);

    const defect = this.defectRepository.create({
      defectType: createDefectDto.defectType,
    });

    const saved = await this.defectRepository.save(defect);
    console.log('[DefectService] create saved:', saved);

    const result = await this.findOne(saved.defectId);
    console.log('[DefectService] create result:', result);
    return result;
  }

  async update(id: number, updateDefectDto: UpdateDefectDto): Promise<Defect> {
    console.log('[DefectService] update START', {
      id,
      updateDefectDto,
    });

    const defect = await this.findOne(id);
    console.log('[DefectService] update found:', defect);

    const patch: Partial<Defect> = {};

    if (updateDefectDto.defectType !== undefined) {
      defect.defectType = updateDefectDto.defectType;
      patch.defectType = updateDefectDto.defectType;
    }

    await this.defectRepository.save(defect);

    if (Object.keys(patch).length > 0) {
      await this.defectRepository.update(id, patch);
      console.log('[DefectService] explicit update done:', patch);
    }

    const result = await this.findOne(id);
    console.log('[DefectService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[DefectService] remove', id);
    const defect = await this.findOne(id);

    try {
      await this.defectRepository.remove(defect);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить дефект: на него ссылаются результаты сварки',
      );
    }
  }
}
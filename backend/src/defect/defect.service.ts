import { Injectable, NotFoundException } from '@nestjs/common';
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
    return this.defectRepository.find({
      order: { defectId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Defect> {
    const defect = await this.defectRepository.findOne({
      where: { defectId: id },
    });

    if (!defect) {
      throw new NotFoundException(`Дефект с ID ${id} не найден`);
    }

    return defect;
  }

  async create(createDefectDto: CreateDefectDto): Promise<Defect> {
    // Генерация нового ID 
    const maxId = await this.defectRepository
      .createQueryBuilder('defect')
      .select('MAX(defect.defectId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const defect = this.defectRepository.create({
      defectId: newId,
      defectType: createDefectDto.defectType,
    });

    return this.defectRepository.save(defect);
  }

  async update(
    id: number,
    updateDefectDto: UpdateDefectDto,
  ): Promise<Defect> {
    const defect = await this.findOne(id);

    if (updateDefectDto.defectType !== undefined) {
      defect.defectType = updateDefectDto.defectType;
    }

    return this.defectRepository.save(defect);
  }

  async remove(id: number): Promise<void> {
    const defect = await this.findOne(id);
    await this.defectRepository.remove(defect);
  }
}
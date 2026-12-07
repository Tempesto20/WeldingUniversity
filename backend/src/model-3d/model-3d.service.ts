import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Model3D } from './model-3d.entity';
import { CreateModel3DDto } from './dto/create-model-3d.dto';
import { UpdateModel3DDto } from './dto/update-model-3d.dto';

@Injectable()
export class Model3DService {
  constructor(
    @InjectRepository(Model3D)
    private model3DRepository: Repository<Model3D>,
  ) {}

  async findAll(): Promise<Model3D[]> {
    return this.model3DRepository.find({
      order: { modelId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Model3D> {
    const model = await this.model3DRepository.findOne({
      where: { modelId: id },
    });

    if (!model) {
      throw new NotFoundException(`3D-модель с ID ${id} не найдена`);
    }

    return model;
  }

  async create(createModel3DDto: CreateModel3DDto): Promise<Model3D> {
    // Генерация нового ID 
    const maxId = await this.model3DRepository
      .createQueryBuilder('model_3d')
      .select('MAX(model_3d.modelId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const model = this.model3DRepository.create({
      modelId: newId,
      modelName: createModel3DDto.modelName,
      dimensions: createModel3DDto.dimensions ?? null,
      screenshotPath: createModel3DDto.screenshotPath ?? null,
      filePath: createModel3DDto.filePath ?? null,
    });

    return this.model3DRepository.save(model);
  }

  async update(
    id: number,
    updateModel3DDto: UpdateModel3DDto,
  ): Promise<Model3D> {
    const model = await this.findOne(id);

    if (updateModel3DDto.modelName !== undefined) {
      model.modelName = updateModel3DDto.modelName;
    }
    if (updateModel3DDto.dimensions !== undefined) {
      model.dimensions = updateModel3DDto.dimensions;
    }
    if (updateModel3DDto.screenshotPath !== undefined) {
      model.screenshotPath = updateModel3DDto.screenshotPath;
    }
    if (updateModel3DDto.filePath !== undefined) {
      model.filePath = updateModel3DDto.filePath;
    }

    return this.model3DRepository.save(model);
  }

  async remove(id: number): Promise<void> {
    const model = await this.findOne(id);
    await this.model3DRepository.remove(model);
  }
}
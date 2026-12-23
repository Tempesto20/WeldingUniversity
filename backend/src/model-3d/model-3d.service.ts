import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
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
    console.log('[Model3DService] findAll');
    return this.model3DRepository.find({
      order: { modelId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Model3D> {
    console.log('[Model3DService] findOne', id);
    const model = await this.model3DRepository.findOne({
      where: { modelId: id },
    });

    if (!model) {
      throw new NotFoundException(`3D-модель с ID ${id} не найдена`);
    }

    return model;
  }

  async create(createModel3DDto: CreateModel3DDto): Promise<Model3D> {
    console.log('[Model3DService] create', createModel3DDto);

    const model = this.model3DRepository.create({
      modelName: createModel3DDto.modelName,
      dimensions: createModel3DDto.dimensions ?? null,
      screenshotPath: createModel3DDto.screenshotPath ?? null,
      filePath: createModel3DDto.filePath ?? null,
    });

    const saved = await this.model3DRepository.save(model);
    console.log('[Model3DService] create saved:', saved);

    const result = await this.findOne(saved.modelId);
    console.log('[Model3DService] create result:', result);
    return result;
  }

  async update(id: number, updateModel3DDto: UpdateModel3DDto): Promise<Model3D> {
    console.log('[Model3DService] update START', {
      id,
      updateModel3DDto,
    });

    const model = await this.findOne(id);
    console.log('[Model3DService] update found:', model);

    const patch: Partial<Model3D> = {};

    if (updateModel3DDto.modelName !== undefined) {
      model.modelName = updateModel3DDto.modelName;
      patch.modelName = updateModel3DDto.modelName;
    }
    if (updateModel3DDto.dimensions !== undefined) {
      model.dimensions = updateModel3DDto.dimensions;
      patch.dimensions = updateModel3DDto.dimensions;
    }
    if (updateModel3DDto.screenshotPath !== undefined) {
      model.screenshotPath = updateModel3DDto.screenshotPath;
      patch.screenshotPath = updateModel3DDto.screenshotPath;
    }
    if (updateModel3DDto.filePath !== undefined) {
      model.filePath = updateModel3DDto.filePath;
      patch.filePath = updateModel3DDto.filePath;
    }

    await this.model3DRepository.save(model);

    if (Object.keys(patch).length > 0) {
      await this.model3DRepository.update(id, patch);
      console.log('[Model3DService] explicit update done:', patch);
    }

    const result = await this.findOne(id);
    console.log('[Model3DService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[Model3DService] remove', id);
    const model = await this.findOne(id);

    try {
      await this.model3DRepository.remove(model);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить 3D-модель: на неё ссылаются результаты сварки',
      );
    }
  }
}
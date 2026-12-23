import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Position } from './position.entity';
import { CreatePositionDto } from './dto/create-position.dto';
import { UpdatePositionDto } from './dto/update-position.dto';

@Injectable()
export class PositionService {
  constructor(
    @InjectRepository(Position)
    private positionRepository: Repository<Position>,
  ) {}

  async findAll(): Promise<Position[]> {
    console.log('[PositionService] findAll');
    return this.positionRepository.find({
      order: { positionId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Position> {
    console.log('[PositionService] findOne', id);
    const position = await this.positionRepository.findOne({
      where: { positionId: id },
    });

    if (!position) {
      throw new NotFoundException(`Должность с ID ${id} не найдена`);
    }

    return position;
  }

  async create(createPositionDto: CreatePositionDto): Promise<Position> {
    console.log('[PositionService] create', createPositionDto);

    const existing = await this.positionRepository.findOne({
      where: { positionName: createPositionDto.positionName },
    });

    if (existing) {
      throw new ConflictException(
        `Должность "${createPositionDto.positionName}" уже существует`,
      );
    }

    const position = this.positionRepository.create({
      positionName: createPositionDto.positionName,
    });

    const saved = await this.positionRepository.save(position);
    console.log('[PositionService] create saved:', saved);

    const result = await this.findOne(saved.positionId);
    console.log('[PositionService] create result:', result);
    return result;
  }

  async update(
    id: number,
    updatePositionDto: UpdatePositionDto,
  ): Promise<Position> {
    console.log('[PositionService] update START', {
      id,
      updatePositionDto,
    });

    const position = await this.findOne(id);
    console.log('[PositionService] update found:', position);

    const patch: Partial<Position> = {};

    if (updatePositionDto.positionName !== undefined) {
      const existing = await this.positionRepository.findOne({
        where: { positionName: updatePositionDto.positionName },
      });

      if (existing && existing.positionId !== id) {
        throw new ConflictException(
          `Должность "${updatePositionDto.positionName}" уже существует`,
        );
      }

      position.positionName = updatePositionDto.positionName;
      patch.positionName = updatePositionDto.positionName;
    }

    await this.positionRepository.save(position);

    if (Object.keys(patch).length > 0) {
      await this.positionRepository.update(id, patch);
      console.log('[PositionService] explicit update done:', patch);
    }

    const result = await this.findOne(id);
    console.log('[PositionService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[PositionService] remove', id);
    const position = await this.findOne(id);

    try {
      await this.positionRepository.remove(position);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить должность: на неё ссылаются сотрудники',
      );
    }
  }
}
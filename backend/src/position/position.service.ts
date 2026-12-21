import {
  Injectable,
  NotFoundException,
  ConflictException,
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
    return this.positionRepository.find({
      order: { positionId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Position> {
    const position = await this.positionRepository.findOne({
      where: { positionId: id },
    });

    if (!position) {
      throw new NotFoundException(`Должность с ID ${id} не найдена`);
    }

    return position;
  }

  async create(createPositionDto: CreatePositionDto): Promise<Position> {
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

    return this.positionRepository.save(position);
  }

  async update(
    id: number,
    updatePositionDto: UpdatePositionDto,
  ): Promise<Position> {
    const position = await this.findOne(id);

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
    }

    return this.positionRepository.save(position);
  }

  async remove(id: number): Promise<void> {
    const position = await this.findOne(id);
    await this.positionRepository.remove(position);
  }
}
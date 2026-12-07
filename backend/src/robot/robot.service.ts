import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Robot } from './robot.entity';
import { CreateRobotDto } from './dto/create-robot.dto';
import { UpdateRobotDto } from './dto/update-robot.dto';

@Injectable()
export class RobotService {
  constructor(
    @InjectRepository(Robot)
    private robotRepository: Repository<Robot>,
  ) {}

  async findAll(): Promise<Robot[]> {
    return this.robotRepository.find({
      order: { robotId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Robot> {
    const robot = await this.robotRepository.findOne({
      where: { robotId: id },
    });

    if (!robot) {
      throw new NotFoundException(`Робот с ID ${id} не найден`);
    }

    return robot;
  }

  async create(createRobotDto: CreateRobotDto): Promise<Robot> {
    // Генерация нового ID 
    const maxId = await this.robotRepository
      .createQueryBuilder('robot')
      .select('MAX(robot.robotId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const robot = this.robotRepository.create({
      robotId: newId,
      robotName: createRobotDto.robotName,
      characteristic: createRobotDto.characteristic ?? null,
    });

    return this.robotRepository.save(robot);
  }

  async update(id: number, updateRobotDto: UpdateRobotDto): Promise<Robot> {
    const robot = await this.findOne(id);

    if (updateRobotDto.robotName !== undefined) {
      robot.robotName = updateRobotDto.robotName;
    }
    if (updateRobotDto.characteristic !== undefined) {
      robot.characteristic = updateRobotDto.characteristic;
    }

    return this.robotRepository.save(robot);
  }

  async remove(id: number): Promise<void> {
    const robot = await this.findOne(id);
    await this.robotRepository.remove(robot);
  }
}
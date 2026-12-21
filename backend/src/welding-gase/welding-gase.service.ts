import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WeldingGase } from './welding-gase.entity';
import { CreateWeldingGaseDto } from './dto/create-welding-gase.dto';
import { UpdateWeldingGaseDto } from './dto/update-welding-gase.dto';

@Injectable()
export class WeldingGaseService {
  constructor(
    @InjectRepository(WeldingGase)
    private weldingGaseRepository: Repository<WeldingGase>,
  ) {}

  async findAll(): Promise<WeldingGase[]> {
    return this.weldingGaseRepository.find({
      order: { gasId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<WeldingGase> {
    const gas = await this.weldingGaseRepository.findOne({
      where: { gasId: id },
    });

    if (!gas) {
      throw new NotFoundException(`Газ для сварки с ID ${id} не найден`);
    }

    return gas;
  }

  async create(
    createWeldingGaseDto: CreateWeldingGaseDto,
  ): Promise<WeldingGase> {
    const gas = this.weldingGaseRepository.create({
      gasName: createWeldingGaseDto.gasName,
      characteristic: createWeldingGaseDto.characteristic ?? null,
    });

    return this.weldingGaseRepository.save(gas);
  }

  async update(
    id: number,
    updateWeldingGaseDto: UpdateWeldingGaseDto,
  ): Promise<WeldingGase> {
    const gas = await this.findOne(id);

    if (updateWeldingGaseDto.gasName !== undefined) {
      gas.gasName = updateWeldingGaseDto.gasName;
    }
    if (updateWeldingGaseDto.characteristic !== undefined) {
      gas.characteristic = updateWeldingGaseDto.characteristic;
    }

    return this.weldingGaseRepository.save(gas);
  }

  async remove(id: number): Promise<void> {
    const gas = await this.findOne(id);
    await this.weldingGaseRepository.remove(gas);
  }
}
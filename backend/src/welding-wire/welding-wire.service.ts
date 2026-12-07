import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WeldingWire } from './welding-wire.entity';
import { CreateWeldingWireDto } from './dto/create-welding-wire.dto';
import { UpdateWeldingWireDto } from './dto/update-welding-wire.dto';

@Injectable()
export class WeldingWireService {
  constructor(
    @InjectRepository(WeldingWire)
    private weldingWireRepository: Repository<WeldingWire>,
  ) {}

  async findAll(): Promise<WeldingWire[]> {
    return this.weldingWireRepository.find({
      order: { wireId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<WeldingWire> {
    const wire = await this.weldingWireRepository.findOne({
      where: { wireId: id },
    });

    if (!wire) {
      throw new NotFoundException(`Проволока для сварки с ID ${id} не найдена`);
    }

    return wire;
  }

  async create(
    createWeldingWireDto: CreateWeldingWireDto,
  ): Promise<WeldingWire> {
    // Генерация нового ID 
    const maxId = await this.weldingWireRepository
      .createQueryBuilder('welding_wire')
      .select('MAX(welding_wire.wireId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const wire = this.weldingWireRepository.create({
      wireId: newId,
      wireName: createWeldingWireDto.wireName,
      characteristic: createWeldingWireDto.characteristic ?? null,
    });

    return this.weldingWireRepository.save(wire);
  }

  async update(
    id: number,
    updateWeldingWireDto: UpdateWeldingWireDto,
  ): Promise<WeldingWire> {
    const wire = await this.findOne(id);

    if (updateWeldingWireDto.wireName !== undefined) {
      wire.wireName = updateWeldingWireDto.wireName;
    }
    if (updateWeldingWireDto.characteristic !== undefined) {
      wire.characteristic = updateWeldingWireDto.characteristic;
    }

    return this.weldingWireRepository.save(wire);
  }

  async remove(id: number): Promise<void> {
    const wire = await this.findOne(id);
    await this.weldingWireRepository.remove(wire);
  }
}
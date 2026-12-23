import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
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
    console.log('[WeldingWireService] findAll');
    return this.weldingWireRepository.find({
      order: { wireId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<WeldingWire> {
    console.log('[WeldingWireService] findOne', id);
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
    console.log('[WeldingWireService] create', createWeldingWireDto);

    const wire = this.weldingWireRepository.create({
      wireName: createWeldingWireDto.wireName,
      characteristic: createWeldingWireDto.characteristic ?? null,
    });

    const saved = await this.weldingWireRepository.save(wire);
    console.log('[WeldingWireService] create saved:', saved);

    const result = await this.findOne(saved.wireId);
    console.log('[WeldingWireService] create result:', result);
    return result;
  }

  async update(
    id: number,
    updateWeldingWireDto: UpdateWeldingWireDto,
  ): Promise<WeldingWire> {
    console.log('[WeldingWireService] update START', {
      id,
      updateWeldingWireDto,
    });

    const wire = await this.findOne(id);
    console.log('[WeldingWireService] update found:', wire);

    const patch: Partial<WeldingWire> = {};

    if (updateWeldingWireDto.wireName !== undefined) {
      wire.wireName = updateWeldingWireDto.wireName;
      patch.wireName = updateWeldingWireDto.wireName;
    }
    if (updateWeldingWireDto.characteristic !== undefined) {
      wire.characteristic = updateWeldingWireDto.characteristic;
      patch.characteristic = updateWeldingWireDto.characteristic;
    }

    await this.weldingWireRepository.save(wire);

    if (Object.keys(patch).length > 0) {
      await this.weldingWireRepository.update(id, patch);
      console.log('[WeldingWireService] explicit update done:', patch);
    }

    const result = await this.findOne(id);
    console.log('[WeldingWireService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[WeldingWireService] remove', id);
    const wire = await this.findOne(id);

    try {
      await this.weldingWireRepository.remove(wire);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить проволоку: на неё ссылаются другие записи',
      );
    }
  }
}
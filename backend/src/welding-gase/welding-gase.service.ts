import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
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
    console.log('[WeldingGaseService] findAll');
    return this.weldingGaseRepository.find({
      order: { gasId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<WeldingGase> {
    console.log('[WeldingGaseService] findOne', id);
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
    console.log('[WeldingGaseService] create', createWeldingGaseDto);

    const gas = this.weldingGaseRepository.create({
      gasName: createWeldingGaseDto.gasName,
      characteristic: createWeldingGaseDto.characteristic ?? null,
    });

    const saved = await this.weldingGaseRepository.save(gas);
    console.log('[WeldingGaseService] create saved:', saved);

    const result = await this.findOne(saved.gasId);
    console.log('[WeldingGaseService] create result:', result);
    return result;
  }

  async update(
    id: number,
    updateWeldingGaseDto: UpdateWeldingGaseDto,
  ): Promise<WeldingGase> {
    console.log('[WeldingGaseService] update START', {
      id,
      updateWeldingGaseDto,
    });

    const gas = await this.findOne(id);
    console.log('[WeldingGaseService] update found:', gas);

    const patch: Partial<WeldingGase> = {};

    if (updateWeldingGaseDto.gasName !== undefined) {
      gas.gasName = updateWeldingGaseDto.gasName;
      patch.gasName = updateWeldingGaseDto.gasName;
    }
    if (updateWeldingGaseDto.characteristic !== undefined) {
      gas.characteristic = updateWeldingGaseDto.characteristic;
      patch.characteristic = updateWeldingGaseDto.characteristic;
    }

    await this.weldingGaseRepository.save(gas);

    if (Object.keys(patch).length > 0) {
      await this.weldingGaseRepository.update(id, patch);
      console.log('[WeldingGaseService] explicit update done:', patch);
    }

    const result = await this.findOne(id);
    console.log('[WeldingGaseService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[WeldingGaseService] remove', id);
    const gas = await this.findOne(id);

    try {
      await this.weldingGaseRepository.remove(gas);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить газ: на него ссылаются другие записи',
      );
    }
  }
}
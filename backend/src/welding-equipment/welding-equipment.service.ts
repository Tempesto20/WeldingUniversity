import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WeldingEquipment } from './welding-equipment.entity';
import { CreateWeldingEquipmentDto } from './dto/create-welding-equipment.dto';
import { UpdateWeldingEquipmentDto } from './dto/update-welding-equipment.dto';

@Injectable()
export class WeldingEquipmentService {
  constructor(
    @InjectRepository(WeldingEquipment)
    private weldingEquipmentRepository: Repository<WeldingEquipment>,
  ) {}

  async findAll(): Promise<WeldingEquipment[]> {
    console.log('[WeldingEquipmentService] findAll');
    return this.weldingEquipmentRepository.find({
      order: { equipmentId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<WeldingEquipment> {
    console.log('[WeldingEquipmentService] findOne', id);
    const equipment = await this.weldingEquipmentRepository.findOne({
      where: { equipmentId: id },
    });

    if (!equipment) {
      throw new NotFoundException(
        `Сварочное оборудование с ID ${id} не найдено`,
      );
    }

    return equipment;
  }

  async create(
    createWeldingEquipmentDto: CreateWeldingEquipmentDto,
  ): Promise<WeldingEquipment> {
    console.log('[WeldingEquipmentService] create', createWeldingEquipmentDto);

    const equipment = this.weldingEquipmentRepository.create({
      equipmentName: createWeldingEquipmentDto.equipmentName,
      characteristic: createWeldingEquipmentDto.characteristic ?? null,
    });

    const saved = await this.weldingEquipmentRepository.save(equipment);
    console.log('[WeldingEquipmentService] create saved:', saved);

    const result = await this.findOne(saved.equipmentId);
    console.log('[WeldingEquipmentService] create result:', result);
    return result;
  }

  async update(
    id: number,
    updateWeldingEquipmentDto: UpdateWeldingEquipmentDto,
  ): Promise<WeldingEquipment> {
    console.log('[WeldingEquipmentService] update START', {
      id,
      updateWeldingEquipmentDto,
    });

    const equipment = await this.findOne(id);
    console.log('[WeldingEquipmentService] update found:', equipment);

    const patch: Partial<WeldingEquipment> = {};

    if (updateWeldingEquipmentDto.equipmentName !== undefined) {
      equipment.equipmentName = updateWeldingEquipmentDto.equipmentName;
      patch.equipmentName = updateWeldingEquipmentDto.equipmentName;
    }
    if (updateWeldingEquipmentDto.characteristic !== undefined) {
      equipment.characteristic = updateWeldingEquipmentDto.characteristic;
      patch.characteristic = updateWeldingEquipmentDto.characteristic;
    }

    await this.weldingEquipmentRepository.save(equipment);

    // Явный UPDATE, чтобы гарантировать запись изменений
    if (Object.keys(patch).length > 0) {
      await this.weldingEquipmentRepository.update(id, patch);
      console.log('[WeldingEquipmentService] explicit update done:', patch);
    }

    const result = await this.findOne(id);
    console.log('[WeldingEquipmentService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[WeldingEquipmentService] remove', id);
    const equipment = await this.findOne(id);

    try {
      await this.weldingEquipmentRepository.remove(equipment);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить оборудование: на него ссылаются другие записи',
      );
    }
  }
}
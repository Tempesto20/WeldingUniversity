import { Injectable, NotFoundException } from '@nestjs/common';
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
    return this.weldingEquipmentRepository.find({
      order: { equipmentId: 'ASC' },
    });
  }

  async findOne(id: number): Promise<WeldingEquipment> {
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
    // Генерация нового ID 
    const maxId = await this.weldingEquipmentRepository
      .createQueryBuilder('welding_equipment')
      .select('MAX(welding_equipment.equipmentId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const equipment = this.weldingEquipmentRepository.create({
      equipmentId: newId,
      equipmentName: createWeldingEquipmentDto.equipmentName,
      characteristic: createWeldingEquipmentDto.characteristic ?? null,
    });

    return this.weldingEquipmentRepository.save(equipment);
  }

  async update(
    id: number,
    updateWeldingEquipmentDto: UpdateWeldingEquipmentDto,
  ): Promise<WeldingEquipment> {
    const equipment = await this.findOne(id);

    if (updateWeldingEquipmentDto.equipmentName !== undefined) {
      equipment.equipmentName = updateWeldingEquipmentDto.equipmentName;
    }
    if (updateWeldingEquipmentDto.characteristic !== undefined) {
      equipment.characteristic = updateWeldingEquipmentDto.characteristic;
    }

    return this.weldingEquipmentRepository.save(equipment);
  }

  async remove(id: number): Promise<void> {
    const equipment = await this.findOne(id);
    await this.weldingEquipmentRepository.remove(equipment);
  }
}
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { WeldingEquipmentService } from './welding-equipment.service';
import { WeldingEquipment } from './welding-equipment.entity';
import { CreateWeldingEquipmentDto } from './dto/create-welding-equipment.dto';
import { UpdateWeldingEquipmentDto } from './dto/update-welding-equipment.dto';

@Controller('welding-equipment')
export class WeldingEquipmentController {
  constructor(
    private readonly weldingEquipmentService: WeldingEquipmentService,
  ) {}

  @Get()
  async findAll(): Promise<WeldingEquipment[]> {
    return this.weldingEquipmentService.findAll();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<WeldingEquipment> {
    return this.weldingEquipmentService.findOne(id);
  }

  @Post()
  async create(
    @Body() createWeldingEquipmentDto: CreateWeldingEquipmentDto,
  ): Promise<WeldingEquipment> {
    return this.weldingEquipmentService.create(createWeldingEquipmentDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateWeldingEquipmentDto: UpdateWeldingEquipmentDto,
  ): Promise<WeldingEquipment> {
    return this.weldingEquipmentService.update(id, updateWeldingEquipmentDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.weldingEquipmentService.remove(id);
  }
}
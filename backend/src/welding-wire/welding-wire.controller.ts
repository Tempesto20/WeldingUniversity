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
import { WeldingWireService } from './welding-wire.service';
import { WeldingWire } from './welding-wire.entity';
import { CreateWeldingWireDto } from './dto/create-welding-wire.dto';
import { UpdateWeldingWireDto } from './dto/update-welding-wire.dto';

@Controller('welding-wire')
export class WeldingWireController {
  constructor(private readonly weldingWireService: WeldingWireService) {}

  @Get()
  async findAll(): Promise<WeldingWire[]> {
    return this.weldingWireService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<WeldingWire> {
    return this.weldingWireService.findOne(id);
  }

  @Post()
  async create(
    @Body() createWeldingWireDto: CreateWeldingWireDto,
  ): Promise<WeldingWire> {
    return this.weldingWireService.create(createWeldingWireDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateWeldingWireDto: UpdateWeldingWireDto,
  ): Promise<WeldingWire> {
    return this.weldingWireService.update(id, updateWeldingWireDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.weldingWireService.remove(id);
  }
}
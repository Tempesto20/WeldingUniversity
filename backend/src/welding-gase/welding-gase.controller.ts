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
import { WeldingGaseService } from './welding-gase.service';
import { WeldingGase } from './welding-gase.entity';
import { CreateWeldingGaseDto } from './dto/create-welding-gase.dto';
import { UpdateWeldingGaseDto } from './dto/update-welding-gase.dto';

@Controller('welding-gase')
export class WeldingGaseController {
  constructor(private readonly weldingGaseService: WeldingGaseService) {}

  @Get()
  async findAll(): Promise<WeldingGase[]> {
    return this.weldingGaseService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<WeldingGase> {
    return this.weldingGaseService.findOne(id);
  }

  @Post()
  async create(
    @Body() createWeldingGaseDto: CreateWeldingGaseDto,
  ): Promise<WeldingGase> {
    return this.weldingGaseService.create(createWeldingGaseDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateWeldingGaseDto: UpdateWeldingGaseDto,
  ): Promise<WeldingGase> {
    return this.weldingGaseService.update(id, updateWeldingGaseDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.weldingGaseService.remove(id);
  }
}
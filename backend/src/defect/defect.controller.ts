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
import { DefectService } from './defect.service';
import { Defect } from './defect.entity';
import { CreateDefectDto } from './dto/create-defect.dto';
import { UpdateDefectDto } from './dto/update-defect.dto';

@Controller('defect')
export class DefectController {
  constructor(private readonly defectService: DefectService) {}

  @Get()
  async findAll(): Promise<Defect[]> {
    return this.defectService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Defect> {
    return this.defectService.findOne(id);
  }

  @Post()
  async create(@Body() createDefectDto: CreateDefectDto): Promise<Defect> {
    return this.defectService.create(createDefectDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateDefectDto: UpdateDefectDto,
  ): Promise<Defect> {
    return this.defectService.update(id, updateDefectDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.defectService.remove(id);
  }
}
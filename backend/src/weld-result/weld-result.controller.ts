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
import { WeldResultService } from './weld-result.service';
import { WeldResult } from './weld-result.entity';
import { CreateWeldResultDto } from './dto/create-weld-result.dto';
import { UpdateWeldResultDto } from './dto/update-weld-result.dto';

@Controller('weld-result')
export class WeldResultController {
  constructor(private readonly weldResultService: WeldResultService) {}

  @Get()
  async findAll(): Promise<WeldResult[]> {
    return this.weldResultService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<WeldResult> {
    return this.weldResultService.findOne(id);
  }

  @Post()
  async create(
    @Body() createWeldResultDto: CreateWeldResultDto,
  ): Promise<WeldResult> {
    return this.weldResultService.create(createWeldResultDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateWeldResultDto: UpdateWeldResultDto,
  ): Promise<WeldResult> {
    return this.weldResultService.update(id, updateWeldResultDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.weldResultService.remove(id);
  }
}
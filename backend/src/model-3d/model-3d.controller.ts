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
import { Model3DService } from './model-3d.service';
import { Model3D } from './model-3d.entity';
import { CreateModel3DDto } from './dto/create-model-3d.dto';
import { UpdateModel3DDto } from './dto/update-model-3d.dto';

@Controller('model-3d')
export class Model3DController {
  constructor(private readonly model3DService: Model3DService) {}

  @Get()
  async findAll(): Promise<Model3D[]> {
    return this.model3DService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Model3D> {
    return this.model3DService.findOne(id);
  }

  @Post()
  async create(
    @Body() createModel3DDto: CreateModel3DDto,
  ): Promise<Model3D> {
    return this.model3DService.create(createModel3DDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateModel3DDto: UpdateModel3DDto,
  ): Promise<Model3D> {
    return this.model3DService.update(id, updateModel3DDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.model3DService.remove(id);
  }
}
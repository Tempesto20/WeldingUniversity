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
import { RobotService } from './robot.service';
import { Robot } from './robot.entity';
import { CreateRobotDto } from './dto/create-robot.dto';
import { UpdateRobotDto } from './dto/update-robot.dto';

@Controller('robot')
export class RobotController {
  constructor(private readonly robotService: RobotService) {}

  @Get()
  async findAll(): Promise<Robot[]> {
    return this.robotService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Robot> {
    return this.robotService.findOne(id);
  }

  @Post()
  async create(@Body() createRobotDto: CreateRobotDto): Promise<Robot> {
    return this.robotService.create(createRobotDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateRobotDto: UpdateRobotDto,
  ): Promise<Robot> {
    return this.robotService.update(id, updateRobotDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.robotService.remove(id);
  }
}
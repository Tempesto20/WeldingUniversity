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
import { ConfigurationService } from './configuration.service';
import { Configuration } from './configuration.entity';
import { CreateConfigurationDto } from './dto/create-configuration.dto';
import { UpdateConfigurationDto } from './dto/update-configuration.dto';

@Controller('configuration')
export class ConfigurationController {
  constructor(
    private readonly configurationService: ConfigurationService,
  ) {}

  @Get()
  async findAll(): Promise<Configuration[]> {
    return this.configurationService.findAll();
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Configuration> {
    return this.configurationService.findOne(id);
  }

  @Post()
  async create(
    @Body() createConfigurationDto: CreateConfigurationDto,
  ): Promise<Configuration> {
    return this.configurationService.create(createConfigurationDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateConfigurationDto: UpdateConfigurationDto,
  ): Promise<Configuration> {
    return this.configurationService.update(id, updateConfigurationDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.configurationService.remove(id);
  }
}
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
import { AppUserService } from './app-user.service';
import { AppUser } from './app-user.entity';
import { CreateAppUserDto } from './dto/create-app-user.dto';
import { UpdateAppUserDto } from './dto/update-app-user.dto';

@Controller('app-user')
export class AppUserController {
  constructor(private readonly appUserService: AppUserService) {}

  @Get()
  async findAll(): Promise<AppUser[]> {
    return this.appUserService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<AppUser> {
    return this.appUserService.findOne(id);
  }

  @Post()
  async create(@Body() createAppUserDto: CreateAppUserDto): Promise<AppUser> {
    return this.appUserService.create(createAppUserDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAppUserDto: UpdateAppUserDto,
  ): Promise<AppUser> {
    return this.appUserService.update(id, updateAppUserDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.appUserService.remove(id);
  }
}
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { v4 as uuidv4 } from 'uuid';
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

  // ===== Загрузка фото =====
  @Post('upload-photo')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: join(
          __dirname,
          '..',
          '..',
          '..',
          'frontend',
          'public',
          'assets',
          'image',
        ),
        filename: (_req, file, cb) => {
          const ext = extname(file.originalname).toLowerCase() || '.jpg';
          cb(null, `${uuidv4()}${ext}`);
        },
      }),
      limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.match(/\/(jpg|jpeg|png|gif|webp)$/)) {
          return cb(new BadRequestException('Разрешены только изображения'), false);
        }
        cb(null, true);
      },
    }),
  )
  async uploadPhoto(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Файл не загружен');
    }
    return { path: `/assets/image/${file.filename}` };
  }
}
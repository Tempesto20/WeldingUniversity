import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AppUser } from './app-user.entity';
import { CreateAppUserDto } from './dto/create-app-user.dto';
import { UpdateAppUserDto } from './dto/update-app-user.dto';
import { EmployeeService } from '../employee/employee.service';

@Injectable()
export class AppUserService {
  constructor(
    @InjectRepository(AppUser)
    private appUserRepository: Repository<AppUser>,
    private readonly employeeService: EmployeeService,
  ) {}

  async findAll(): Promise<AppUser[]> {
    return this.appUserRepository.find({
      order: { userId: 'ASC' },
      relations: { employee: true },
    });
  }

  async findOne(id: number): Promise<AppUser> {
    const user = await this.appUserRepository.findOne({
      where: { userId: id },
      relations: { employee: true },
    });

    if (!user) {
      throw new NotFoundException(`Пользователь с ID ${id} не найден`);
    }

    return user;
  }

  async create(createAppUserDto: CreateAppUserDto): Promise<AppUser> {
    const existing = await this.appUserRepository.findOne({
      where: { login: createAppUserDto.login },
    });

    if (existing) {
      throw new ConflictException(
        `Пользователь с логином "${createAppUserDto.login}" уже существует`,
      );
    }

    if (createAppUserDto.employeeId !== undefined && createAppUserDto.employeeId !== null) {
      await this.employeeService.findOne(createAppUserDto.employeeId);
    }

    const user = this.appUserRepository.create({
      login: createAppUserDto.login,
      password: createAppUserDto.password,
      fullName: createAppUserDto.fullName,
      role: createAppUserDto.role,
      employeeId: createAppUserDto.employeeId ?? null,
      isActive: createAppUserDto.isActive ?? true,
    });

    return this.appUserRepository.save(user);
  }

  async update(id: number, updateAppUserDto: UpdateAppUserDto): Promise<AppUser> {
    const user = await this.findOne(id);

    if (updateAppUserDto.login !== undefined) {
      const existing = await this.appUserRepository.findOne({
        where: { login: updateAppUserDto.login },
      });

      if (existing && existing.userId !== id) {
        throw new ConflictException(
          `Пользователь с логином "${updateAppUserDto.login}" уже существует`,
        );
      }

      user.login = updateAppUserDto.login;
    }

    if (updateAppUserDto.employeeId !== undefined && updateAppUserDto.employeeId !== null) {
      await this.employeeService.findOne(updateAppUserDto.employeeId);
      user.employeeId = updateAppUserDto.employeeId;
    }

    if (updateAppUserDto.password !== undefined) {
      user.password = updateAppUserDto.password;
    }
    if (updateAppUserDto.fullName !== undefined) {
      user.fullName = updateAppUserDto.fullName;
    }
    if (updateAppUserDto.role !== undefined) {
      user.role = updateAppUserDto.role;
    }
    if (updateAppUserDto.isActive !== undefined) {
      user.isActive = updateAppUserDto.isActive;
    }

    return this.appUserRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.appUserRepository.remove(user);
  }
}
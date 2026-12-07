import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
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

  async findByLogin(login: string): Promise<AppUser | null> {
    return this.appUserRepository.findOne({
      where: { login },
      relations: { employee: true },
    });
  }

  /**
   * Проверяет, что связанный сотрудник существует (если передан).
   */
  private async validateEmployee(
    employeeId: number | null | undefined,
  ): Promise<void> {
    if (employeeId !== undefined && employeeId !== null) {
      await this.employeeService.findOne(employeeId);
    }
  }

  async create(createAppUserDto: CreateAppUserDto): Promise<AppUser> {
    const existing = await this.findByLogin(createAppUserDto.login);
    if (existing) {
      throw new ConflictException(
        `Пользователь с логином "${createAppUserDto.login}" уже существует`,
      );
    }

    // Проверка, что сотрудник существует
    await this.validateEmployee(createAppUserDto.employeeId);

    // Генерация нового ID 
    const maxId = await this.appUserRepository
      .createQueryBuilder('app_user')
      .select('MAX(app_user.userId)', 'max')
      .getRawOne();

    const newId = (maxId?.max ?? 0) + 1;

    const user = this.appUserRepository.create({
      userId: newId,
      login: createAppUserDto.login,
      password: createAppUserDto.password,
      fullName: createAppUserDto.fullName,
      role: createAppUserDto.role,
      employeeId: createAppUserDto.employeeId ?? null,
      isActive: createAppUserDto.isActive ?? true,
    });

    return this.appUserRepository.save(user);
  }

  async update(
    id: number,
    updateAppUserDto: UpdateAppUserDto,
  ): Promise<AppUser> {
    const user = await this.findOne(id);

    if (updateAppUserDto.login !== undefined) {
      const existing = await this.findByLogin(updateAppUserDto.login);
      if (existing && existing.userId !== id) {
        throw new ConflictException(
          `Пользователь с логином "${updateAppUserDto.login}" уже существует`,
        );
      }
      user.login = updateAppUserDto.login;
    }

    if (updateAppUserDto.employeeId !== undefined) {
      await this.validateEmployee(updateAppUserDto.employeeId);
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

    user.updatedAt = new Date();

    return this.appUserRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);

    try {
      await this.appUserRepository.remove(user);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить пользователя: на него ссылаются другие записи',
      );
    }
  }
}
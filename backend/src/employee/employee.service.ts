import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employee } from './employee.entity';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { PositionService } from '../position/position.service';

@Injectable()
export class EmployeeService {
  constructor(
    @InjectRepository(Employee)
    private employeeRepository: Repository<Employee>,
    private readonly positionService: PositionService,
  ) {}

  async findAll(): Promise<Employee[]> {
    console.log('[EmployeeService] findAll');
    return this.employeeRepository.find({
      order: { employeeId: 'ASC' },
      relations: { position: true },
    });
  }

  async findOne(id: number): Promise<Employee> {
    console.log('[EmployeeService] findOne', id);
    const employee = await this.employeeRepository.findOne({
      where: { employeeId: id },
      relations: { position: true },
    });

    if (!employee) {
      throw new NotFoundException(`Сотрудник с ID ${id} не найден`);
    }

    return employee;
  }

  async create(createEmployeeDto: CreateEmployeeDto): Promise<Employee> {
    console.log('[EmployeeService] create', createEmployeeDto);
    await this.positionService.findOne(createEmployeeDto.positionId);

    const employee = this.employeeRepository.create({
      fullName: createEmployeeDto.fullName,
      positionId: createEmployeeDto.positionId,
    });

    const saved = await this.employeeRepository.save(employee);
    console.log('[EmployeeService] create saved:', saved);

    const result = await this.findOne(saved.employeeId);
    console.log('[EmployeeService] create result:', result);
    return result;
  }

  async update(
    id: number,
    updateEmployeeDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    console.log('[EmployeeService] update START', { id, updateEmployeeDto });

    const employee = await this.findOne(id);
    console.log('[EmployeeService] update found:', employee);

    const patch: Partial<Employee> = {};

    if (updateEmployeeDto.positionId !== undefined) {
      const newPositionId = Number(updateEmployeeDto.positionId);
      console.log('[EmployeeService] update positionId →', newPositionId);
      await this.positionService.findOne(newPositionId);
      employee.positionId = newPositionId;
      patch.positionId = newPositionId;
    }
    if (updateEmployeeDto.fullName !== undefined) {
      employee.fullName = updateEmployeeDto.fullName;
      patch.fullName = updateEmployeeDto.fullName;
    }

    await this.employeeRepository.save(employee);

    // Явный UPDATE, чтобы гарантировать запись изменений
    if (Object.keys(patch).length > 0) {
      await this.employeeRepository.update(id, patch);
      console.log('[EmployeeService] explicit update done:', patch);
    }

    const result = await this.employeeRepository
      .createQueryBuilder('employee')
      .leftJoinAndSelect('employee.position', 'position')
      .where('employee.employeeId = :id', { id })
      .getOneOrFail();

    console.log('[EmployeeService] update result:', result);
    return result;
  }

  async remove(id: number): Promise<void> {
    console.log('[EmployeeService] remove', id);
    const employee = await this.findOne(id);

    try {
      await this.employeeRepository.remove(employee);
    } catch (error) {
      throw new BadRequestException(
        'Невозможно удалить сотрудника: на него ссылаются другие записи',
      );
    }
  }
}
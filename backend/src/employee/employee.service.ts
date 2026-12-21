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
    return this.employeeRepository.find({
      order: { employeeId: 'ASC' },
      relations: { position: true },
    });
  }

  async findOne(id: number): Promise<Employee> {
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
    await this.positionService.findOne(createEmployeeDto.positionId);

    const employee = this.employeeRepository.create({
      fullName: createEmployeeDto.fullName,
      positionId: createEmployeeDto.positionId,
    });

    return this.employeeRepository.save(employee);
  }

  async update(
    id: number,
    updateEmployeeDto: UpdateEmployeeDto,
  ): Promise<Employee> {
    const employee = await this.findOne(id);

    if (updateEmployeeDto.positionId !== undefined) {
      await this.positionService.findOne(updateEmployeeDto.positionId);
      employee.positionId = updateEmployeeDto.positionId;
    }
    if (updateEmployeeDto.fullName !== undefined) {
      employee.fullName = updateEmployeeDto.fullName;
    }

    return this.employeeRepository.save(employee);
  }

  async remove(id: number): Promise<void> {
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
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { UsersService } from '../users/users.service';
import { Role } from '../users/role.enum';

@Injectable()
export class CoursesService {

  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
    private usersService: UsersService,
  ) {}

  async create(title: string, description: string, facultyId: number) {
    const faculty = await this.usersService.findById(facultyId);

    if (!faculty || faculty.role !== Role.FACULTY) {
      throw new NotFoundException('Faculty not found');
    }

    const course = this.courseRepository.create({
      title,
      description,
      faculty,
    });

    return this.courseRepository.save(course);
  }

  findAll() {
    return this.courseRepository.find();
  }
}
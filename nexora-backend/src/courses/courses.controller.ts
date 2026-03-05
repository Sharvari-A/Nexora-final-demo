import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/roles.decorator';
import { Role } from '../users/role.enum';
import { RolesGuard } from '../auth/roles.guard';

@Controller('courses')
export class CoursesController {

  constructor(private readonly coursesService: CoursesService) {}

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles(Role.ADMIN)
  @Post()
  create(@Body() body: { title: string; description: string; facultyId: number }) {
    return this.coursesService.create(
      body.title,
      body.description,
      body.facultyId,
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Get()
  findAll() {
    return this.coursesService.findAll();
  }
}
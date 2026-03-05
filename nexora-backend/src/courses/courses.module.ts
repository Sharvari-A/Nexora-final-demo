import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesService } from './courses.service';
import { CoursesController } from './courses.controller';
import { Course } from './course.entity';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Course]),
    UsersModule,   // 👈 THIS LINE IS IMPORTANT
  ],
  controllers: [CoursesController],
  providers: [CoursesService],
})
export class CoursesModule {}
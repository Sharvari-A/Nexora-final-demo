import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userData: Partial<User>) {

  if (!userData.password) {
    throw new Error('Password is required');
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(userData.password, salt);

  const user = this.userRepository.create({
    ...userData,
    password: hashedPassword,
  });

  return this.userRepository.save(user);
}

  findAll() {
    return this.userRepository.find();
  }

  async findByEmail(email: string) {
  return this.userRepository.findOne({ where: { email } });
  
}
  async findById(id: number) {
  return this.userRepository.findOne({ where: { id } });
}
}
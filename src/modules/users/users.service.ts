import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  // CREATE USER
  async create(dto: CreateUserDto): Promise<User> {
    const user = this.userRepo.create({
      email: dto.email,
      password: dto.password, // (hash in real auth layer)
      role: UserRole.USER,
    });

    return this.userRepo.save(user);
  }

  // GET ALL USERS
  findAll(): Promise<User[]> {
    return this.userRepo.find();
  }

  // FIND BY ID
  findById(id: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { id },
    });
  }

  // FIND BY EMAIL (used in auth)
  findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { email },
      select: ['id', 'email', 'password', 'role'],
    });
  }

  // UPDATE USER
  async update(id: string, dto: UpdateUserDto): Promise<User | null> {
    await this.userRepo.update(id, dto);
    return this.findById(id);
  }

  // DELETE USER (soft delete if enabled)
  remove(id: string) {
    return this.userRepo.softDelete(id);
  }
}
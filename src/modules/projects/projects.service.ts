import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';

import { Project, ProjectStatus, ProjectType } from './entities/project.entity';


import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepo: Repository<Project>,
  ) {}

  // CREATE PROJECT (linked to user)
  async create(dto: CreateProjectDto, user: User): Promise<Project> {
    const project = this.projectRepo.create({
      title: dto.title,
      description: dto.description,
      type: dto.type ?? ProjectType.WEBSITE,
      status: ProjectStatus.DRAFT,

      // relation
      owner: user,
      ownerId: user.id,
    });

    return this.projectRepo.save(project);
  }

  // GET ALL PROJECTS
  findAll(): Promise<Project[]> {
    return this.projectRepo.find({
      relations: ['owner'],
    });
  }

  // GET PROJECT BY ID
  findById(id: string): Promise<Project | null> {
    return this.projectRepo.findOne({
      where: { id },
      relations: ['owner'],
    });
  }

  // GET PROJECTS BY USER
  findByUser(userId: string): Promise<Project[]> {
    return this.projectRepo.find({
      where: { ownerId: userId },
    });
  }

  // UPDATE PROJECT
  async update(id: string, dto: UpdateProjectDto): Promise<Project | null> {
    await this.projectRepo.update(id, dto);
    return this.findById(id);
  }

  // DELETE PROJECT (soft delete)
  remove(id: string) {
    return this.projectRepo.softDelete(id);
  }
}
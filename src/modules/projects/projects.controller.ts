import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  UseGuards,
  ParseUUIDPipe,
  Req,
} from '@nestjs/common';

import { ProjectsService } from './projects.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { OwnershipGuard } from '../../common/guards/ownership.guard';

import { Roles } from '../../common/decorators/roles.decorator';
import { Owner } from '../../common/decorators/owner.decorator';

import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  // CREATE PROJECT (logged-in user)
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateProjectDto, @Req() req: any) {
    return this.projectsService.create(dto, req.user);
  }

  // GET ALL PROJECTS (ADMIN ONLY)
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  findAll() {
    return this.projectsService.findAll();
  }

  // GET ONE PROJECT (OWNER OR ADMIN)
  @Get(':id')
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @Owner('id')
  findOne(@Param('id', ParseUUIDPipe) id: string, @Req() req: any) {
    return this.projectsService.findById(id);
  }

  // GET MY PROJECTS (OWNER BASED ACCESS - NO NEED FOR OwnershipGuard)
  @Get('my/projects')
  @UseGuards(JwtAuthGuard)
  myProjects(@Req() req: any) {
    return this.projectsService.findByUser(req.user.id);
  }

  // UPDATE PROJECT (OWNER OR ADMIN)
  @Patch(':id')
  @UseGuards(JwtAuthGuard, OwnershipGuard)
  @Owner('id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProjectDto,
  ) {
    return this.projectsService.update(id, dto);
  }

  // DELETE PROJECT (ADMIN ONLY)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.projectsService.remove(id);
  }
}
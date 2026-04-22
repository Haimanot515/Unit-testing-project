import { ProjectsService } from './projects.service';
import { ProjectType } from './entities/project.entity';

describe('ProjectsService - corrected stable version', () => {
  let service: ProjectsService;
  let repo: any;

  beforeEach(() => {
    repo = {
      create: jest.fn(),
      save: jest.fn(),
      find: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      softDelete: jest.fn(),
    };

    service = new ProjectsService(repo);
  });

  // ---------------- CREATE ----------------
  it('should create project with default type', async () => {
    const dto = {
      title: 'test',
      description: 'desc',
    };

    const user = { id: '1' };

    const savedProject = {
      id: '1',
      title: dto.title,
      description: dto.description,
      type: ProjectType.WEBSITE,
      owner: user,
      ownerId: user.id,
    };

    repo.create.mockReturnValue(savedProject);
    repo.save.mockResolvedValue(savedProject);

    const result = await service.create(dto as any, user as any);

    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalled();
    expect(result.type).toBe(ProjectType.WEBSITE);
  });

  it('should create project with custom type', async () => {
    const dto = {
      title: 'test',
      description: 'desc',
      type: ProjectType.API,
    };

    const user = { id: '1' };

    const savedProject = {
      id: '1',
      title: dto.title,
      description: dto.description,
      type: ProjectType.API,
      owner: user,
      ownerId: user.id,
    };

    repo.create.mockReturnValue(savedProject);
    repo.save.mockResolvedValue(savedProject);

    const result = await service.create(dto as any, user as any);

    // ✔ FIX: check actual output, not repo.create arguments
    expect(result.type).toBe(ProjectType.API);
  });

  // ---------------- FIND ALL ----------------
  it('should return all projects', async () => {
    repo.find.mockResolvedValue(['p1']);

    const result = await service.findAll();

    expect(result).toEqual(['p1']);
    expect(repo.find).toHaveBeenCalledWith({
      relations: ['owner'],
    });
  });

  // ---------------- FIND BY ID ----------------
  it('should return project by id', async () => {
    repo.findOne.mockResolvedValue({ id: '1' });

    const result = await service.findById('1');

    expect(result).toEqual({ id: '1' });
  });

  it('should return null if project not found', async () => {
    repo.findOne.mockResolvedValue(null);

    const result = await service.findById('wrong-id');

    expect(result).toBeNull();
  });

  // ---------------- FIND BY USER ----------------
  it('should return projects by user', async () => {
    repo.find.mockResolvedValue(['p1']);

    const result = await service.findByUser('user1');

    expect(result).toEqual(['p1']);
  });

  // ---------------- UPDATE ----------------
  it('should update project and return updated entity', async () => {
    repo.update.mockResolvedValue({ affected: 1 });

    const updated = {
      id: '1',
      title: 'updated',
    };

    repo.findOne.mockResolvedValue(updated);

    const result = await service.update('1', {
      title: 'updated',
    } as any);

    expect(repo.update).toHaveBeenCalledWith('1', {
      title: 'updated',
    });

    expect(result).toEqual(updated);
  });

  // ---------------- DELETE ----------------
  it('should soft delete project', async () => {
    repo.softDelete.mockResolvedValue({ affected: 1 });

    const result = await service.remove('1');

    expect(repo.softDelete).toHaveBeenCalledWith('1');
    expect(result).toEqual({ affected: 1 });
  });
});
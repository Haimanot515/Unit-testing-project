import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';

describe('ProjectsController', () => {
  let controller: ProjectsController;
  let service: ProjectsService;

  beforeEach(() => {
    service = {
      create: jest.fn(),
      findAll: jest.fn(),
      findById: jest.fn(),
      findByUser: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    } as any;

    controller = new ProjectsController(service);
  });

  // 1. CREATE PROJECT
  it('should create project', () => {
    const dto = { name: 'test project' };
    const user = { id: '1' };

    (service.create as jest.Mock).mockReturnValue('created');

    expect(controller.create(dto as any, { user })).toBe('created');
  });

  // 2. GET ALL PROJECTS (admin)
  it('should return all projects', () => {
    (service.findAll as jest.Mock).mockReturnValue(['p1']);

    expect(controller.findAll()).toEqual(['p1']);
  });

  // 3. GET PROJECT BY ID (ownership/admin)
  it('should return project by id', () => {
    (service.findById as jest.Mock).mockReturnValue({ id: '1' });

    expect(controller.findOne('1', {} as any)).toEqual({ id: '1' });
  });

  // 4. GET MY PROJECTS
  it('should return user projects', () => {
    const req = { user: { id: 'user1' } };

    (service.findByUser as jest.Mock).mockReturnValue(['p1']);

    expect(controller.myProjects(req)).toEqual(['p1']);
  });

  // 5. UPDATE PROJECT
  it('should update project', () => {
    const dto = { name: 'updated' };

    (service.update as jest.Mock).mockReturnValue('updated');

    expect(controller.update('1', dto as any)).toBe('updated');
  });

  // 6. DELETE PROJECT
  it('should delete project', () => {
    (service.remove as jest.Mock).mockReturnValue('deleted');

    expect(controller.remove('1')).toBe('deleted');
  });
});
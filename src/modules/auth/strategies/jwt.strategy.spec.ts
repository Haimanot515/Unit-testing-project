import { JwtStrategy } from './jwt.strategy';
import { UnauthorizedException } from '@nestjs/common';

describe('JwtStrategy - fixed correct behavior', () => {
  let strategy: JwtStrategy;

  const mockUsersService = {
    findById: jest.fn(),
  };

  const mockConfigService = {
    get: jest.fn().mockReturnValue('test-secret'),
  };

  beforeEach(() => {
    strategy = new JwtStrategy(
      mockConfigService as any,
      mockUsersService as any,
    );

    jest.clearAllMocks();
  });

  // ---------------- SUCCESS CASE ----------------
  it('should validate valid user', async () => {
    const payload = {
      sub: 'user1',
      email: 'test@test.com',
      role: 'user',
    };

    mockUsersService.findById.mockResolvedValue({
      id: 'user1',
      email: 'test@test.com',
      role: 'user',
    });

    const result = await strategy.validate(payload);

    expect(result).toEqual({
      id: 'user1',
      email: 'test@test.com',
      role: 'user',
    });
  });

  // ---------------- USER NOT FOUND ----------------
  it('should throw if user does not exist', async () => {
    const payload = {
      sub: 'wrong',
      email: 'test@test.com',
      role: 'user',
    };

    mockUsersService.findById.mockResolvedValue(null);

    await expect(strategy.validate(payload))
      .rejects
      .toThrow('User no longer exists');
  });

  // ---------------- ROLE CHANGED ----------------
  it('should throw if role changed', async () => {
    const payload = {
      sub: 'user1',
      email: 'test@test.com',
      role: 'admin',
    };

    mockUsersService.findById.mockResolvedValue({
      id: 'user1',
      email: 'test@test.com',
      role: 'user',
    });

    await expect(strategy.validate(payload))
      .rejects
      .toThrow('Role has changed');
  });

  // ---------------- INVALID PAYLOAD ----------------
  it('should throw for invalid payload', async () => {
    const payload = {} as any;

    mockUsersService.findById.mockResolvedValue(null);

    await expect(strategy.validate(payload))
      .rejects
      .toThrow('User no longer exists');
  });
});
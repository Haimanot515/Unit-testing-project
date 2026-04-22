import { RolesGuard } from './roles.guard';
import { Reflector } from '@nestjs/core';
import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';

describe('RolesGuard - 100% coverage', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  const createContext = (user: any) =>
    ({
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
      getHandler: jest.fn(),
      getClass: jest.fn(),
    } as unknown as ExecutionContext);

  beforeEach(() => {
    reflector = {
      getAllAndOverride: jest.fn(),
    } as any;

    guard = new RolesGuard(reflector);
  });

  // 1. No roles defined → allow
  it('should allow when no roles are defined (empty array)', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue([]);

    const ctx = createContext({
      id: '1',
      email: 'test@mail.com',
      role: 'user',
    });

    expect(guard.canActivate(ctx)).toBe(true);
  });

  // 2. Undefined roles (IMPORTANT missing branch)
  it('should allow when reflector returns undefined roles', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue(undefined);

    const ctx = createContext({
      id: '1',
      email: 'test@mail.com',
      role: 'user',
    });

    expect(guard.canActivate(ctx)).toBe(true);
  });

  // 3. No user → Unauthorized
  it('should throw UnauthorizedException if user is missing', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue(['user']);

    const ctx = createContext(null);

    expect(() => guard.canActivate(ctx)).toThrow(UnauthorizedException);
  });

  // 4. User has no role → Forbidden
  it('should throw ForbiddenException if user has no role', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue(['user']);

    const ctx = createContext({
      id: '1',
      email: 'test@mail.com',
      role: '',
    });

    expect(() => guard.canActivate(ctx)).toThrow(ForbiddenException);
  });

  // 5. Admin override → allow
  it('should allow admin regardless of roles', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue(['user']);

    const ctx = createContext({
      id: '1',
      email: 'test@mail.com',
      role: 'admin',
    });

    expect(guard.canActivate(ctx)).toBe(true);
  });

  // 6. Role mismatch → Forbidden
  it('should throw ForbiddenException if role does not match', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue(['manager']);

    const ctx = createContext({
      id: '1',
      email: 'test@mail.com',
      role: 'user',
    });

    expect(() => guard.canActivate(ctx)).toThrow(ForbiddenException);
  });

  // 7. Role match → allow
  it('should allow when user has required role', () => {
    (reflector.getAllAndOverride as jest.Mock).mockReturnValue(['user']);

    const ctx = createContext({
      id: '1',
      email: 'test@mail.com',
      role: 'user',
    });

    expect(guard.canActivate(ctx)).toBe(true);
  });
});
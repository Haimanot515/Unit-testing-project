import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { OWNER_KEY } from '../decorators/owner.decorator';

@Injectable()
export class OwnershipGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const paramKey = this.reflector.getAllAndOverride<string>(
      OWNER_KEY,
      [ctx.getHandler(), ctx.getClass()],
    );

    // if no ownership metadata → allow
    if (!paramKey) return true;

    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    const params = request.params;

    const resourceId = params[paramKey]; // STRING (UUID)

    // admin override
    if (user?.role === 'admin') return true;

    // owner check (UUID comparison)
    if (user?.id === resourceId) return true;

    throw new ForbiddenException('Not your resource');
  }
}
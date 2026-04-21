import { SetMetadata } from '@nestjs/common';

export const OWNER_KEY = 'owner';

/**
 * paramKey = route param name (e.g. 'id')
 */
export const Owner = (paramKey: string) =>
  SetMetadata(OWNER_KEY, paramKey);
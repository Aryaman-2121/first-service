import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Extract tenant context from headers or request
    const tenantId = req.headers['x-tenant-id'] as string;
    if (tenantId) {
      req['tenant'] = { id: tenantId };
    }
    next();
  }
}

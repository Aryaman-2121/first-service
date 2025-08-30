/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Tenant Context Guard - Multi-tenant isolation
 * Service: taxonomy (3201)
 */

import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { TenantService } from '../services/tenant.service';
import { Logger } from '@nestjs/common';

@Injectable()
export class TenantGuard implements CanActivate {
  private readonly logger = new Logger(TenantGuard.name);

  constructor(private readonly tenantService: TenantService) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    return this.validateTenantAccess(context);
  }

  private async validateTenantAccess(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.tenantId) {
      this.logger.warn('No tenant context found in authenticated user');
      throw new ForbiddenException('Tenant context required');
    }

    try {
      // Validate tenant is active and user has access
      const tenantAccess = await this.tenantService.validateTenantAccess(
        user.tenantId,
        user.id
      );

      if (!tenantAccess.hasAccess) {
        this.logger.warn(`Tenant access denied: ${user.id} -> ${user.tenantId}`);
        throw new ForbiddenException('Insufficient tenant permissions');
      }

      // Attach tenant context to request
      request.tenant = {
        id: user.tenantId,
        name: tenantAccess.tenantName,
        plan: tenantAccess.plan,
        features: tenantAccess.features,
      };

      return true;
    } catch (error) {
      this.logger.error('Tenant validation failed:', error.message);
      throw new ForbiddenException('Invalid tenant access');
    }
  }
}

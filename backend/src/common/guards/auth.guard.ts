/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Authentication Guard - Integrates with auth:3100
 * Service: taxonomy (3201)
 */

import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { AuthAdapter } from '../adapters/auth.adapter';
import { Logger } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly logger = new Logger(AuthGuard.name);

  constructor(private readonly authAdapter: AuthAdapter) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    return this.validateRequest(context);
  }

  private async validateRequest(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      this.logger.warn('Missing or invalid authorization header');
      throw new UnauthorizedException('Valid authentication token required');
    }

    const token = authHeader.substring(7); // Remove 'Bearer '

    try {
      // Golden Rule #1: All authentication via auth:3100
      const authResult = await this.authAdapter.validateToken(token);
      
      // Attach user context to request
      request.user = authResult;
      request.correlationId = request.headers['x-correlation-id'] || 
        `txm-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

      return true;
    } catch (error) {
      this.logger.error('Token validation failed:', error.message);
      throw new UnauthorizedException('Invalid authentication token');
    }
  }
}

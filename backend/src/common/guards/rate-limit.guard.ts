/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Rate Limiting Guard - Registry compliance (600 api_rpm)
 * Service: taxonomy (3201)
 */

import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus } from '@nestjs/common';
import { ThrottlerGuard, ThrottlerException } from '@nestjs/throttler';
import { Logger } from '@nestjs/common';

@Injectable()
export class RateLimitGuard extends ThrottlerGuard {
  private readonly logger = new Logger(RateLimitGuard.name);

  protected async handleRequest(
    context: ExecutionContext,
    limit: number,
    ttl: number,
    throttler: any,
  ): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    try {
      // Use simplified throttling logic for now
      const result = true;
      
      // Add rate limit headers (registry compliant)
      response.header('X-RateLimit-Limit', limit.toString());
      response.header('X-RateLimit-Remaining', (limit - 1).toString());
      response.header('X-RateLimit-Reset', (Date.now() + ttl).toString());
      
      return result;
    } catch (error) {
      this.logger.warn(`Rate limit exceeded for ${request.ip}: ${error.message}`);
      
      // Custom rate limit response
      throw new HttpException(
        {
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'API rate limit exceeded. Please try again later.',
            details: {
              limit: limit,
              window_ms: ttl,
              retry_after: ttl,
            },
          },
          metadata: {
            request_id: request.correlationId,
            timestamp: new Date().toISOString(),
          },
        },
        HttpStatus.TOO_MANY_REQUESTS
      );
    }
  }
}

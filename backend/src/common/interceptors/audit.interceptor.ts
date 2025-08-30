/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Audit Interceptor - Golden Rule #2 compliance
 * Service: taxonomy (3201)
 */

import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { AuditAdapter } from '../adapters/audit.adapter';
import { Logger } from '@nestjs/common';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AuditInterceptor.name);

  constructor(private readonly auditAdapter: AuditAdapter) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();
    const startTime = Date.now();

    // Extract request context
    const {
      method,
      url,
      body,
      params,
      query,
      user,
      tenant,
      ip,
      headers,
      correlationId,
    } = request;

    const auditContext = {
      method,
      url,
      user_id: user?.id,
      tenant_id: tenant?.id,
      ip_address: ip,
      user_agent: headers['user-agent'],
      correlation_id: correlationId,
      service: 'taxonomy',
      port: 3201,
    };

    return next.handle().pipe(
      tap(async (responseData) => {
        const duration = Date.now() - startTime;
        
        // Golden Rule #2: All operations audited via audit:3101
        try {
          await this.auditAdapter.logOperation({
            tenant_id: tenant?.id,
            user_id: user?.id,
            action: this.getActionFromMethod(method, url),
            resource_type: this.getResourceFromUrl(url),
            resource_id: params?.id || null,
            old_data: method === 'PUT' ? {} : null, // Would come from service layer
            new_data: method !== 'GET' ? { request: body, response: responseData } : null,
            metadata: {
              ...auditContext,
              duration_ms: duration,
              status_code: response.statusCode,
              success: true,
            },
            ip_address: ip,
            user_agent: headers['user-agent'],
            correlation_id: correlationId,
          });
        } catch (auditError) {
          this.logger.error('Audit logging failed:', auditError);
          // Don't fail the request if audit fails, but log the error
        }
      }),
      catchError(async (error) => {
        const duration = Date.now() - startTime;
        
        // Audit failed operations
        try {
          await this.auditAdapter.logOperation({
            tenant_id: tenant?.id,
            user_id: user?.id,
            action: this.getActionFromMethod(method, url),
            resource_type: this.getResourceFromUrl(url),
            resource_id: params?.id || null,
            old_data: null,
            new_data: { request: body, error: error.message },
            metadata: {
              ...auditContext,
              duration_ms: duration,
              status_code: error.status || 500,
              success: false,
              error_type: error.constructor.name,
            },
            ip_address: ip,
            user_agent: headers['user-agent'],
            correlation_id: correlationId,
          });
        } catch (auditError) {
          this.logger.error('Audit logging failed for error case:', auditError);
        }

        throw error;
      })
    );
  }

  private getActionFromMethod(method: string, url: string): string {
    const resource = this.getResourceFromUrl(url);
    switch (method) {
      case 'GET': return `read_${resource}`;
      case 'POST': return `create_${resource}`;
      case 'PUT': return `update_${resource}`;
      case 'DELETE': return `delete_${resource}`;
      default: return `unknown_${resource}`;
    }
  }

  private getResourceFromUrl(url: string): string {
    // Extract resource from URL pattern
    if (url.includes('/taxonomy/categories')) return 'categories';
    if (url.includes('/taxonomy/tag')) return 'tag';
    if (url.includes('/taxonomy/create')) return 'taxonomy';
    if (url.includes('/taxonomy/search')) return 'search';
    if (url.includes('/taxonomy/')) return 'taxonomy';
    return 'unknown';
  }
}

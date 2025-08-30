/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Audit Service Adapter - Golden Rule #2
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import { AuditLogRequest } from '../interfaces/audit.interface';

@Injectable()
export class AuditAdapter {
  private readonly logger = new Logger(AuditAdapter.name);
  private readonly client: AxiosInstance;
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    // Golden Rule #2: All audit operations via audit:3101
    this.baseUrl = this.configService.get('AUDIT_SERVICE_URL', 'http://localhost:3101');
    
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 3000,
      headers: {
        'Content-Type': 'application/json',
        'X-Service-Name': 'taxonomy',
        'X-Service-Port': '3201',
      },
    });

    // Error handling - non-blocking audit
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        this.logger.warn('Audit service error (non-blocking):', {
          status: error.response?.status,
          message: error.response?.data?.message || error.message,
        });
        return Promise.resolve({ data: { success: false } });
      }
    );
  }

  async logOperation(auditData: AuditLogRequest): Promise<void> {
    try {
      await this.client.post('/v1/audit/entries', {
        tenant_id: auditData.tenant_id,
        user_id: auditData.user_id,
        service: 'taxonomy',
        action: auditData.action,
        resource: auditData.resource_type,
        resource_id: auditData.resource_id,
        old_data: auditData.old_data,
        new_data: auditData.new_data,
        metadata: {
          ...auditData.metadata,
          service: 'taxonomy',
          port: 3201,
        },
        ip_address: auditData.ip_address,
        user_agent: auditData.user_agent,
        correlation_id: auditData.correlation_id,
      });
    } catch (error) {
      // Non-blocking audit failure
      this.logger.warn('Failed to log audit entry:', error.message);
    }
  }

  async logBulkOperations(auditEntries: AuditLogRequest[]): Promise<void> {
    try {
      await this.client.post('/v1/audit/entries/bulk', {
        entries: auditEntries.map(entry => ({
          tenant_id: entry.tenant_id,
          user_id: entry.user_id,
          service: 'taxonomy',
          action: entry.action,
          resource: entry.resource_type,
          resource_id: entry.resource_id,
          old_data: entry.old_data,
          new_data: entry.new_data,
          metadata: {
            ...entry.metadata,
            service: 'taxonomy',
            port: 3201,
          },
          ip_address: entry.ip_address,
          user_agent: entry.user_agent,
          correlation_id: entry.correlation_id,
        })),
      });
    } catch (error) {
      this.logger.warn('Failed to log bulk audit entries:', error.message);
    }
  }
}

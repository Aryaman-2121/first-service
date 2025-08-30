/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Authentication Service Adapter - Golden Rule #1
 * Service: taxonomy (3201)
 */

import { Injectable, Logger, HttpException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';
import { UserContext } from '../interfaces/auth.interface';

@Injectable()
export class AuthAdapter {
  private readonly logger = new Logger(AuthAdapter.name);
  private readonly client: AxiosInstance;
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    // Golden Rule #1: All authentication via auth:3100
    this.baseUrl = this.configService.get('AUTH_SERVICE_URL', 'http://localhost:3100');
    
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json',
        'X-Service-Name': 'taxonomy',
        'X-Service-Port': '3201',
      },
    });

    // Request interceptor for correlation IDs
    this.client.interceptors.request.use((config) => {
      config.headers['X-Correlation-ID'] = `txm-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      return config;
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        this.logger.error('Auth service error:', {
          status: error.response?.status,
          message: error.response?.data?.message || error.message,
          url: error.config?.url,
        });
        throw new HttpException(
          error.response?.data || { message: 'Authentication service unavailable' },
          error.response?.status || 503
        );
      }
    );
  }

  async validateToken(token: string): Promise<UserContext> {
    try {
      const response = await this.client.post('/v1/auth/validate', {
        token,
        service: 'taxonomy',
        required_permissions: ['taxonomy:read', 'taxonomy:write'],
      });

      if (!response.data.success) {
        throw new HttpException('Token validation failed', 401);
      }

      return {
        id: response.data.data.user_id,
        tenantId: response.data.data.tenant_id,
        email: response.data.data.email,
        permissions: response.data.data.permissions || [],
        correlationId: response.headers['x-correlation-id'],
        metadata: response.data.data.metadata || {},
      };
    } catch (error) {
      this.logger.error('Token validation failed:', error.message);
      throw error;
    }
  }

  async validatePermission(
    userId: string,
    tenantId: string,
    resource: string,
    action: string,
  ): Promise<boolean> {
    try {
      const response = await this.client.post('/v1/auth/permissions/validate', {
        user_id: userId,
        tenant_id: tenantId,
        resource,
        action,
      });

      return response.data.success && response.data.data.authorized;
    } catch (error) {
      this.logger.error('Permission validation failed:', error.message);
      return false;
    }
  }
}

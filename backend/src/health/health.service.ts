/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Health Check Service
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  async getHealth() {
    const checks = await Promise.allSettled([
      this.checkDatabase(),
      this.checkDependencies(),
    ]);

    const dbCheck = checks[0];
    const depsCheck = checks[1];

    const status = dbCheck.status === 'fulfilled' && depsCheck.status === 'fulfilled'
      ? 'healthy'
      : 'degraded';

    return {
      status,
      service: 'taxonomy',
      port: 3201,
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      checks: {
        database: dbCheck.status === 'fulfilled' ? 'healthy' : 'unhealthy',
        dependencies: depsCheck.status === 'fulfilled' ? 'healthy' : 'unhealthy',
      },
      uptime: process.uptime(),
      memory: process.memoryUsage(),
    };
  }

  private async checkDatabase(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      this.logger.error('Database health check failed:', error);
      return false;
    }
  }

  private async checkDependencies(): Promise<boolean> {
    // Check critical dependencies
    const dependencies = [
      { name: 'auth', url: this.configService.get('AUTH_SERVICE_URL') },
      { name: 'audit', url: this.configService.get('AUDIT_SERVICE_URL') },
      { name: 'masterdata', url: this.configService.get('MASTERDATA_SERVICE_URL') },
    ];

    const results = await Promise.allSettled(
      dependencies.map(async (dep) => {
        try {
          // Simple health check ping with AbortController for timeout
          const controller = new AbortController();
          const timeoutId = setTimeout(() => controller.abort(), 2000);
          const response = await fetch(`${dep.url}/health`, { signal: controller.signal });
          clearTimeout(timeoutId);
          return response.ok;
        } catch {
          return false;
        }
      })
    );

    return results.every(result => result.status === 'fulfilled' && result.value === true);
  }
}

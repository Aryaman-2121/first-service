/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Prisma Service - Database connection and RLS
 * Service: taxonomy (3201)
 */

import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor(private configService: ConfigService) {
    super({
      datasources: {
        db: {
          url: configService.get('DATABASE_URL'),
        },
      },
    });
  }

  async onModuleInit() {
    await this.$connect();
    this.logger.log('✅ Database connected successfully');

    // Set up Row Level Security (RLS) session
    await this.setupRLS();
  }

  async onModuleDestroy() {
    await this.$disconnect();
    this.logger.log('📴 Database disconnected');
  }

  private async setupRLS() {
    try {
      // Enable RLS for multi-tenant isolation
      await this.$executeRaw`SET row_security = on`;
      this.logger.log('✅ Row Level Security enabled');
    } catch (error) {
      this.logger.error('Failed to enable RLS:', error);
    }
  }

  async setTenantContext(tenantId: string): Promise<void> {
    try {
      await this.$executeRaw`SELECT set_config('app.current_tenant_id', ${tenantId}, true)`;
    } catch (error) {
      this.logger.error('Failed to set tenant context:', error);
    }
  }
}

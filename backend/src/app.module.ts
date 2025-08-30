/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * All rights reserved.
 * 
 * Service: taxonomy
 * Port: 3201
 * Generated: 2025-08-28T19:00:00Z
 * Template: Eventzr Code Repository Template v1.0
 * 
 * Architecture: NestJS modular with multi-tenant RLS
 * Dependencies: auth (3100), audit (3101), masterdata (3200)
 * Golden Rules: 1,2,3,4,5,6,7,8,9,10,11,12
 */

import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { HealthModule } from './health/health.module';
import { TaxonomyModule } from './modules/taxonomy/taxonomy.module';
import { CategoryModule } from './modules/category/category.module';
import { ClassificationModule } from './modules/classification/classification.module';
import { NamespaceModule } from './modules/namespace/namespace.module';
import { CommonModule } from './common/common.module';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { AuditModule } from './audit/audit.module';
import { TenantMiddleware } from './common/middleware/tenant.middleware';
import { CorrelationMiddleware } from './common/middleware/correlation.middleware';
import { DevController } from './dev.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env.local', '.env'],
    }),
    ThrottlerModule.forRoot([
      {
        name: 'short',
        ttl: 1000, // 1 second
        limit: 10, // 10 requests per second
      },
      {
        name: 'medium',
        ttl: 60000, // 1 minute  
        limit: 600, // 600 requests per minute (registry limit)
      },
      {
        name: 'long',
        ttl: 900000, // 15 minutes
        limit: 5000, // 5000 requests per 15 minutes
      },
    ]),
    DatabaseModule,
    AuthModule,
    AuditModule,
    CommonModule,
    HealthModule,
    NamespaceModule,
    TaxonomyModule,
    CategoryModule,
    ClassificationModule,
  ],
  controllers: [DevController],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CorrelationMiddleware)
      .forRoutes('*');
      
    consumer
      .apply(TenantMiddleware)
      .exclude('/health', '/metrics')
      .forRoutes('*');
  }
}

/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Common Module - Shared services and adapters
 * Service: taxonomy (3201)
 */

import { Module, Global } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthAdapter } from './adapters/auth.adapter';
import { AuditAdapter } from './adapters/audit.adapter';
import { MasterdataAdapter } from './adapters/masterdata.adapter';
import { AILabsAdapter } from './adapters/ailabs.adapter';
import { TenantService } from './services/tenant.service';
import { DatabaseModule } from '../database/database.module';

@Global()
@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
  ],
  providers: [
    AuthAdapter,
    AuditAdapter,
    MasterdataAdapter,
    AILabsAdapter,
    TenantService,
  ],
  exports: [
    AuthAdapter,
    AuditAdapter,
    MasterdataAdapter,
    AILabsAdapter,
    TenantService,
  ],
})
export class CommonModule {}

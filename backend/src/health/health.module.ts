/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Health Module Configuration
 * Service: taxonomy (3201)
 */

import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { HealthService } from './health.service';

@Module({
  controllers: [HealthController],
  providers: [HealthService],
})
export class HealthModule {}

/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Database Module Configuration
 * Service: taxonomy (3201)
 */

import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaService } from './prisma.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [PrismaService],
  exports: [PrismaService],
})
export class DatabaseModule {}

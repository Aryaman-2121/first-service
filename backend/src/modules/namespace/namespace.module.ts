/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Namespace Module Configuration
 * Service: taxonomy (3201)
 */

import { Module } from '@nestjs/common';
import { NamespaceService } from './services/namespace.service';
import { NamespaceRepository } from './repositories/namespace.repository';
import { CommonModule } from '../../common/common.module';

@Module({
  imports: [CommonModule],
  providers: [
    NamespaceService,
    NamespaceRepository,
  ],
  exports: [
    NamespaceService,
    NamespaceRepository,
  ],
})
export class NamespaceModule {}

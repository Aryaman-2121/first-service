/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Classification Module Configuration
 * Service: taxonomy (3201)
 */

import { Module, forwardRef } from '@nestjs/common';
import { ClassificationService } from './services/classification.service';
import { ClassificationRepository } from './repositories/classification.repository';
import { CommonModule } from '../../common/common.module';
import { CategoryModule } from '../category/category.module';

@Module({
  imports: [CommonModule, forwardRef(() => CategoryModule)],
  providers: [
    ClassificationService,
    ClassificationRepository,
  ],
  exports: [
    ClassificationService,
    ClassificationRepository,
  ],
})
export class ClassificationModule {}

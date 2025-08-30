/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Taxonomy Module Configuration
 * Service: taxonomy (3201)
 */

import { Module, forwardRef } from '@nestjs/common';
import { TaxonomyController } from './controllers/taxonomy.controller';
import { TaxonomyService } from './services/taxonomy.service';
import { TaxonomyRepository } from './repositories/taxonomy.repository';
import { CategoryModule } from '../category/category.module';
import { ClassificationModule } from '../classification/classification.module';
import { CommonModule } from '../../common/common.module';

@Module({
  imports: [
    CommonModule,
    forwardRef(() => CategoryModule),
    forwardRef(() => ClassificationModule),
  ],
  controllers: [TaxonomyController],
  providers: [
    TaxonomyService,
    TaxonomyRepository,
  ],
  exports: [
    TaxonomyService,
    TaxonomyRepository,
  ],
})
export class TaxonomyModule {}

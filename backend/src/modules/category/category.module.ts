/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Category Module Configuration
 * Service: taxonomy (3201)
 */

import { Module, forwardRef } from '@nestjs/common';
import { CategoryService } from './services/category.service';
import { CategoryRepository } from './repositories/category.repository';
import { CommonModule } from '../../common/common.module';
import { TaxonomyModule } from '../taxonomy/taxonomy.module';

@Module({
  imports: [CommonModule, forwardRef(() => TaxonomyModule)],
  providers: [
    CategoryService,
    CategoryRepository,
  ],
  exports: [
    CategoryService,
    CategoryRepository,
  ],
})
export class CategoryModule {}

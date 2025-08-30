/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Taxonomy Response DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { CategoryResponse } from '../../category/dto/category-response.dto';
import { TaxonomyStatus } from '../../../common/enums/taxonomy.enum';

export class TaxonomyResponse {
  @ApiProperty({
    description: 'Unique taxonomy identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Tenant identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  tenant_id: string;

  @ApiProperty({
    description: 'Taxonomy namespace',
    example: 'eventzr.core',
  })
  namespace: string;

  @ApiProperty({
    description: 'Entity type',
    example: 'event',
  })
  entity_type: string;

  @ApiProperty({
    description: 'Taxonomy name',
    example: 'Event Categories',
  })
  name: string;

  @ApiProperty({
    description: 'Taxonomy description',
    example: 'Hierarchical categorization for all event types',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Taxonomy status',
    enum: TaxonomyStatus,
    example: TaxonomyStatus.ACTIVE,
  })
  status: TaxonomyStatus;

  @ApiProperty({
    description: 'Additional taxonomy metadata',
    example: { version: '1.0' },
  })
  metadata: Record<string, any>;

  @ApiProperty({
    description: 'Creation timestamp',
    example: '2025-08-28T19:00:00Z',
  })
  created_at: string;

  @ApiProperty({
    description: 'Last update timestamp',
    example: '2025-08-28T19:00:00Z',
  })
  updated_at: string;

  @ApiProperty({
    description: 'Created by user ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    required: false,
  })
  created_by?: string;

  @ApiProperty({
    description: 'Last updated by user ID',
    example: '550e8400-e29b-41d4-a716-446655440000',
    required: false,
  })
  updated_by?: string;

  @ApiProperty({
    description: 'Version number for optimistic locking',
    example: 1,
  })
  version: number;

  @ApiProperty({
    description: 'Associated categories (if included)',
    type: [CategoryResponse],
    required: false,
  })
  categories?: CategoryResponse[];

  @ApiProperty({
    description: 'Total number of categories in this taxonomy',
    example: 15,
    required: false,
  })
  total_categories?: number;
}

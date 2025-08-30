/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Category Response DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';

export class CategoryResponse {
  @ApiProperty({
    description: 'Unique category identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Tenant identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  tenant_id: string;

  @ApiProperty({
    description: 'Parent taxonomy identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  taxonomy_id: string;

  @ApiProperty({
    description: 'Parent category identifier',
    example: '550e8400-e29b-41d4-a716-446655440001',
    required: false,
  })
  parent_id?: string;

  @ApiProperty({
    description: 'Category name',
    example: 'Music Festival',
  })
  name: string;

  @ApiProperty({
    description: 'URL-friendly slug',
    example: 'music-festival',
  })
  slug: string;

  @ApiProperty({
    description: 'Category description',
    example: 'Live music events with multiple performers',
    required: false,
  })
  description?: string;

  @ApiProperty({
    description: 'Hierarchy level (0-based)',
    example: 2,
  })
  level: number;

  @ApiProperty({
    description: 'Full hierarchy path',
    example: 'entertainment.music.festival',
  })
  path: string;

  @ApiProperty({
    description: 'Sort order within parent',
    example: 10,
  })
  sort_order: number;

  @ApiProperty({
    description: 'Whether this category has children',
    example: false,
  })
  is_leaf: boolean;

  @ApiProperty({
    description: 'Category metadata',
    example: { color: '#FF5733', icon: 'music' },
  })
  metadata: Record<string, any>;

  @ApiProperty({
    description: 'Category icon URL',
    example: 'https://cdn.eventzr.com/icons/music.svg',
    required: false,
  })
  icon_url?: string;

  @ApiProperty({
    description: 'Category color code',
    example: '#FF5733',
    required: false,
  })
  color?: string;

  @ApiProperty({
    description: 'Category synonyms for search',
    example: ['concert', 'gig', 'show'],
    type: [String],
  })
  synonyms: string[];

  @ApiProperty({
    description: 'Whether category was AI-generated',
    example: false,
  })
  ai_generated: boolean;

  @ApiProperty({
    description: 'AI confidence score (0-1)',
    example: 0.95,
    required: false,
  })
  confidence_score?: number;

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
    description: 'Usage count (if requested)',
    example: 42,
    required: false,
  })
  usage_count?: number;

  @ApiProperty({
    description: 'Child categories (if included)',
    type: [CategoryResponse],
    required: false,
  })
  children?: CategoryResponse[];
}

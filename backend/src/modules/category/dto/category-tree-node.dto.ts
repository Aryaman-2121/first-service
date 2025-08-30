/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Category Tree Node DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';

export class CategoryTreeNode {
  @ApiProperty({
    description: 'Category identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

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
    description: 'Hierarchy level',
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
    description: 'Category metadata',
    example: { color: '#FF5733', icon: 'music' },
  })
  metadata: Record<string, any>;

  @ApiProperty({
    description: 'Category icon URL',
    required: false,
  })
  icon_url?: string;

  @ApiProperty({
    description: 'Category color code',
    required: false,
  })
  color?: string;

  @ApiProperty({
    description: 'Usage count for this category',
    example: 42,
    required: false,
  })
  usage_count?: number;

  @ApiProperty({
    description: 'Child categories in tree structure',
    type: [CategoryTreeNode],
    required: false,
  })
  children?: CategoryTreeNode[];
}

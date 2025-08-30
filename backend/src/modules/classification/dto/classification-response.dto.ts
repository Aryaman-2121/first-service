/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Classification Response DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { ClassificationStatus, ClassificationSource } from '../../../common/enums/classification.enum';
import { CategoryResponse } from '../../category/dto/category-response.dto';

export class ClassificationResponse {
  @ApiProperty({
    description: 'Classification identifier',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id: string;

  @ApiProperty({
    description: 'Entity type',
    example: 'event',
  })
  entity_type: string;

  @ApiProperty({
    description: 'Entity identifier',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  entity_id: string;

  @ApiProperty({
    description: 'Assigned category',
    type: CategoryResponse,
  })
  category: CategoryResponse;

  @ApiProperty({
    description: 'Classification confidence score',
    example: 0.95,
    minimum: 0,
    maximum: 1,
  })
  confidence_score: number;

  @ApiProperty({
    description: 'How the classification was assigned',
    enum: ClassificationSource,
    example: ClassificationSource.AI,
  })
  assigned_by: ClassificationSource;

  @ApiProperty({
    description: 'Classification context and metadata',
    example: { algorithm: 'bert-v2', features: ['title', 'description'] },
  })
  assignment_context: Record<string, any>;

  @ApiProperty({
    description: 'Current classification status',
    enum: ClassificationStatus,
    example: ClassificationStatus.CONFIRMED,
  })
  status: ClassificationStatus;

  @ApiProperty({
    description: 'Classification expiration date',
    example: '2026-08-28T19:00:00Z',
    required: false,
  })
  expires_at?: string;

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
}

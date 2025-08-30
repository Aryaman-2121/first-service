/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Create Tag DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsUUID, IsOptional, IsObject, ArrayMinSize } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateTagDto {
  @ApiProperty({
    description: 'Entity type to tag',
    example: 'event',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @Transform(({ value }) => value?.trim())
  entity_type: string;

  @ApiProperty({
    description: 'Entity ID to tag',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  entity_id: string;

  @ApiProperty({
    description: 'Category IDs to assign as tags',
    example: ['550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440002'],
    type: [String],
  })
  @IsArray()
  @ArrayMinSize(1)
  @IsUUID(4, { each: true })
  category_ids: string[];

  @ApiProperty({
    description: 'Additional context for the tagging operation',
    example: { source: 'manual', confidence: 1.0 },
    required: false,
  })
  @IsOptional()
  @IsObject()
  @Type(() => Object)
  context?: Record<string, any>;
}

/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Classify Entity DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, IsUUID, IsOptional, IsBoolean, IsObject, ArrayMinSize } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class ClassifyEntityDto {
  @ApiProperty({
    description: 'Entity type to classify',
    example: 'event',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @Transform(({ value }) => value?.trim())
  entity_type: string;

  @ApiProperty({
    description: 'Entity ID to classify',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID()
  entity_id: string;

  @ApiProperty({
    description: 'Category IDs for manual classification',
    example: ['550e8400-e29b-41d4-a716-446655440001'],
    type: [String],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @IsUUID(4, { each: true })
  category_ids?: string[];

  @ApiProperty({
    description: 'Use AI for automatic classification',
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  use_ai?: boolean = false;

  @ApiProperty({
    description: 'Context data for classification',
    example: { title: 'Summer Music Festival', description: 'Outdoor festival with multiple stages' },
    required: false,
  })
  @IsOptional()
  @IsObject()
  @Type(() => Object)
  context?: Record<string, any>;
}

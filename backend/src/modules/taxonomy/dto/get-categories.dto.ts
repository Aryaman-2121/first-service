/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Get Categories Query DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID, IsInt, IsBoolean, Min, Max } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class GetCategoriesDto {
  @ApiProperty({
    description: 'Namespace to filter categories',
    example: 'eventzr.core',
    required: true,
  })
  @IsString()
  @Transform(({ value }) => value?.trim())
  namespace: string;

  @ApiProperty({
    description: 'Entity type to filter categories',
    example: 'event',
    required: true,
  })
  @IsString()
  @Transform(({ value }) => value?.trim())
  entity_type: string;

  @ApiProperty({
    description: 'Parent category ID to filter child categories',
    example: '550e8400-e29b-41d4-a716-446655440000',
    required: false,
  })
  @IsOptional()
  @IsUUID()
  parent_id?: string;

  @ApiProperty({
    description: 'Hierarchy level to filter (0-based)',
    example: 1,
    minimum: 0,
    maximum: 10,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(10)
  @Type(() => Number)
  level?: number;

  @ApiProperty({
    description: 'Include category usage counts',
    example: true,
    required: false,
  })
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  include_counts?: boolean = false;
}

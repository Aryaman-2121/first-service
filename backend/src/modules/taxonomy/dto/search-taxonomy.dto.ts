/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Search Taxonomy DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsInt, Min, Max } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class SearchTaxonomyDto {
  @ApiProperty({
    description: 'Search query string',
    example: 'music festival',
    minLength: 1,
    maxLength: 200,
  })
  @IsString()
  @Transform(({ value }) => value?.trim())
  query: string;

  @ApiProperty({
    description: 'Filter by namespace',
    example: 'eventzr.core',
    required: false,
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  namespace?: string;

  @ApiProperty({
    description: 'Filter by entity type',
    example: 'event',
    required: false,
  })
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  entity_type?: string;

  @ApiProperty({
    description: 'Number of results to return',
    example: 20,
    minimum: 1,
    maximum: 100,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  @Type(() => Number)
  limit?: number = 20;

  @ApiProperty({
    description: 'Number of results to skip',
    example: 0,
    minimum: 0,
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Type(() => Number)
  offset?: number = 0;
}

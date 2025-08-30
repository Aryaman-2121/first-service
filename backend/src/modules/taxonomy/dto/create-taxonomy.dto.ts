/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Create Taxonomy DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsObject, MinLength, MaxLength, IsNotEmpty } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { TaxonomyStatus } from '../../../common/enums/taxonomy.enum';

export class CreateTaxonomyDto {
  @ApiProperty({
    description: 'Namespace for the taxonomy',
    example: 'eventzr.core',
    minLength: 3,
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  @Transform(({ value }) => value?.trim())
  namespace: string;

  @ApiProperty({
    description: 'Entity type this taxonomy applies to',
    example: 'event',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(50)
  @Transform(({ value }) => value?.trim())
  entity_type: string;

  @ApiProperty({
    description: 'Taxonomy name',
    example: 'Event Categories',
    minLength: 2,
    maxLength: 200,
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(200)
  @Transform(({ value }) => value?.trim())
  name: string;

  @ApiProperty({
    description: 'Taxonomy description',
    example: 'Hierarchical categorization for all event types',
    required: false,
    maxLength: 1000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  @Transform(({ value }) => value?.trim())
  description?: string;

  @ApiProperty({
    description: 'Taxonomy status',
    enum: TaxonomyStatus,
    example: TaxonomyStatus.DRAFT,
    required: false,
  })
  @IsOptional()
  @IsEnum(TaxonomyStatus)
  status?: TaxonomyStatus = TaxonomyStatus.DRAFT;

  @ApiProperty({
    description: 'Additional metadata for the taxonomy',
    example: { version: '1.0', source: 'manual' },
    required: false,
  })
  @IsOptional()
  @IsObject()
  @Type(() => Object)
  metadata?: Record<string, any>;
}

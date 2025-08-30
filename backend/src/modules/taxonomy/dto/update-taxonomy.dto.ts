/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Update Taxonomy DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsEnum, IsObject, MinLength, MaxLength } from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { TaxonomyStatus } from '../../../common/enums/taxonomy.enum';

export class UpdateTaxonomyDto {
  @ApiProperty({
    description: 'Updated taxonomy name',
    example: 'Updated Event Categories',
    required: false,
    minLength: 2,
    maxLength: 200,
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(200)
  @Transform(({ value }) => value?.trim())
  name?: string;

  @ApiProperty({
    description: 'Updated taxonomy description',
    example: 'Enhanced hierarchical categorization for all event types',
    required: false,
    maxLength: 1000,
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  @Transform(({ value }) => value?.trim())
  description?: string;

  @ApiProperty({
    description: 'Updated taxonomy status',
    enum: TaxonomyStatus,
    example: TaxonomyStatus.ACTIVE,
    required: false,
  })
  @IsOptional()
  @IsEnum(TaxonomyStatus)
  status?: TaxonomyStatus;

  @ApiProperty({
    description: 'Updated metadata for the taxonomy',
    example: { version: '1.1', last_updated_by: 'admin' },
    required: false,
  })
  @IsOptional()
  @IsObject()
  @Type(() => Object)
  metadata?: Record<string, any>;
}

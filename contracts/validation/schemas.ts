/**
 * Unified Validation Schemas for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

import { 
  IsString, 
  IsUUID, 
  IsOptional, 
  IsEnum, 
  IsBoolean, 
  IsNumber, 
  IsArray, 
  ValidateNested, 
  Min, 
  Max, 
  Length, 
  Matches,
  IsObject,
  IsDate,
  ArrayMaxSize
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

// Base validation schema
export abstract class BaseValidationSchema {
  @IsUUID()
  @ApiPropertyOptional({ format: 'uuid' })
  id?: string;

  @IsUUID()
  @ApiProperty({ format: 'uuid' })
  tenantId: string;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  createdAt?: Date;

  @IsOptional()
  @IsDate()
  @Type(() => Date)
  @ApiPropertyOptional({ type: 'string', format: 'date-time' })
  updatedAt?: Date;

  @IsOptional()
  @IsUUID()
  @ApiPropertyOptional({ format: 'uuid' })
  createdBy?: string;

  @IsOptional()
  @IsUUID()
  @ApiPropertyOptional({ format: 'uuid' })
  updatedBy?: string;
}

// Namespace validation schemas
export class CreateNamespaceDto {
  @IsString()
  @Length(2, 50)
  @Matches(/^[a-z][a-z0-9-]*[a-z0-9]$/)
  @ApiProperty({ 
    minLength: 2, 
    maxLength: 50,
    pattern: '^[a-z][a-z0-9-]*[a-z0-9]$',
    example: 'event-categories'
  })
  name: string;

  @IsOptional()
  @IsString()
  @Length(0, 255)
  @ApiPropertyOptional({ maxLength: 255 })
  description?: string;

  @IsEnum(NamespaceType)
  @ApiProperty({ enum: NamespaceType })
  type: NamespaceType;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ default: false })
  editable?: boolean;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  metadata?: Record<string, any>;
}

export enum NamespaceType {
  CORE = 'core',
  APP = 'app',
  SYSTEM = 'system',
  TENANT = 'tenant',
  MARKETPLACE = 'marketplace'
}

// Taxonomy validation schemas
export class CreateTaxonomyDto extends BaseValidationSchema {
  @IsString()
  @Length(2, 50)
  @Matches(/^[a-z][a-z0-9-]*[a-z0-9]$/)
  @ApiProperty({ 
    minLength: 2, 
    maxLength: 50,
    example: 'core'
  })
  namespace: string;

  @IsString()
  @Length(2, 100)
  @Matches(/^[a-z][a-z0-9-]*[a-z0-9]$/)
  @ApiProperty({ 
    minLength: 2, 
    maxLength: 100,
    example: 'event'
  })
  entityType: string;

  @IsString()
  @Length(2, 100)
  @ApiProperty({ 
    minLength: 2, 
    maxLength: 100,
    example: 'Event Categories'
  })
  name: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  @ApiPropertyOptional({ maxLength: 500 })
  description?: string;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  metadata?: Record<string, any>;
}

export class UpdateTaxonomyDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  @ApiPropertyOptional({ minLength: 2, maxLength: 100 })
  name?: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  @ApiPropertyOptional({ maxLength: 500 })
  description?: string;

  @IsOptional()
  @IsEnum(TaxonomyStatus)
  @ApiPropertyOptional({ enum: TaxonomyStatus })
  status?: TaxonomyStatus;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  metadata?: Record<string, any>;
}

export enum TaxonomyStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  DEPRECATED = 'deprecated',
  ARCHIVED = 'archived'
}

// Category validation schemas
export class CreateCategoryDto extends BaseValidationSchema {
  @IsUUID()
  @ApiProperty({ format: 'uuid' })
  taxonomyId: string;

  @IsOptional()
  @IsUUID()
  @ApiPropertyOptional({ format: 'uuid' })
  parentId?: string;

  @IsString()
  @Length(2, 100)
  @ApiProperty({ 
    minLength: 2, 
    maxLength: 100,
    example: 'Music Festival'
  })
  name: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  @ApiPropertyOptional({ maxLength: 500 })
  description?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999)
  @ApiPropertyOptional({ minimum: 0, maximum: 999999, default: 0 })
  sortOrder?: number;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  metadata?: Record<string, any>;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ format: 'url' })
  iconUrl?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  @ApiPropertyOptional({ pattern: '^#[0-9A-Fa-f]{6}$', example: '#FF5733' })
  color?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  @Length(1, 100, { each: true })
  @ApiPropertyOptional({ 
    type: [String], 
    maxItems: 20,
    example: ['concert', 'live music', 'performance']
  })
  synonyms?: string[];
}

export class UpdateCategoryDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  @ApiPropertyOptional({ minLength: 2, maxLength: 100 })
  name?: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  @ApiPropertyOptional({ maxLength: 500 })
  description?: string;

  @IsOptional()
  @IsUUID()
  @ApiPropertyOptional({ format: 'uuid' })
  parentId?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(999999)
  @ApiPropertyOptional({ minimum: 0, maximum: 999999 })
  sortOrder?: number;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  metadata?: Record<string, any>;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({ format: 'url' })
  iconUrl?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  @ApiPropertyOptional({ pattern: '^#[0-9A-Fa-f]{6}$' })
  color?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  @Length(1, 100, { each: true })
  @ApiPropertyOptional({ type: [String], maxItems: 20 })
  synonyms?: string[];
}

// Classification validation schemas
export class ClassifyEntityDto extends BaseValidationSchema {
  @IsString()
  @Length(2, 100)
  @ApiProperty({ 
    minLength: 2, 
    maxLength: 100,
    example: 'event'
  })
  entityType: string;

  @IsUUID()
  @ApiProperty({ format: 'uuid' })
  entityId: string;

  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayMaxSize(50)
  @ApiProperty({ 
    type: [String], 
    format: 'uuid',
    maxItems: 50
  })
  categoryIds: string[];

  @IsOptional()
  @IsEnum(ClassificationSource)
  @ApiPropertyOptional({ enum: ClassificationSource, default: 'user' })
  source?: ClassificationSource;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  context?: Record<string, any>;
}

export enum ClassificationSource {
  SYSTEM = 'system',
  USER = 'user', 
  AI = 'ai'
}

export class BulkClassifyDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ClassifyEntityDto)
  @ArrayMaxSize(1000)
  @ApiProperty({ 
    type: [ClassifyEntityDto],
    maxItems: 1000
  })
  entities: ClassifyEntityDto[];

  @IsOptional()
  @IsEnum(ClassificationSource)
  @ApiPropertyOptional({ enum: ClassificationSource, default: 'user' })
  source?: ClassificationSource;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  context?: Record<string, any>;
}

// Query parameter validation schemas
export class CategoryQueryDto {
  @IsOptional()
  @IsString()
  @Length(1, 50)
  @ApiPropertyOptional({ minLength: 1, maxLength: 50 })
  namespace?: string;

  @IsOptional()
  @IsString()
  @Length(1, 100)
  @ApiPropertyOptional({ minLength: 1, maxLength: 100 })
  entityType?: string;

  @IsOptional()
  @IsUUID()
  @ApiPropertyOptional({ format: 'uuid' })
  parentId?: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(8)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 0, maximum: 8 })
  level?: number;

  @IsOptional()
  @IsString()
  @Length(1, 255)
  @ApiPropertyOptional({ minLength: 1, maxLength: 255 })
  search?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
  limit?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 0, default: 0 })
  offset?: number;
}

export class TaxonomyTreeQueryDto {
  @IsString()
  @Length(1, 50)
  @ApiProperty({ minLength: 1, maxLength: 50 })
  namespace: string;

  @IsString()
  @Length(1, 100)
  @ApiProperty({ minLength: 1, maxLength: 100 })
  entityType: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(8)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 1, maximum: 8, default: 6 })
  maxDepth?: number;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  @ApiPropertyOptional({ default: false })
  includeCounts?: boolean;
}

// AI classification validation
export class ClassificationSuggestionQueryDto {
  @IsString()
  @Length(2, 100)
  @ApiProperty({ minLength: 2, maxLength: 100 })
  entityType: string;

  @IsUUID()
  @ApiProperty({ format: 'uuid' })
  entityId: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(20)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 1, maximum: 20, default: 5 })
  limit?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  @Transform(({ value }) => parseFloat(value))
  @ApiPropertyOptional({ minimum: 0, maximum: 1, default: 0.7 })
  confidenceThreshold?: number;
}

// Import/export validation
export class ImportTaxonomyDto {
  @IsString()
  @Length(1, 50)
  @ApiProperty({ minLength: 1, maxLength: 50 })
  namespace: string;

  @IsObject()
  @ApiProperty({ type: 'object' })
  taxonomyData: {
    name: string;
    description?: string;
    entityType: string;
    categories: {
      name: string;
      description?: string;
      parentPath?: string;
      sortOrder?: number;
      metadata?: Record<string, any>;
    }[];
  };

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ default: false })
  overwriteExisting?: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ default: true })
  validateHierarchy?: boolean;
}

// Admin operation validation
export class MergeCategoriesDto {
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayMaxSize(50)
  @ApiProperty({ 
    type: [String], 
    format: 'uuid',
    maxItems: 50
  })
  categoryIds: string[];

  @IsUUID()
  @ApiProperty({ format: 'uuid' })
  targetId: string;

  @IsOptional()
  @IsBoolean()
  @ApiPropertyOptional({ default: true })
  preserveClassifications?: boolean;

  @IsOptional()
  @IsObject()
  @ApiPropertyOptional({ type: 'object' })
  mergeContext?: Record<string, any>;
}

// Search validation
export class SearchCategoriesDto {
  @IsString()
  @Length(1, 255)
  @ApiProperty({ 
    minLength: 1, 
    maxLength: 255,
    example: 'music festival'
  })
  query: string;

  @IsOptional()
  @IsString()
  @Length(1, 50)
  @ApiPropertyOptional({ minLength: 1, maxLength: 50 })
  namespace?: string;

  @IsOptional()
  @IsString()
  @Length(1, 100)
  @ApiPropertyOptional({ minLength: 1, maxLength: 100 })
  entityType?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(100)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 1, maximum: 100, default: 20 })
  limit?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Transform(({ value }) => parseInt(value))
  @ApiPropertyOptional({ minimum: 0, default: 0 })
  offset?: number;
}

// Business rule validation functions
export function validateHierarchyDepth(level: number, maxDepth: number = 8): boolean {
  return level >= 0 && level <= maxDepth;
}

export function validateCircularReference(
  categoryId: string, 
  parentId?: string, 
  existingHierarchy?: Map<string, string>
): boolean {
  if (!parentId) return true;
  
  let currentParent = parentId;
  const visited = new Set<string>();
  
  while (currentParent) {
    if (visited.has(currentParent) || currentParent === categoryId) {
      return false; // Circular reference detected
    }
    visited.add(currentParent);
    currentParent = existingHierarchy?.get(currentParent);
  }
  
  return true;
}

export function validateSlugUniqueness(
  slug: string, 
  taxonomyId: string, 
  existingSlugs?: Set<string>
): boolean {
  return !existingSlugs?.has(`${taxonomyId}:${slug}`);
}

export function validateTenantQuota(
  operation: 'taxonomy' | 'category' | 'classification',
  tenantUsage: TenantUsage,
  tenantLimits: TenantQuota
): ValidationResult {
  const errors: ValidationError[] = [];

  switch (operation) {
    case 'taxonomy':
      if (tenantUsage.taxonomies >= tenantLimits.maxTaxonomies) {
        errors.push({
          field: 'tenantId',
          value: tenantUsage.tenantId,
          message: `Maximum taxonomies limit reached: ${tenantLimits.maxTaxonomies}`,
          code: 'QUOTA_EXCEEDED'
        });
      }
      break;
    case 'category':
      if (tenantUsage.categories >= tenantLimits.maxCategories) {
        errors.push({
          field: 'tenantId',
          value: tenantUsage.tenantId,
          message: `Maximum categories limit reached: ${tenantLimits.maxCategories}`,
          code: 'QUOTA_EXCEEDED'
        });
      }
      break;
    case 'classification':
      if (tenantUsage.classifications >= tenantLimits.maxClassifications) {
        errors.push({
          field: 'tenantId',
          value: tenantUsage.tenantId,
          message: `Maximum classifications limit reached: ${tenantLimits.maxClassifications}`,
          code: 'QUOTA_EXCEEDED'
        });
      }
      break;
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Helper interfaces
interface ValidationError {
  field: string;
  value: any;
  message: string;
  code: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

interface TenantUsage {
  tenantId: string;
  taxonomies: number;
  categories: number;
  classifications: number;
  customNamespaces: number;
}

interface TenantQuota {
  maxTaxonomies: number;
  maxCategories: number;
  maxClassifications: number;
  maxCustomNamespaces: number;
}

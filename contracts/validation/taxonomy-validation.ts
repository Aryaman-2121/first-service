/**
 * Taxonomy Service Validation Schemas
 * Using class-validator and class-transformer
 */

import { 
  IsString, IsUUID, IsOptional, IsInt, IsBoolean, IsEnum, 
  IsArray, IsObject, IsNumber, Min, Max, Length, Matches,
  IsNotEmpty, ValidateNested, ArrayMaxSize, IsUrl
} from 'class-validator';
import { Type, Transform } from 'class-transformer';

// Enums
export enum NamespaceType {
  CORE = 'core',
  APP = 'app', 
  SYSTEM = 'system',
  TENANT = 'tenant',
  MARKETPLACE = 'marketplace'
}

export enum TaxonomyStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  DEPRECATED = 'deprecated',
  ARCHIVED = 'archived'
}

export enum ClassificationSource {
  SYSTEM = 'system',
  USER = 'user',
  AI = 'ai'
}

export enum ClassificationStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  REJECTED = 'rejected'
}

// Base DTOs
export class PaginationDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(100)
  @Transform(({ value }) => parseInt(value))
  limit?: number = 20;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Transform(({ value }) => parseInt(value))
  offset?: number = 0;
}

export class SearchDto extends PaginationDto {
  @IsOptional()
  @IsString()
  @Length(1, 200)
  q?: string;

  @IsOptional()
  @IsString()
  namespace?: string;

  @IsOptional()
  @IsString()
  entity_type?: string;
}

// Namespace DTOs
export class ListNamespacesDto {
  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  include_counts?: boolean = false;
}

// Taxonomy DTOs
export class ListTaxonomiesDto {
  @IsString()
  @IsNotEmpty()
  namespace: string;

  @IsOptional()
  @IsEnum(TaxonomyStatus)
  status?: TaxonomyStatus = TaxonomyStatus.ACTIVE;
}

export class CreateTaxonomyDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  namespace: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  entity_type: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

export class UpdateTaxonomyDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  name?: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;

  @IsOptional()
  @IsEnum(TaxonomyStatus)
  status?: TaxonomyStatus;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;
}

// Category DTOs
export class SearchCategoriesDto extends SearchDto {
  @IsOptional()
  @IsUUID()
  parent_id?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(8)
  @Transform(({ value }) => parseInt(value))
  level?: number;
}

export class GetCategoryDto {
  @IsUUID()
  id: string;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  include_children?: boolean = false;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  include_breadcrumb?: boolean = false;
}

export class CreateCategoryDto {
  @IsUUID()
  taxonomy_id: string;

  @IsOptional()
  @IsUUID()
  parent_id?: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sort_order?: number = 0;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @IsOptional()
  @IsUrl()
  icon_url?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  color?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  synonyms?: string[];
}

export class UpdateCategoryDto {
  @IsOptional()
  @IsString()
  @Length(1, 100)
  name?: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  description?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sort_order?: number;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, any>;

  @IsOptional()
  @IsUrl()
  icon_url?: string;

  @IsOptional()
  @IsString()
  @Matches(/^#[0-9A-Fa-f]{6}$/)
  color?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(20)
  synonyms?: string[];
}

// Classification DTOs
export class ClassifyEntityDto {
  @IsString()
  @IsNotEmpty()
  entity_type: string;

  @IsUUID()
  entity_id: string;

  @IsOptional()
  @IsArray()
  @IsUUID(4, { each: true })
  @ArrayMaxSize(10)
  category_ids?: string[];

  @IsOptional()
  @IsBoolean()
  use_ai?: boolean = true;

  @IsOptional()
  @IsObject()
  context?: Record<string, any>;
}

export class BulkClassifyEntityDto {
  @IsUUID()
  entity_id: string;

  @IsOptional()
  @IsArray()
  @IsUUID(4, { each: true })
  @ArrayMaxSize(10)
  category_ids?: string[];

  @IsOptional()
  @IsObject()
  context?: Record<string, any>;
}

export class BulkClassifyDto {
  @IsString()
  @IsNotEmpty()
  entity_type: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BulkClassifyEntityDto)
  @ArrayMaxSize(100)
  entities: BulkClassifyEntityDto[];

  @IsOptional()
  @IsBoolean()
  use_ai?: boolean = true;
}

export class GetEntityClassificationsDto {
  @IsString()
  entity_type: string;

  @IsUUID()
  entity_id: string;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  include_suggestions?: boolean = false;
}

export class UpdateClassificationsDto {
  @IsOptional()
  @IsArray()
  @IsUUID(4, { each: true })
  @ArrayMaxSize(10)
  category_ids?: string[];

  @IsOptional()
  @IsArray()
  @IsUUID(4, { each: true })
  remove_category_ids?: string[];
}

export class GetClassificationSuggestionsDto {
  @IsString()
  entity_type: string;

  @IsUUID()
  entity_id: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(20)
  @Transform(({ value }) => parseInt(value))
  limit?: number = 5;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  @Transform(({ value }) => parseFloat(value))
  confidence_threshold?: number = 0.7;
}

export class GetTaxonomyTreeDto {
  @IsString()
  namespace: string;

  @IsString()
  entity_type: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8)
  @Transform(({ value }) => parseInt(value))
  max_depth?: number = 6;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true')
  include_counts?: boolean = false;
}

// Import DTOs
export class ImportTaxonomyDto {
  @IsString()
  namespace: string;

  @IsEnum(['csv', 'json', 'xml'])
  format: string;

  @IsOptional()
  @IsObject()
  mapping?: Record<string, any>;
}

/**
 * API Type Definitions for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

// Base response wrapper (follows eventzr standard)
export interface StandardResponse<T = any> {
  success: boolean;
  data?: T;
  error?: StandardError;
  metadata?: ResponseMetadata;
}

export interface StandardError {
  code: string;
  message: string;
  details?: any;
  correlationId?: string;
  timestamp: string;
  path?: string;
}

export interface ResponseMetadata {
  page?: number;
  limit?: number;
  total?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
  correlationId: string;
  requestId: string;
  timestamp: string;
}

// Pagination types
export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
  cursor?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

// Namespace types
export interface Namespace {
  name: string;
  description?: string;
  type: NamespaceType;
  editable: boolean;
  metadata?: Record<string, any>;
  taxonomyCount?: number;
  categoryCount?: number;
  createdAt: string;
  updatedAt: string;
}

export enum NamespaceType {
  CORE = 'core',
  APP = 'app',
  SYSTEM = 'system',
  TENANT = 'tenant',
  MARKETPLACE = 'marketplace'
}

// Taxonomy types
export interface Taxonomy {
  id: string;
  tenantId: string;
  namespace: string;
  entityType: string;
  name: string;
  description?: string;
  status: TaxonomyStatus;
  version: number;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  categories: Category[];
  totalCategories: number;
}

export enum TaxonomyStatus {
  DRAFT = 'draft',
  ACTIVE = 'active',
  DEPRECATED = 'deprecated',
  ARCHIVED = 'archived'
}

// Category types
export interface Category {
  id: string;
  tenantId: string;
  taxonomyId: string;
  parentId?: string;
  name: string;
  slug: string;
  description?: string;
  level: number;
  path: string;
  sortOrder: number;
  isLeaf: boolean;
  metadata?: Record<string, any>;
  iconUrl?: string;
  color?: string;
  synonyms: string[];
  aiGenerated: boolean;
  confidenceScore?: number;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
}

export interface CategoryDetail extends Category {
  taxonomy: Taxonomy;
  parent?: Category;
  children: Category[];
  breadcrumb: Category[];
  entityCount: number;
  usageStats: CategoryUsageStats;
  relatedCategories: Category[];
}

export interface CategoryUsageStats {
  totalClassifications: number;
  last30Days: number;
  trendingScore: number;
  topEntityTypes: EntityTypeCount[];
  avgConfidenceScore?: number;
}

export interface EntityTypeCount {
  entityType: string;
  count: number;
}

// Classification types
export interface Classification {
  id: string;
  tenantId: string;
  entityType: string;
  entityId: string;
  categoryId: string;
  confidenceScore: number;
  assignedBy: ClassificationSource;
  assignmentContext?: Record<string, any>;
  status: ClassificationStatus;
  expiresAt?: string;
  createdAt: string;
  updatedAt: string;
  category: Category;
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

export interface ClassificationSuggestion {
  category: Category;
  confidenceScore: number;
  reasoning: string;
  source: SuggestionSource;
}

export enum SuggestionSource {
  CONTENT = 'content',
  METADATA = 'metadata',
  SIMILARITY = 'similarity',
  ML_MODEL = 'ml_model'
}

// Tree types
export interface TaxonomyTree {
  taxonomy: Taxonomy;
  rootCategories: CategoryNode[];
  totalCategories: number;
  maxDepth: number;
  lastUpdated: string;
}

export interface CategoryNode {
  category: Category;
  children: CategoryNode[];
  entityCount: number;
  hasChildren: boolean;
}

// Input types for API requests
export interface CreateTaxonomyRequest {
  namespace: string;
  entityType: string;
  name: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface UpdateTaxonomyRequest {
  name?: string;
  description?: string;
  status?: TaxonomyStatus;
  metadata?: Record<string, any>;
}

export interface CreateCategoryRequest {
  taxonomyId: string;
  parentId?: string;
  name: string;
  description?: string;
  sortOrder?: number;
  metadata?: Record<string, any>;
  iconUrl?: string;
  color?: string;
  synonyms?: string[];
}

export interface UpdateCategoryRequest {
  name?: string;
  description?: string;
  parentId?: string;
  sortOrder?: number;
  metadata?: Record<string, any>;
  iconUrl?: string;
  color?: string;
  synonyms?: string[];
}

export interface ClassifyEntityRequest {
  entityType: string;
  entityId: string;
  categoryIds: string[];
  source?: ClassificationSource;
  context?: Record<string, any>;
}

export interface BulkClassifyRequest {
  entities: {
    entityType: string;
    entityId: string;
    categoryIds: string[];
  }[];
  source?: ClassificationSource;
  context?: Record<string, any>;
}

// Search and filter types
export interface CategorySearchParams {
  query?: string;
  namespace?: string;
  entityType?: string;
  parentId?: string;
  level?: number;
  limit?: number;
  offset?: number;
  sortBy?: CategorySortField;
  sortOrder?: SortOrder;
}

export enum CategorySortField {
  NAME = 'name',
  CREATED_AT = 'createdAt',
  SORT_ORDER = 'sortOrder',
  USAGE_COUNT = 'usageCount'
}

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc'
}

// Connection types for GraphQL
export interface CategoriesConnection {
  edges: CategoryEdge[];
  pageInfo: PageInfo;
  totalCount: number;
}

export interface CategoryEdge {
  node: Category;
  cursor: string;
}

export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startCursor?: string;
  endCursor?: string;
}

// API response types
export interface TaxonomyResponse extends StandardResponse<Taxonomy> {}
export interface TaxonomiesResponse extends StandardResponse<Taxonomy[]> {}
export interface CategoryResponse extends StandardResponse<CategoryDetail> {}
export interface CategoriesResponse extends StandardResponse<Category[]> {}
export interface ClassificationResponse extends StandardResponse<Classification> {}
export interface ClassificationsResponse extends StandardResponse<Classification[]> {}
export interface SuggestionsResponse extends StandardResponse<ClassificationSuggestion[]> {}
export interface TreeResponse extends StandardResponse<TaxonomyTree> {}

// Mutation response types
export interface CategoryMutationResponse extends StandardResponse<CategoryDetail> {}
export interface TaxonomyMutationResponse extends StandardResponse<Taxonomy> {}
export interface ClassificationMutationResponse extends StandardResponse<Classification> {}
export interface BulkClassificationMutationResponse extends StandardResponse<Classification[]> {}
export interface ImportJobResponse extends StandardResponse<{ jobId: string; status: string }> {}

// Health check types
export interface TaxonomyHealthCheck {
  status: 'healthy' | 'degraded' | 'unhealthy';
  checks: {
    database: 'healthy' | 'degraded' | 'unhealthy';
    cache: 'healthy' | 'degraded' | 'unhealthy';
    dependencies: Record<string, 'healthy' | 'degraded' | 'unhealthy'>;
  };
  timestamp: string;
  version: string;
}

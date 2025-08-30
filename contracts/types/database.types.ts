/**
 * Database Type Definitions for Taxonomy Service
 * Service: taxonomy (3201) 
 * Generated: 2025-08-28T12:00:00Z
 */

// Base entity pattern (used by all tables)
export interface BaseEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  version: number;
}

// Namespace entity
export interface NamespaceEntity extends Omit<BaseEntity, 'tenantId'> {
  name: string;
  description?: string | null;
  type: 'core' | 'app' | 'system' | 'tenant' | 'marketplace';
  editable: boolean;
  metadata: Record<string, any>;
}

// Taxonomy entity
export interface TaxonomyEntity extends BaseEntity {
  namespace: string;
  entityType: string;
  name: string;
  description?: string | null;
  status: 'DRAFT' | 'ACTIVE' | 'DEPRECATED' | 'ARCHIVED';
  metadata: Record<string, any>;
}

// Category entity
export interface CategoryEntity extends BaseEntity {
  taxonomyId: string;
  parentId?: string | null;
  name: string;
  slug: string;
  description?: string | null;
  level: number;
  path: string;
  sortOrder: number;
  isLeaf: boolean;
  metadata: Record<string, any>;
  iconUrl?: string | null;
  color?: string | null;
  synonyms: string[];
  aiGenerated: boolean;
  confidenceScore?: number | any | null;
}

// Classification entity
export interface ClassificationEntity extends BaseEntity {
  entityType: string;
  entityId: string;
  categoryId: string;
  confidenceScore: number | any; // Allow both number and Prisma Decimal
  assignedBy: 'SYSTEM' | 'USER' | 'AI';
  assignmentContext?: Record<string, any> | null;
  status: 'PENDING' | 'CONFIRMED' | 'REJECTED';
  expiresAt?: Date | null;
}

// Health metrics entity
export interface TaxonomyHealthMetricEntity extends BaseEntity {
  taxonomyId: string;
  metricType: 'usage' | 'performance' | 'accuracy' | 'coverage';
  metricValue: number;
  dimension?: string | null;
  period: 'hourly' | 'daily' | 'weekly' | 'monthly';
  recordedAt: Date;
}

// Database view types
export interface TaxonomyTreeCacheView {
  taxonomyId: string;
  tenantId: string;
  namespace: string;
  entityType: string;
  taxonomyName: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  level: number;
  path: string;
  sortOrder: number;
  isLeaf: boolean;
  categoryPath: string[];
  entityCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CategoryUsageStatsView {
  categoryId: string;
  tenantId: string;
  taxonomyId: string;
  categoryName: string;
  namespace: string;
  entityType: string;
  totalClassifications: number;
  classificationsLast30Days: number;
  classificationsLast7Days: number;
  avgConfidenceScore: number;
  trendingScore: number;
  topEntityTypes: string[];
  lastClassifiedAt?: Date | null;
}

// Database function return types
export interface CategoryBreadcrumbResult {
  id: string;
  name: string;
  slug: string;
  level: number;
  path: string;
}

export interface CategoryDescendantsResult {
  id: string;
  name: string;
  slug: string;
  level: number;
  path: string;
  distance: number;
}

// Migration metadata
export interface MigrationMetadata {
  version: string;
  name: string;
  executedAt: Date;
  checksum: string;
  rollback?: string;
}

// Prisma generated types (exported for use)
export type PrismaNamespace = NamespaceEntity;
export type PrismaTaxonomy = TaxonomyEntity;
export type PrismaCategory = CategoryEntity;
export type PrismaClassification = ClassificationEntity;
export type PrismaTaxonomyHealthMetric = TaxonomyHealthMetricEntity;

// Index types for performance monitoring
export interface IndexUsageStats {
  schemaName: string;
  tableName: string;
  indexName: string;
  totalSize: string;
  indexScans: number;
  tuplesRead: number;
  tuplesInserted: number;
}

// Table statistics for monitoring
export interface TableStats {
  schemaName: string;
  tableName: string;
  rowCount: number;
  totalSize: string;
  indexSize: string;
  lastVacuum?: Date | null;
  lastAnalyze?: Date | null;
}

/**
 * Taxonomy Service Interface Definitions
 * Shared types across service boundaries
 */

// Base Interfaces
export interface BaseEntity {
  id: string;
  tenant_id: string;
  created_at: Date;
  updated_at: Date;
  created_by?: string;
  updated_by?: string;
}

export interface SoftDeletable {
  deleted_at?: Date;
  deleted_by?: string;
}

export interface Versionable {
  version: number;
}

// Core Domain Interfaces
export interface ITaxonomy extends BaseEntity, Versionable {
  namespace: string;
  entity_type: string;
  name: string;
  description?: string;
  status: 'draft' | 'active' | 'deprecated' | 'archived';
  metadata: Record<string, any>;
}

export interface ICategory extends BaseEntity, SoftDeletable {
  taxonomy_id: string;
  parent_id?: string;
  name: string;
  slug: string;
  description?: string;
  level: number;
  path: string;
  sort_order: number;
  is_leaf: boolean;
  metadata: Record<string, any>;
  ai_generated: boolean;
  confidence_score?: number;
  icon_url?: string;
  color?: string;
  synonyms: string[];
}

export interface IClassification extends BaseEntity {
  entity_type: string;
  entity_id: string;
  category_id: string;
  confidence_score: number;
  assigned_by: 'system' | 'user' | 'ai';
  assignment_context: Record<string, any>;
  status: 'pending' | 'confirmed' | 'rejected';
  expires_at?: Date;
}

export interface INamespace {
  name: string;
  description?: string;
  type: 'core' | 'app' | 'system' | 'tenant' | 'marketplace';
  editable: boolean;
  metadata: Record<string, any>;
}

// Response Interfaces
export interface StandardResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
    correlation_id: string;
    timestamp: string;
  };
  pagination?: PaginationInfo;
}

export interface PaginationInfo {
  total: number;
  count: number;
  per_page: number;
  current_page: number;
  total_pages: number;
  has_more: boolean;
}

export interface ClassificationResult {
  entity_id: string;
  status: 'success' | 'failed' | 'partial';
  classifications: IClassification[];
  suggestions: ClassificationSuggestion[];
  errors: string[];
}

export interface ClassificationSuggestion {
  category: ICategory;
  confidence_score: number;
  reasoning: string;
  source: 'content' | 'metadata' | 'similarity' | 'ml_model';
}

export interface TaxonomyTree {
  taxonomy: ITaxonomy;
  root_categories: CategoryNode[];
  total_categories: number;
  max_depth: number;
  last_updated: Date;
}

export interface CategoryNode {
  category: ICategory;
  children: CategoryNode[];
  entity_count: number;
  has_children: boolean;
}

// Service Client Interfaces
export interface ITaxonomyService {
  // Namespace operations
  listNamespaces(includeeCounts?: boolean): Promise<StandardResponse<INamespace[]>>;
  
  // Taxonomy operations
  getTaxonomy(namespace: string, entityType: string): Promise<StandardResponse<ITaxonomy>>;
  listTaxonomies(namespace: string, status?: string): Promise<StandardResponse<ITaxonomy[]>>;
  createTaxonomy(data: Partial<ITaxonomy>): Promise<StandardResponse<ITaxonomy>>;
  
  // Category operations
  getCategory(id: string, options?: GetCategoryOptions): Promise<StandardResponse<ICategory>>;
  searchCategories(query: CategorySearchQuery): Promise<StandardResponse<ICategory[]>>;
  createCategory(data: Partial<ICategory>): Promise<StandardResponse<ICategory>>;
  updateCategory(id: string, data: Partial<ICategory>): Promise<StandardResponse<ICategory>>;
  deleteCategory(id: string): Promise<StandardResponse<void>>;
  
  // Tree operations
  getTaxonomyTree(namespace: string, entityType: string, options?: TreeOptions): Promise<StandardResponse<TaxonomyTree>>;
  
  // Classification operations
  classifyEntity(entityType: string, entityId: string, options?: ClassifyOptions): Promise<StandardResponse<ClassificationResult>>;
  classifyBulk(entityType: string, entities: BulkClassifyEntity[], options?: ClassifyOptions): Promise<StandardResponse<BulkClassificationResult>>;
  getEntityClassifications(entityType: string, entityId: string): Promise<StandardResponse<IClassification[]>>;
  updateEntityClassifications(entityType: string, entityId: string, data: UpdateClassificationsData): Promise<StandardResponse<IClassification[]>>;
  
  // AI operations
  getClassificationSuggestions(entityType: string, entityId: string, options?: SuggestionOptions): Promise<StandardResponse<ClassificationSuggestion[]>>;
}

// Helper Types
export interface GetCategoryOptions {
  include_children?: boolean;
  include_breadcrumb?: boolean;
}

export interface TreeOptions {
  max_depth?: number;
  include_counts?: boolean;
}

export interface ClassifyOptions {
  use_ai?: boolean;
  context?: Record<string, any>;
}

export interface SuggestionOptions {
  limit?: number;
  confidence_threshold?: number;
}

export interface CategorySearchQuery extends PaginationInfo {
  q?: string;
  namespace?: string;
  entity_type?: string;
  parent_id?: string;
  level?: number;
}

export interface BulkClassifyEntity {
  entity_id: string;
  category_ids?: string[];
  context?: Record<string, any>;
}

export interface BulkClassificationResult {
  processed: number;
  succeeded: number;
  failed: number;
  results: ClassificationResult[];
}

export interface UpdateClassificationsData {
  category_ids?: string[];
  remove_category_ids?: string[];
}

// Event Interfaces
export interface TaxonomyEventPayload {
  event_id: string;
  event_type: string;
  source: 'taxonomy';
  timestamp: Date;
  version: string;
  correlation_id: string;
  tenant_id: string;
  data: Record<string, any>;
}

export interface CategoryEvent extends TaxonomyEventPayload {
  data: {
    category_id: string;
    taxonomy_id: string;
    namespace: string;
    entity_type: string;
    name: string;
    path: string;
    previous_values?: Record<string, any>;
  };
}

export interface ClassificationEvent extends TaxonomyEventPayload {
  data: {
    classification_id: string;
    entity_type: string;
    entity_id: string;
    category_id: string;
    confidence_score: number;
    assigned_by: ClassificationSource;
    status: ClassificationStatus;
    previous_values?: Record<string, any>;
  };
}

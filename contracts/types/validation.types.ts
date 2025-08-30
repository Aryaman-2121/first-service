/**
 * Validation Type Definitions for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

// Validation error types
export interface ValidationError {
  field: string;
  value: any;
  message: string;
  code: string;
  constraints?: Record<string, string>;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings?: ValidationWarning[];
}

export interface ValidationWarning {
  field: string;
  message: string;
  code: string;
}

// Taxonomy validation constraints
export interface TaxonomyValidationRules {
  namespace: {
    required: true;
    pattern: '^[a-z][a-z0-9-]*[a-z0-9]$';
    maxLength: 50;
    enum: ['core', 'app', 'system', 'tenant', 'marketplace'];
  };
  entityType: {
    required: true;
    pattern: '^[a-z][a-z0-9-]*[a-z0-9]$';
    maxLength: 100;
    examples: ['event', 'venue', 'user', 'team', 'destination', 'brand'];
  };
  name: {
    required: true;
    minLength: 2;
    maxLength: 100;
    pattern: '^[\\w\\s\\-\\.]+$';
  };
  description: {
    maxLength: 500;
    nullable: true;
  };
}

// Category validation constraints
export interface CategoryValidationRules {
  name: {
    required: true;
    minLength: 2;
    maxLength: 100;
    pattern: '^[\\w\\s\\-\\.\\(\\)]+$';
  };
  slug: {
    required: true;
    minLength: 2;
    maxLength: 120;
    pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$';
    unique: true; // within taxonomy
  };
  level: {
    minimum: 0;
    maximum: 8;
  };
  sortOrder: {
    minimum: 0;
    maximum: 999999;
  };
  synonyms: {
    maxItems: 20;
    itemMaxLength: 100;
  };
  color: {
    pattern: '^#[0-9A-Fa-f]{6}$';
    nullable: true;
  };
  confidenceScore: {
    minimum: 0;
    maximum: 1;
    nullable: true;
  };
}

// Classification validation constraints
export interface ClassificationValidationRules {
  entityType: {
    required: true;
    enum: ['event', 'venue', 'user', 'team', 'destination', 'brand', 'product', 'service'];
  };
  entityId: {
    required: true;
    format: 'uuid';
  };
  confidenceScore: {
    required: true;
    minimum: 0;
    maximum: 1;
  };
  assignedBy: {
    required: true;
    enum: ['system', 'user', 'ai'];
  };
}

// Business rule validation types
export interface HierarchyValidationRules {
  maxDepth: 8;
  circularReferenceCheck: true;
  pathConsistencyCheck: true;
  leafNodeValidation: true;
}

export interface QuotaValidationRules {
  maxTaxonomiesPerTenant: number;
  maxCategoriesPerTaxonomy: number;
  maxClassificationsPerEntity: number;
  maxCustomNamespaces: number;
}

// Tenant-specific validation
export interface TenantQuota {
  tenantId: string;
  maxTaxonomies: number;
  maxCategories: number;
  maxClassifications: number;
  maxCustomNamespaces: number;
  currentUsage: {
    taxonomies: number;
    categories: number;
    classifications: number;
    customNamespaces: number;
  };
}

// Validation context
export interface ValidationContext {
  tenantId: string;
  userId?: string;
  operation: 'create' | 'update' | 'delete';
  entity: 'namespace' | 'taxonomy' | 'category' | 'classification';
  existingData?: any;
  quotaLimits?: TenantQuota;
}

// Custom validation decorators metadata
export interface TaxonomyValidation {
  UniqueWithinTenant: boolean;
  MaxHierarchyDepth: number;
  ValidNamespace: string[];
  NoCircularReference: boolean;
  ValidSlugFormat: boolean;
}

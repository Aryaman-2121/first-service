/**
 * Taxonomy Service Error Code Definitions
 * Standardized error handling across service boundaries
 */

export enum TaxonomyErrorCode {
  // Validation Errors (4000-4099)
  VALIDATION_FAILED = 'TAX_4000',
  INVALID_NAMESPACE = 'TAX_4001', 
  INVALID_ENTITY_TYPE = 'TAX_4002',
  INVALID_CATEGORY_HIERARCHY = 'TAX_4003',
  DUPLICATE_CATEGORY_NAME = 'TAX_4004',
  INVALID_PARENT_CATEGORY = 'TAX_4005',
  MAX_DEPTH_EXCEEDED = 'TAX_4006',
  CIRCULAR_REFERENCE = 'TAX_4007',
  INVALID_CLASSIFICATION = 'TAX_4008',
  QUOTA_EXCEEDED = 'TAX_4009',
  
  // Authentication Errors (4100-4199)
  UNAUTHORIZED = 'TAX_4100',
  INSUFFICIENT_PERMISSIONS = 'TAX_4101',
  TENANT_ACCESS_DENIED = 'TAX_4102',
  ADMIN_REQUIRED = 'TAX_4103',
  SUPERADMIN_REQUIRED = 'TAX_4104',
  
  // Not Found Errors (4400-4499)
  TAXONOMY_NOT_FOUND = 'TAX_4400',
  CATEGORY_NOT_FOUND = 'TAX_4401',
  CLASSIFICATION_NOT_FOUND = 'TAX_4402',
  NAMESPACE_NOT_FOUND = 'TAX_4403',
  ENTITY_NOT_FOUND = 'TAX_4404',
  
  // Conflict Errors (4900-4999)
  CATEGORY_IN_USE = 'TAX_4900',
  TAXONOMY_VERSION_CONFLICT = 'TAX_4901',
  CLASSIFICATION_ALREADY_EXISTS = 'TAX_4902',
  CATEGORY_HAS_CHILDREN = 'TAX_4903',
  DEPRECATED_CATEGORY = 'TAX_4904',
  
  // Internal Errors (5000-5099)
  INTERNAL_ERROR = 'TAX_5000',
  DATABASE_ERROR = 'TAX_5001',
  CACHE_ERROR = 'TAX_5002',
  SEARCH_ERROR = 'TAX_5003',
  AI_SERVICE_ERROR = 'TAX_5004',
  EXTERNAL_SERVICE_ERROR = 'TAX_5005',
  CLASSIFICATION_ENGINE_ERROR = 'TAX_5006',
  IMPORT_PROCESSING_ERROR = 'TAX_5007',
  
  // Service Communication Errors (5100-5199)
  AUTH_SERVICE_UNAVAILABLE = 'TAX_5100',
  AUDIT_SERVICE_UNAVAILABLE = 'TAX_5101',
  SEARCH_SERVICE_UNAVAILABLE = 'TAX_5102',
  AI_SERVICE_UNAVAILABLE = 'TAX_5103',
  MASTERDATA_SERVICE_UNAVAILABLE = 'TAX_5104'
}

export interface TaxonomyError {
  code: TaxonomyErrorCode;
  message: string;
  details?: Record<string, any>;
  correlation_id: string;
  timestamp: string;
  path?: string;
  tenant_id?: string;
  user_id?: string;
}

export class TaxonomyException extends Error {
  constructor(
    public readonly code: TaxonomyErrorCode,
    public readonly details?: Record<string, any>,
    public readonly correlationId?: string
  ) {
    super(TaxonomyErrorMessages[code] || 'Unknown taxonomy error');
    this.name = 'TaxonomyException';
  }
}

export const TaxonomyErrorMessages: Record<TaxonomyErrorCode, string> = {
  [TaxonomyErrorCode.VALIDATION_FAILED]: 'Input validation failed',
  [TaxonomyErrorCode.INVALID_NAMESPACE]: 'Invalid or unsupported namespace',
  [TaxonomyErrorCode.INVALID_ENTITY_TYPE]: 'Invalid entity type for namespace',
  [TaxonomyErrorCode.INVALID_CATEGORY_HIERARCHY]: 'Invalid category hierarchy structure',
  [TaxonomyErrorCode.DUPLICATE_CATEGORY_NAME]: 'Category name already exists in this taxonomy',
  [TaxonomyErrorCode.INVALID_PARENT_CATEGORY]: 'Parent category does not exist or is invalid',
  [TaxonomyErrorCode.MAX_DEPTH_EXCEEDED]: 'Maximum category depth exceeded (limit: 8 levels)',
  [TaxonomyErrorCode.CIRCULAR_REFERENCE]: 'Category hierarchy contains circular reference',
  [TaxonomyErrorCode.INVALID_CLASSIFICATION]: 'Classification data is invalid or incomplete',
  [TaxonomyErrorCode.QUOTA_EXCEEDED]: 'Tenant category quota exceeded',
  
  [TaxonomyErrorCode.UNAUTHORIZED]: 'Authentication required',
  [TaxonomyErrorCode.INSUFFICIENT_PERMISSIONS]: 'Insufficient permissions for this operation',
  [TaxonomyErrorCode.TENANT_ACCESS_DENIED]: 'Access denied for this tenant',
  [TaxonomyErrorCode.ADMIN_REQUIRED]: 'Administrator privileges required',
  [TaxonomyErrorCode.SUPERADMIN_REQUIRED]: 'SuperAdmin privileges required',
  
  [TaxonomyErrorCode.TAXONOMY_NOT_FOUND]: 'Taxonomy not found',
  [TaxonomyErrorCode.CATEGORY_NOT_FOUND]: 'Category not found',
  [TaxonomyErrorCode.CLASSIFICATION_NOT_FOUND]: 'Classification not found',
  [TaxonomyErrorCode.NAMESPACE_NOT_FOUND]: 'Namespace not found',
  [TaxonomyErrorCode.ENTITY_NOT_FOUND]: 'Entity not found',
  
  [TaxonomyErrorCode.CATEGORY_IN_USE]: 'Cannot delete category with active classifications',
  [TaxonomyErrorCode.TAXONOMY_VERSION_CONFLICT]: 'Taxonomy version conflict detected',
  [TaxonomyErrorCode.CLASSIFICATION_ALREADY_EXISTS]: 'Entity already classified with this category',
  [TaxonomyErrorCode.CATEGORY_HAS_CHILDREN]: 'Cannot delete category with child categories',
  [TaxonomyErrorCode.DEPRECATED_CATEGORY]: 'Cannot use deprecated category for new classifications',
  
  [TaxonomyErrorCode.INTERNAL_ERROR]: 'Internal server error',
  [TaxonomyErrorCode.DATABASE_ERROR]: 'Database operation failed',
  [TaxonomyErrorCode.CACHE_ERROR]: 'Cache operation failed',
  [TaxonomyErrorCode.SEARCH_ERROR]: 'Search operation failed',
  [TaxonomyErrorCode.AI_SERVICE_ERROR]: 'AI classification service error',
  [TaxonomyErrorCode.EXTERNAL_SERVICE_ERROR]: 'External service integration failed',
  [TaxonomyErrorCode.CLASSIFICATION_ENGINE_ERROR]: 'Classification engine processing failed',
  [TaxonomyErrorCode.IMPORT_PROCESSING_ERROR]: 'Taxonomy import processing failed',
  
  [TaxonomyErrorCode.AUTH_SERVICE_UNAVAILABLE]: 'Authentication service unavailable',
  [TaxonomyErrorCode.AUDIT_SERVICE_UNAVAILABLE]: 'Audit service unavailable',
  [TaxonomyErrorCode.SEARCH_SERVICE_UNAVAILABLE]: 'Search service unavailable',
  [TaxonomyErrorCode.AI_SERVICE_UNAVAILABLE]: 'AI service unavailable',
  [TaxonomyErrorCode.MASTERDATA_SERVICE_UNAVAILABLE]: 'Master data service unavailable'
};

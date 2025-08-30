/**
 * Service Integration Type Definitions for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

// Service adapter base interface
export interface ServiceAdapter {
  serviceName: string;
  port: number;
  baseUrl: string;
  timeout: number;
  retries: number;
}

// Auth service integration (3100)
export interface AuthAdapter extends ServiceAdapter {
  validateToken(token: string): Promise<AuthUser>;
  validatePermission(userId: string, resource: string, action: string): Promise<boolean>;
  getCurrentUser(token: string): Promise<AuthUser>;
}

export interface AuthUser {
  id: string;
  tenantId: string;
  email: string;
  role: UserRole;
  permissions: Permission[];
  metadata?: Record<string, any>;
}

export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  MANAGER = 'manager',
  EDITOR = 'editor',
  VIEWER = 'viewer'
}

export interface Permission {
  resource: string;
  actions: string[];
  conditions?: Record<string, any>;
}

// Audit service integration (3101)
export interface AuditAdapter extends ServiceAdapter {
  logOperation(entry: AuditEntry): Promise<void>;
  logBulkOperation(entries: AuditEntry[]): Promise<void>;
}

export interface AuditEntry {
  tenantId: string;
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  oldData?: Record<string, any>;
  newData?: Record<string, any>;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  correlationId: string;
  timestamp: Date;
}

// API Gateway integration (3000)
export interface ApiGatewayAdapter extends ServiceAdapter {
  get<T>(path: string, params?: any): Promise<T>;
  post<T>(path: string, data?: any): Promise<T>;
  put<T>(path: string, data?: any): Promise<T>;
  delete<T>(path: string): Promise<T>;
  patch<T>(path: string, data?: any): Promise<T>;
}

// MasterData service integration (3200)
export interface MasterDataAdapter extends ServiceAdapter {
  getCountries(): Promise<Country[]>;
  getCurrencies(): Promise<Currency[]>;
  getTimezones(): Promise<Timezone[]>;
  validateLocation(lat: number, lng: number): Promise<LocationInfo>;
}

export interface Country {
  code: string;
  name: string;
  continent: string;
  region?: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
  decimals: number;
}

export interface Timezone {
  name: string;
  offset: string;
  description: string;
}

export interface LocationInfo {
  country: string;
  region: string;
  city: string;
  timezone: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

// AI Labs service integration (3400)
export interface AILabsAdapter extends ServiceAdapter {
  classifyContent(content: string, context?: any): Promise<AIClassificationResult>;
  generateTags(content: string, limit?: number): Promise<string[]>;
  suggestCategories(entityData: any, taxonomyId: string): Promise<CategorySuggestion[]>;
  analyzeContentSentiment(content: string): Promise<SentimentAnalysis>;
}

export interface AIClassificationResult {
  categories: {
    id: string;
    name: string;
    confidence: number;
    reasoning: string;
  }[];
  tags: string[];
  confidence: number;
  processingTimeMs: number;
}

export interface CategorySuggestion {
  categoryId: string;
  categoryName: string;
  confidence: number;
  reasoning: string;
  source: 'content' | 'metadata' | 'similarity' | 'ml_model';
}

export interface SentimentAnalysis {
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  emotions?: string[];
}

// Search service integration (3202)  
export interface SearchAdapter extends ServiceAdapter {
  indexTaxonomy(taxonomy: Taxonomy): Promise<void>;
  indexCategory(category: Category): Promise<void>;
  search(query: string, filters?: SearchFilters): Promise<SearchResult[]>;
  deleteFromIndex(entityType: string, entityId: string): Promise<void>;
}

export interface SearchFilters {
  namespace?: string;
  entityType?: string;
  level?: number;
  limit?: number;
  offset?: number;
}

export interface SearchResult {
  id: string;
  type: 'taxonomy' | 'category';
  name: string;
  description?: string;
  score: number;
  highlights?: string[];
}

// Notification service integration (3300)
export interface NotifyAdapter extends ServiceAdapter {
  sendTaxonomyUpdate(notification: TaxonomyNotification): Promise<void>;
  sendClassificationAlert(notification: ClassificationNotification): Promise<void>;
}

export interface TaxonomyNotification {
  tenantId: string;
  userId?: string;
  type: 'taxonomy_created' | 'taxonomy_updated' | 'category_created' | 'category_updated';
  title: string;
  message: string;
  data?: Record<string, any>;
  channels: ('email' | 'sms' | 'push' | 'whatsapp')[];
}

export interface ClassificationNotification {
  tenantId: string;
  userId?: string;
  entityType: string;
  entityId: string;
  categoryName: string;
  confidence: number;
  title: string;
  message: string;
  channels: ('email' | 'sms' | 'push' | 'whatsapp')[];
}

// Request context type (used throughout application)
export interface RequestContext {
  correlationId: string;
  tenantId: string;
  userId?: string;
  userRole?: UserRole;
  ipAddress?: string;
  userAgent?: string;
  path: string;
  method: string;
  timestamp: Date;
}

// Service response wrapper
export interface ServiceResponse<T> {
  success: boolean;
  data?: T;
  error?: ServiceError;
  correlationId: string;
  timestamp: string;
}

export interface ServiceError {
  code: string;
  message: string;
  details?: any;
  retryable: boolean;
}

// Event payload types for AsyncAPI
export interface TaxonomyEventPayload {
  tenantId: string;
  taxonomyId: string;
  action: 'created' | 'updated' | 'deleted';
  data: Partial<Taxonomy>;
  metadata?: Record<string, any>;
  timestamp: string;
  correlationId: string;
}

export interface CategoryEventPayload {
  tenantId: string;
  taxonomyId: string;
  categoryId: string;
  action: 'created' | 'updated' | 'deleted' | 'moved';
  data: Partial<Category>;
  metadata?: Record<string, any>;
  timestamp: string;
  correlationId: string;
}

export interface ClassificationEventPayload {
  tenantId: string;
  entityType: string;
  entityId: string;
  categoryId: string;
  action: 'assigned' | 'removed' | 'updated';
  confidence: number;
  source: ClassificationSource;
  metadata?: Record<string, any>;
  timestamp: string;
  correlationId: string;
}

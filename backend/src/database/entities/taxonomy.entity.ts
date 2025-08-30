/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Taxonomy Entity Definition
 * Service: taxonomy (3201)
 */

export interface TaxonomyEntity {
  id: string;
  tenant_id: string;
  namespace: string;
  entity_type: string;
  name: string;
  description?: string;
  status: string;
  metadata: any;
  version: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
  created_by?: string;
  updated_by?: string;
  deleted_by?: string;
}

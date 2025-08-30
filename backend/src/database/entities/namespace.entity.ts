/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Namespace Entity Definition
 * Service: taxonomy (3201)
 */

export interface NamespaceEntity {
  name: string;
  description?: string;
  type: string;
  editable: boolean;
  metadata: any;
  version: number;
  created_at: Date;
  updated_at: Date;
  created_by?: string;
  updated_by?: string;
}

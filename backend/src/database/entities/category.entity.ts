/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Category Entity Definition
 * Service: taxonomy (3201)
 */

import { Decimal } from '@prisma/client/runtime/library';

export interface CategoryEntity {
  id: string;
  tenant_id: string;
  taxonomy_id: string;
  parent_id?: string;
  name: string;
  slug: string;
  description?: string;
  level: number;
  path: string;
  sort_order: number;
  is_leaf: boolean;
  metadata: any;
  icon_url?: string;
  color?: string;
  synonyms: string[];
  ai_generated: boolean;
  confidence_score?: Decimal;
  version: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
  created_by?: string;
  updated_by?: string;
  deleted_by?: string;
  usage_count?: number; // Added by repository when requested
}

/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Classification Entity Definition
 * Service: taxonomy (3201)
 */

import { Decimal } from '@prisma/client/runtime/library';

export interface ClassificationEntity {
  id: string;
  tenant_id: string;
  entity_type: string;
  entity_id: string;
  category_id: string;
  confidence_score: Decimal;
  assigned_by: string;
  assignment_context: any;
  status: string;
  expires_at?: Date;
  version: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
  created_by?: string;
  updated_by?: string;
  deleted_by?: string;
}

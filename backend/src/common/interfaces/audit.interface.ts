/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Audit Interfaces
 * Service: taxonomy (3201)
 */

export interface AuditLogRequest {
  tenant_id: string;
  user_id?: string;
  action: string;
  resource_type: string;
  resource_id: string;
  old_data?: Record<string, any>;
  new_data?: Record<string, any>;
  metadata?: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  correlation_id: string;
}

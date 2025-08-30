/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Authentication Interfaces
 * Service: taxonomy (3201)
 */

export interface UserContext {
  id: string;
  tenantId: string;
  email: string;
  permissions: string[];
  correlationId: string;
  metadata: Record<string, any>;
}

export interface TenantContext {
  id: string;
  name: string;
  plan: string;
  features: string[];
}

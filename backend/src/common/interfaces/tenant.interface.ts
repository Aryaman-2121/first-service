export interface TenantContext {
  id: string;
  name?: string;
  slug?: string;
  features?: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  tenantId: string;
}

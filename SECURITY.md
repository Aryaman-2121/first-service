# Security Policy - Taxonomy Service

## Security Overview

The taxonomy service handles sensitive classification data and integrates with multiple platform services requiring enterprise-grade security measures.

## Reporting Security Vulnerabilities

### How to Report
1. **Email:** security@eventzr.com
2. **Subject:** [SECURITY] Taxonomy Service - Brief Description
3. **Include:** 
   - Detailed description of vulnerability
   - Steps to reproduce
   - Potential impact assessment
   - Suggested remediation (if known)

### Response Timeline
- **Acknowledgment:** Within 24 hours
- **Initial Assessment:** Within 72 hours
- **Resolution Plan:** Within 7 days
- **Fix Deployment:** Based on severity (1 hour - 30 days)

### Severity Classification
| Level | Response Time | Description |
|-------|---------------|-------------|
| **CRITICAL** | 1-4 hours | Remote code execution, authentication bypass |
| **HIGH** | 24-48 hours | Data exposure, privilege escalation |
| **MEDIUM** | 7-14 days | Information disclosure, DoS potential |
| **LOW** | 30 days | Minor information leaks, non-critical issues |

## Security Architecture

### Authentication & Authorization
- **JWT Authentication:** All API endpoints require valid JWT tokens from auth:3100
- **Multi-Tenant Isolation:** Row Level Security (RLS) policies enforce tenant separation
- **Role-Based Access:** Fine-grained permissions based on user roles and tenant membership
- **API Key Validation:** Additional API key validation for external integrations

### Data Protection
- **Encryption at Rest:** All database data encrypted using AWS RDS encryption
- **Encryption in Transit:** TLS 1.3 for all API communications
- **Field-Level Encryption:** Sensitive metadata fields encrypted using KMS keys
- **PII Handling:** No personal identification data stored (delegated to user service)

### Input Validation & Sanitization

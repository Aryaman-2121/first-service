#!/bin/bash
# Copyright (c) 2025 Eventful India Marketing Services, India
# Documentation Generation Script - Taxonomy Service
# Service: taxonomy (3201)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }

SERVICE_NAME="taxonomy"
SERVICE_PORT="3201"

log_info "=== Generating Documentation for Taxonomy Service ==="

# Generate API documentation from OpenAPI
generate_api_docs() {
    log_info "Generating API documentation..."
    
    cd "$PROJECT_ROOT"
    
    # Install documentation tools if needed
    if ! command -v redoc-cli >/dev/null 2>&1; then
        npm install -g redoc-cli
    fi
    
    # Generate HTML API documentation
    redoc-cli build contracts/api/openapi.unified.json \
        --output docs/api/api-documentation.html \
        --title "Taxonomy Service API Documentation" \
        --template docs/templates/redoc-template.hbs 2>/dev/null || \
    redoc-cli build contracts/api/openapi.unified.json \
        --output docs/api/api-documentation.html \
        --title "Taxonomy Service API Documentation"
    
    # Generate markdown API docs for README integration
    npx swagger-codegen-cli generate \
        -i contracts/api/openapi.unified.json \
        -l markdown \
        -o docs/api/markdown/ \
        --additional-properties projectName="Taxonomy Service",projectVersion="1.0.0" 2>/dev/null || \
    log_warning "swagger-codegen-cli not available, skipping markdown generation"
    
    # Generate Postman collection
    npx openapi-to-postman \
        -s contracts/api/openapi.unified.json \
        -o docs/api/taxonomy-postman-collection.json \
        --pretty 2>/dev/null || \
    log_warning "openapi-to-postman not available, skipping collection generation"
    
    log_success "API documentation generated"
}

# Generate architecture documentation
generate_architecture_docs() {
    log_info "Generating architecture documentation..."
    
    # Create architecture overview
    cat > docs/architecture/service-architecture.md << 'EOF'
# Taxonomy Service Architecture

## Service Overview

The taxonomy service provides entity-specific taxonomies and categorization system for events, venues, and content across the Eventzr platform.

**Service Details:**
- **Name:** taxonomy
- **Port:** 3201
- **Category:** data
- **Sequence:** 4
- **Registry:** eventzr-master-registry-clean-verified.md

## Architecture Components

### Database Layer
- **Primary Store:** PostgreSQL Aurora Serverless v2 (Cluster 3)
- **Cache Layer:** Redis with 300s TTL
- **Search Engine:** Elasticsearch with taxonomy index
- **Multi-Tenancy:** Row Level Security (RLS) policies

### API Layer
- **REST API:** 7 endpoints with JWT authentication
- **GraphQL:** Advanced taxonomy queries
- **Rate Limiting:** 600 RPM as per registry
- **Event Publishing:** ez.data.taxonomy.updated

### Business Logic
- **Hierarchical Categories:** Up to 8 levels deep with tree operations
- **AI Classification:** Integration with ailabs service (3400)
- **Multi-Namespace:** Support for core, app, system, tenant, marketplace
- **Bulk Operations:** Efficient batch processing with job queues

## Service Dependencies

### Upstream Synchronous
- **secrets-kms (3902):** Configuration and secrets management
- **masterdata (3200):** Reference data and validation

### Downstream Services (Inferred)
- **search (3202):** Taxonomy indexing and search functionality

## Security & Compliance
- **Authentication:** JWT via auth service (3100)
- **Audit Logging:** All operations via audit service (3101)
- **Data Privacy:** Multi-tenant isolation with RLS
- **Rate Limiting:** Per-tenant quota enforcement

## Performance Characteristics
- **SLO Targets:** 99.9% uptime, 400ms read, 700ms write
- **Scalability:** Auto-scaling based on request volume
- **Caching:** Redis cache with intelligent invalidation
- **Database:** Optimized with materialized views and indexes

## Event Architecture
- **Events Published:** taxonomy.updated for real-time synchronization
- **Event Schema:** AsyncAPI 3.0 with Avro serialization
- **Retention:** 90 days as per registry configuration

EOF

    # Generate database schema documentation
    cat > docs/architecture/database-schema.md << 'EOF'
# Taxonomy Database Schema

## Overview
Multi-tenant PostgreSQL schema with Row Level Security for hierarchical taxonomy management.

## Core Tables

### taxonomies
Primary taxonomy definitions with namespace organization.

**Key Features:**
- Multi-tenant with RLS policies
- Namespace-based organization (core, app, system, tenant, marketplace)
- Version control with status lifecycle
- AI metadata support

### categories  
Hierarchical category structure with tree operations.

**Key Features:**
- Self-referential hierarchy (parent_id)
- Materialized path for efficient queries
- Level-based organization (max 8 levels)
- AI confidence scoring
- Soft delete with deleted_at

### classifications
Entity-to-category mappings with confidence tracking.

**Key Features:**
- Polymorphic entity relationships
- Confidence scoring for AI classifications
- Assignment context tracking
- Expiration support for temporary classifications

## Database Views

### taxonomy_hierarchy_view
Materialized view for efficient hierarchy queries.

### category_usage_stats
Real-time usage statistics for analytics.

## Indexing Strategy
- **Primary Indexes:** UUID primary keys with B-tree
- **Tenant Indexes:** tenant_id for RLS performance
- **Hierarchy Indexes:** parent_id, level, path for tree queries
- **Search Indexes:** GIN indexes for full-text search

## RLS Policies
- **tenant_isolation:** Ensures tenant data separation
- **tenant_admin:** Admin override capabilities
- **public_read:** Read-only access for public taxonomies

EOF

    log_success "Architecture documentation generated"
}

# Generate development documentation
generate_dev_docs() {
    log_info "Generating development documentation..."
    
    cat > docs/development/getting-started.md << 'EOF'
# Getting Started - Taxonomy Service Development

## Quick Start


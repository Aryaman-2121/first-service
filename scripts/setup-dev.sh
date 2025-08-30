#!/bin/bash
# Copyright (c) 2025 Eventful India Marketing Services, India
# Development Environment Setup - Taxonomy Service
# Service: taxonomy (3201)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging
log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Service configuration
SERVICE_NAME="taxonomy"
SERVICE_PORT="3201"
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/taxonomy_dev"
REDIS_URL="redis://localhost:6379/1"

log_info "Setting up development environment for $SERVICE_NAME service"

# Check prerequisites
check_prerequisites() {
    log_info "Checking prerequisites..."
    
    command -v node >/dev/null 2>&1 || { log_error "Node.js is required but not installed. Aborting."; exit 1; }
    command -v npm >/dev/null 2>&1 || { log_error "npm is required but not installed. Aborting."; exit 1; }
    command -v docker >/dev/null 2>&1 || { log_error "Docker is required but not installed. Aborting."; exit 1; }
    command -v docker-compose >/dev/null 2>&1 || { log_error "Docker Compose is required but not installed. Aborting."; exit 1; }
    
    # Check Node.js version
    NODE_VERSION=$(node -v | sed 's/v//')
    NODE_MAJOR=$(echo "$NODE_VERSION" | cut -d. -f1)
    if [[ "$NODE_MAJOR" -lt 18 ]]; then
        log_error "Node.js 18.0.0 or higher is required. Current version: $NODE_VERSION"
        exit 1
    fi
    
    log_success "All prerequisites satisfied"
}

# Setup environment files
setup_environment() {
    log_info "Setting up environment configuration..."
    
    # Copy environment templates
    if [[ ! -f "$PROJECT_ROOT/.env" ]]; then
        if [[ -f "$PROJECT_ROOT/.env.sample" ]]; then
            cp "$PROJECT_ROOT/.env.sample" "$PROJECT_ROOT/.env"
            log_success "Created .env from template"
        else
            log_warning ".env.sample not found, will create .env manually"
        fi
    else
        log_warning ".env already exists, skipping"
    fi
    
    # Update environment with service-specific values
    cat > "$PROJECT_ROOT/.env" << EOF
# Taxonomy Service Development Environment
NODE_ENV=development
PORT=$SERVICE_PORT
SERVICE_NAME=$SERVICE_NAME

# Database configuration
DATABASE_URL=$DATABASE_URL
DATABASE_MAX_CONNECTIONS=10
DATABASE_SSL=false

# Redis configuration  
REDIS_URL=$REDIS_URL
REDIS_TTL=300

# Service dependencies
AUTH_SERVICE_URL=http://localhost:3100
AUDIT_SERVICE_URL=http://localhost:3101
MASTERDATA_SERVICE_URL=http://localhost:3200
SECRETS_KMS_SERVICE_URL=http://localhost:3902
AILABS_SERVICE_URL=http://localhost:3400
SEARCH_SERVICE_URL=http://localhost:3202

# Development settings
LOG_LEVEL=debug
ENABLE_CORS=true
ENABLE_SWAGGER=true
ENABLE_PLAYGROUND=true

# Performance tuning
REQUEST_TIMEOUT=5000
MAX_REQUEST_SIZE=10mb
COMPRESSION_ENABLED=true

# Security
JWT_SECRET=dev-jwt-secret-change-in-production
API_KEY=dev-api-key
TENANT_HEADER=x-tenant-id

# Monitoring
HEALTH_CHECK_ENABLED=true
METRICS_ENABLED=true
TRACING_ENABLED=true
SENTRY_DSN=

# Feature flags
ENABLE_AI_CLASSIFICATION=true
ENABLE_BULK_OPERATIONS=true
ENABLE_SEARCH_INDEX=true
CACHE_ENABLED=true
EOF
    
    log_success "Environment configuration completed"
}

# Start local services
start_dependencies() {
    log_info "Starting local dependencies..."
    
    cd "$PROJECT_ROOT"
    
    # Start dependencies with healthcheck wait
    docker-compose up -d postgres redis
    
    # Wait for PostgreSQL
    log_info "Waiting for PostgreSQL to be ready..."
    timeout 60s bash -c 'until docker-compose exec -T postgres pg_isready -U postgres; do sleep 2; done'
    
    # Wait for Redis
    log_info "Waiting for Redis to be ready..."
    timeout 30s bash -c 'until docker-compose exec -T redis redis-cli ping | grep -q PONG; do sleep 2; done'
    
    log_success "All dependencies are ready"
}

# Install dependencies
install_dependencies() {
    log_info "Installing Node.js dependencies..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Install backend dependencies
    npm ci
    
    # Install Prisma CLI globally if not exists
    if ! command -v prisma >/dev/null 2>&1; then
        npm install -g prisma
        log_success "Installed Prisma CLI globally"
    fi
    
    log_success "Dependencies installed"
}

# Setup database
setup_database() {
    log_info "Setting up development database..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Generate Prisma client
    npx prisma generate
    
    # Run database migrations
    npx prisma migrate reset --force
    
    # Apply development seeds
    npx prisma db seed
    
    log_success "Database setup completed"
}

# Setup search index
setup_search() {
    log_info "Setting up Elasticsearch indexes..."
    
    # Create taxonomy index with mapping
    curl -X PUT "localhost:9200/taxonomy" -H 'Content-Type: application/json' -d @- << 'EOF'
{
  "settings": {
    "number_of_shards": 1,
    "number_of_replicas": 0,
    "analysis": {
      "analyzer": {
        "taxonomy_analyzer": {
          "tokenizer": "standard",
          "filter": ["lowercase", "stop", "snowball"]
        }
      }
    }
  },
  "mappings": {
    "properties": {
      "tenant_id": { "type": "keyword" },
      "namespace": { "type": "keyword" },
      "entity_type": { "type": "keyword" },
      "name": { 
        "type": "text",
        "analyzer": "taxonomy_analyzer",
        "fields": {
          "keyword": { "type": "keyword" }
        }
      },
      "description": { 
        "type": "text",
        "analyzer": "taxonomy_analyzer"
      },
      "status": { "type": "keyword" },
      "categories": {
        "type": "nested",
        "properties": {
          "id": { "type": "keyword" },
          "name": { "type": "text", "analyzer": "taxonomy_analyzer" },
          "slug": { "type": "keyword" },
          "level": { "type": "integer" },
          "path": { "type": "keyword" }
        }
      },
      "created_at": { "type": "date" },
      "updated_at": { "type": "date" }
    }
  }
}
EOF
    
    if [[ $? -eq 0 ]]; then
        log_success "Elasticsearch taxonomy index created"
    else
        log_warning "Elasticsearch index creation failed or already exists"
    fi
}

# Validate setup
validate_setup() {
    log_info "Validating development setup..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Run linting
    npm run lint
    
    # Run type checking
    npm run type-check
    
    # Run database connectivity test
    npx prisma db pull --print
    
    # Test service startup
    timeout 30s npm run start:dev &
    SERVICE_PID=$!
    
    sleep 10
    
    # Test health endpoint
    if curl -f "http://localhost:$SERVICE_PORT/health" >/dev/null 2>&1; then
        log_success "Service health check passed"
        kill $SERVICE_PID 2>/dev/null || true
    else
        log_error "Service health check failed"
        kill $SERVICE_PID 2>/dev/null || true
        exit 1
    fi
    
    log_success "Development environment validation completed"
}

# Main execution
main() {
    log_info "=== Taxonomy Service Development Setup ==="
    log_info "Service: $SERVICE_NAME"
    log_info "Port: $SERVICE_PORT"
    log_info "Registry: eventzr-master-registry-clean-verified.md"
    echo ""
    
    check_prerequisites
    setup_environment
    start_dependencies
    install_dependencies
    setup_database
    validate_setup
    
    echo ""
    log_success "=== DEVELOPMENT ENVIRONMENT READY ==="
    log_info "🚀 Start service: cd backend && npm run start:dev"
    log_info "📊 View docs: http://localhost:$SERVICE_PORT/docs"
    log_info "🔍 Health check: http://localhost:$SERVICE_PORT/health"
    log_info "🗄️ Database: $DATABASE_URL"
    log_info "⚡ Redis: $REDIS_URL"
    log_info "🔎 Elasticsearch: http://localhost:9200"
    echo ""
    log_info "Run 'make dev' for continuous development workflow"
}

# Execute if run directly
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi

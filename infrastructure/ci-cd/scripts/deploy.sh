#!/bin/bash

# Copyright (c) 2025 Eventful India Marketing Services, India
# Deployment Script - Taxonomy Service
# Service: taxonomy (3201)

set -euo pipefail

# Service metadata
readonly SERVICE_NAME="taxonomy"
readonly SERVICE_PORT="3201"
readonly SERVICE_CATEGORY="data"

# Color output
readonly RED='\033[0;31m'
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[1;33m'
readonly BLUE='\033[0;34m'
readonly NC='\033[0m' # No Color

# Logging functions
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Validation function
validate_environment() {
    local env=$1
    
    case $env in
        development|staging|production)
            log_info "Environment validation passed: $env"
            ;;
        *)
            log_error "Invalid environment: $env. Must be development, staging, or production"
            exit 1
            ;;
    esac
}

# Pre-deployment checks
run_pre_deployment_checks() {
    local environment=$1
    
    log_info "🔍 Running pre-deployment checks for $environment..."
    
    # Check AWS credentials
    if ! aws sts get-caller-identity > /dev/null 2>&1; then
        log_error "AWS credentials not configured"
        exit 1
    fi
    log_success "AWS credentials validated"
    
    # Check Terraform
    if ! command -v terraform &> /dev/null; then
        log_error "Terraform not installed"
        exit 1
    fi
    log_success "Terraform available"
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        log_error "Node.js not installed"
        exit 1
    fi
    log_success "Node.js available"
    
    # Validate contracts
    if [[ -f "contracts/api/openapi.v1.json" ]]; then
        npx @apidevtools/swagger-cli validate contracts/api/openapi.v1.json
        log_success "OpenAPI contract validated"
    else
        log_error "OpenAPI contract not found"
        exit 1
    fi
    
    # Check database schema
    if [[ -f "database/schema.prisma" ]]; then
        cd backend && npx prisma validate && cd ..
        log_success "Prisma schema validated"
    else
        log_error "Prisma schema not found"  
        exit 1
    fi
}

# Build application
build_application() {
    log_info "🔨 Building taxonomy service..."
    
    cd backend
    
    # Install dependencies
    npm ci
    log_success "Dependencies installed"
    
    # Generate Prisma client
    npx prisma generate
    log_success "Prisma client generated"
    
    # Build application
    npm run build
    log_success "Application built"
    
    # Create deployment package
    zip -r ../dist/taxonomy-$(git rev-parse --short HEAD).zip dist/ package.json prisma/
    log_success "Deployment package created"
    
    cd ..
}

# Deploy infrastructure
deploy_infrastructure() {
    local environment=$1
    local cloud=${2:-"aws"}
    
    log_info "☁️ Deploying infrastructure to $cloud for $environment..."
    
    cd infrastructure/terraform/$cloud
    
    # Initialize Terraform
    terraform init
    log_success "Terraform initialized"
    
    # Create Terraform plan
    terraform plan \
        -var="environment=$environment" \
        -out=tfplan
    log_success "Terraform plan created"
    
    # Apply infrastructure changes
    if [[ "${AUTO_APPROVE:-false}" == "true" ]]; then
        terraform apply -auto-approve tfplan
    else
        log_warning "Review the plan above and confirm deployment"
        read -p "Apply infrastructure changes? (y/N): " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            terraform apply tfplan
        else
            log_warning "Deployment cancelled by user"
            exit 1
        fi
    fi
    
    log_success "Infrastructure deployed to $cloud"
    cd ../../..
}

# Deploy application code
deploy_application() {
    local environment=$1
    
    log_info "🚀 Deploying application to $environment..."
    
    # Get Lambda function name
    local function_name="taxonomy-$environment"
    
    # Update Lambda function code
    aws lambda update-function-code \
        --function-name "$function_name" \
        --zip-file "fileb://dist/taxonomy-$(git rev-parse --short HEAD).zip"
    
    log_success "Lambda function updated"
    
    # Apply database migrations
    cd backend
    DATABASE_URL=$(aws secretsmanager get-secret-value \
        --secret-id "taxonomy/database/$environment" \
        --query SecretString \
        --output text | jq -r '.DATABASE_URL') \
    npx prisma migrate deploy
    log_success "Database migrations applied"
    cd ..
    
    # Warm up function
    aws lambda invoke \
        --function-name "$function_name" \
        --payload '{"path": "/health", "httpMethod": "GET"}' \
        response.json
    
    if grep -q '"statusCode": 200' response.json; then
        log_success "Function warmup successful"
    else
        log_error "Function warmup failed"
        cat response.json
        exit 1
    fi
    
    rm -f response.json
}

# Post-deployment validation
validate_deployment() {
    local environment=$1
    
    log_info "✅ Validating deployment for $environment..."
    
    # Health check
    local api_url
    if [[ "$environment" == "production" ]]; then
        api_url="https://api.eventzr.com/v1/taxonomy"
    else
        api_url="https://api.$environment.eventzr.com/v1/taxonomy"
    fi
    
    # Test health endpoint
    if curl -f "$api_url/health" > /dev/null 2>&1; then
        log_success "Health check passed"
    else
        log_error "Health check failed"
        exit 1
    fi
    
    # Test authenticated endpoint (if test token available)
    if [[ -n "${TEST_JWT_TOKEN:-}" ]]; then
        if curl -f -H "Authorization: Bearer $TEST_JWT_TOKEN" \
               -H "X-Tenant-Id: test-tenant" \
               "$api_url/categories" > /dev/null 2>&1; then
            log_success "Authenticated endpoint test passed"
        else
            log_warning "Authenticated endpoint test failed (expected in some environments)"
        fi
    fi
    
    log_success "Deployment validation completed"
}

# Rollback function
rollback_deployment() {
    local environment=$1
    local version=${2:-""}
    
    log_warning "🔄 Rolling back taxonomy service in $environment..."
    
    if [[ -z "$version" ]]; then
        log_error "Rollback version required"
        exit 1
    fi
    
    # Get previous deployment package
    if [[ -f "dist/taxonomy-$version.zip" ]]; then
        aws lambda update-function-code \
            --function-name "taxonomy-$environment" \
            --zip-file "fileb://dist/taxonomy-$version.zip"
        log_success "Rollback completed to version $version"
    else
        log_error "Rollback package not found: taxonomy-$version.zip"
        exit 1
    fi
}

# Main execution
main() {
    local command=${1:-"deploy"}
    local environment=${2:-"development"}
    local cloud=${3:-"aws"}
    
    log_info "🎯 Taxonomy Service Deployment Script"
    log_info "Service: $SERVICE_NAME (port $SERVICE_PORT)"
    log_info "Command: $command"
    log_info "Environment: $environment"
    log_info "Cloud: $cloud"
    echo
    
    validate_environment "$environment"
    
    case $command in
        "deploy")
            run_pre_deployment_checks "$environment"
            build_application
            deploy_infrastructure "$environment" "$cloud"
            deploy_application "$environment"
            validate_deployment "$environment"
            log_success "🎉 Deployment completed successfully!"
            ;;
        "infrastructure-only")
            run_pre_deployment_checks "$environment"
            deploy_infrastructure "$environment" "$cloud"
            log_success "🎉 Infrastructure deployment completed!"
            ;;
        "application-only")
            build_application
            deploy_application "$environment"
            validate_deployment "$environment"
            log_success "🎉 Application deployment completed!"
            ;;
        "rollback")
            local version=$4
            rollback_deployment "$environment" "$version"
            validate_deployment "$environment"
            log_success "🎉 Rollback completed!"
            ;;
        "validate")
            validate_deployment "$environment"
            log_success "🎉 Validation completed!"
            ;;
        *)
            log_error "Unknown command: $command"
            log_info "Usage: $0 {deploy|infrastructure-only|application-only|rollback|validate} {environment} {cloud} [version]"
            exit 1
            ;;
    esac
}

# Script entry point
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi

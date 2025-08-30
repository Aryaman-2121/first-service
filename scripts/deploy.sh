#!/bin/bash
# Copyright (c) 2025 Eventful India Marketing Services, India
# Deployment Automation Script - Taxonomy Service
# Service: taxonomy (3201)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

# Configuration
SERVICE_NAME="taxonomy"
SERVICE_PORT="3201"
DEFAULT_ENVIRONMENT="staging"

# Usage
usage() {
    cat << EOF
Usage: $0 [OPTIONS] ENVIRONMENT

Deploy taxonomy service to specified environment

ARGUMENTS:
    ENVIRONMENT     Target environment (dev|staging|production)

OPTIONS:
    -h, --help      Show this help message
    -v, --version   Deploy specific version (default: latest)
    -f, --force     Force deployment without confirmation
    --dry-run       Show deployment plan without executing
    --rollback      Rollback to previous version

EXAMPLES:
    $0 staging                    # Deploy latest to staging
    $0 production -v v1.2.3      # Deploy specific version to production
    $0 staging --dry-run         # Show deployment plan for staging
    $0 production --rollback     # Rollback production deployment

EOF
}

# Logging functions
log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }
log_step() { echo -e "${CYAN}[STEP]${NC} $1"; }

# Parse command line arguments
ENVIRONMENT=""
VERSION="latest"
FORCE=false
DRY_RUN=false
ROLLBACK=false

while [[ $# -gt 0 ]]; do
    case $1 in
        -h|--help)
            usage
            exit 0
            ;;
        -v|--version)
            VERSION="$2"
            shift 2
            ;;
        -f|--force)
            FORCE=true
            shift
            ;;
        --dry-run)
            DRY_RUN=true
            shift
            ;;
        --rollback)
            ROLLBACK=true
            shift
            ;;
        dev|staging|production)
            ENVIRONMENT="$1"
            shift
            ;;
        *)
            log_error "Unknown option: $1"
            usage
            exit 1
            ;;
    esac
done

# Validate environment
if [[ -z "$ENVIRONMENT" ]]; then
    log_error "Environment is required"
    usage
    exit 1
fi

if [[ "$ENVIRONMENT" != "dev" && "$ENVIRONMENT" != "staging" && "$ENVIRONMENT" != "production" ]]; then
    log_error "Environment must be one of: dev, staging, production"
    exit 1
fi

log_info "=== Taxonomy Service Deployment ==="
log_info "Service: $SERVICE_NAME"
log_info "Port: $SERVICE_PORT"
log_info "Environment: $ENVIRONMENT"
log_info "Version: $VERSION"
log_info "Registry: eventzr-master-registry-clean-verified.md"
echo ""

# Pre-deployment validation
validate_deployment() {
    log_step "Running pre-deployment validation..."
    
    # Validate environment file exists
    ENV_FILE="$PROJECT_ROOT/.env.$ENVIRONMENT"
    if [[ ! -f "$ENV_FILE" ]]; then
        log_error "Environment file not found: $ENV_FILE"
        exit 1
    fi
    
    # Load environment variables
    source "$ENV_FILE"
    
    # Validate required environment variables
    required_vars=(
        "DATABASE_URL"
        "REDIS_URL"
        "JWT_SECRET"
        "API_KEY"
    )
    
    for var in "${required_vars[@]}"; do
        if [[ -z "${!var:-}" ]]; then
            log_error "Required environment variable not set: $var"
            exit 1
        fi
    done
    
    # Validate AWS credentials for non-dev environments
    if [[ "$ENVIRONMENT" != "dev" ]]; then
        aws sts get-caller-identity >/dev/null 2>&1 || {
            log_error "AWS credentials not configured"
            exit 1
        }
    fi
    
    log_success "Pre-deployment validation passed"
}

# Build service
build_service() {
    log_step "Building taxonomy service..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Install dependencies
    npm ci --production=false
    
    # Run tests
    npm run test
    
    # Build service
    npm run build
    
    # Generate Prisma client
    npx prisma generate
    
    log_success "Service build completed"
}

# Deploy infrastructure
deploy_infrastructure() {
    log_step "Deploying infrastructure for $ENVIRONMENT..."
    
    cd "$PROJECT_ROOT/infrastructure/terraform/aws"
    
    # Initialize Terraform if needed
    terraform init
    
    # Select workspace
    terraform workspace select "$ENVIRONMENT" || terraform workspace new "$ENVIRONMENT"
    
    # Plan infrastructure changes
    if [[ "$DRY_RUN" == "true" ]]; then
        terraform plan -var-file="environments/$ENVIRONMENT.tfvars"
        return 0
    fi
    
    # Apply infrastructure
    if [[ "$FORCE" == "true" ]]; then
        terraform apply -auto-approve -var-file="environments/$ENVIRONMENT.tfvars"
    else
        terraform apply -var-file="environments/$ENVIRONMENT.tfvars"
    fi
    
    log_success "Infrastructure deployment completed"
}

# Deploy database migrations
deploy_database() {
    log_step "Deploying database changes..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Load environment
    source "$PROJECT_ROOT/.env.$ENVIRONMENT"
    
    # Deploy schema changes
    npx prisma migrate deploy
    
    # If staging or production, apply production seeds
    if [[ "$ENVIRONMENT" == "staging" || "$ENVIRONMENT" == "production" ]]; then
        npx prisma db seed -- --environment="$ENVIRONMENT"
    fi
    
    log_success "Database deployment completed"
}

# Deploy Lambda function
deploy_lambda() {
    log_step "Deploying Lambda function..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Package Lambda
    npm run package:lambda
    
    # Deploy using AWS CLI
    aws lambda update-function-code \
        --function-name "taxonomy-$ENVIRONMENT" \
        --zip-file fileb://dist/lambda.zip \
        --region us-east-1
    
    # Update function configuration
    aws lambda update-function-configuration \
        --function-name "taxonomy-$ENVIRONMENT" \
        --timeout 30 \
        --memory-size 512 \
        --region us-east-1
    
    # Wait for function to be ready
    aws lambda wait function-updated \
        --function-name "taxonomy-$ENVIRONMENT" \
        --region us-east-1
    
    log_success "Lambda function deployed"
}

# Deploy API Gateway
deploy_api_gateway() {
    log_step "Deploying API Gateway configuration..."
    
    # Import OpenAPI specification
    aws apigatewayv2 reimport-api \
        --api-id "$(terraform output -raw api_gateway_id)" \
        --body fileb://"$PROJECT_ROOT/contracts/api/openapi.unified.json" \
        --region us-east-1
    
    # Deploy API Gateway stage
    aws apigatewayv2 create-deployment \
        --api-id "$(terraform output -raw api_gateway_id)" \
        --description "Taxonomy service deployment - $VERSION" \
        --stage-name "$ENVIRONMENT" \
        --region us-east-1
    
    log_success "API Gateway deployed"
}

# Health checks
run_health_checks() {
    log_step "Running post-deployment health checks..."
    
    # Get service URL from Terraform output
    SERVICE_URL=$(terraform output -raw service_url)
    
    # Basic health check
    if curl -f "$SERVICE_URL/health" >/dev/null 2>&1; then
        log_success "Health check passed"
    else
        log_error "Health check failed"
        return 1
    fi
    
    # API availability check
    if curl -f "$SERVICE_URL/v1/taxonomy/categories?namespace=core&entity_type=event" >/dev/null 2>&1; then
        log_success "API availability check passed"
    else
        log_warning "API availability check failed - may be normal if no data exists"
    fi
    
    # Database connectivity check
    cd "$PROJECT_ROOT/backend"
    if timeout 10s npx prisma db execute --stdin << 'EOF'
SELECT 1 as connectivity_test;
EOF
    then
        log_success "Database connectivity check passed"
    else
        log_error "Database connectivity check failed"
        return 1
    fi
    
    log_success "All health checks completed"
}

# Rollback function
rollback_deployment() {
    log_step "Rolling back deployment..."
    
    # Get previous version from deployment history
    PREVIOUS_VERSION=$(aws lambda list-versions-by-function \
        --function-name "taxonomy-$ENVIRONMENT" \
        --query 'Versions[-2].Version' \
        --output text \
        --region us-east-1)
    
    if [[ "$PREVIOUS_VERSION" == "None" || -z "$PREVIOUS_VERSION" ]]; then
        log_error "No previous version found for rollback"
        exit 1
    fi
    
    log_info "Rolling back to version: $PREVIOUS_VERSION"
    
    # Update alias to point to previous version
    aws lambda update-alias \
        --function-name "taxonomy-$ENVIRONMENT" \
        --name "$ENVIRONMENT" \
        --function-version "$PREVIOUS_VERSION" \
        --region us-east-1
    
    log_success "Rollback completed to version $PREVIOUS_VERSION"
}

# Update monitoring and alerts
update_monitoring() {
    log_step "Updating monitoring configuration..."
    
    # Update CloudWatch alarms
    aws cloudwatch put-metric-alarm \
        --alarm-name "taxonomy-$ENVIRONMENT-high-latency" \
        --alarm-description "Taxonomy service high latency alarm" \
        --metric-name Duration \
        --namespace AWS/Lambda \
        --statistic Average \
        --period 300 \
        --threshold 400.0 \
        --comparison-operator GreaterThanThreshold \
        --dimensions Name=FunctionName,Value="taxonomy-$ENVIRONMENT" \
        --evaluation-periods 2 \
        --treat-missing-data notBreaching \
        --region us-east-1
    
    aws cloudwatch put-metric-alarm \
        --alarm-name "taxonomy-$ENVIRONMENT-error-rate" \
        --alarm-description "Taxonomy service error rate alarm" \
        --metric-name Errors \
        --namespace AWS/Lambda \
        --statistic Sum \
        --period 300 \
        --threshold 10.0 \
        --comparison-operator GreaterThanThreshold \
        --dimensions Name=FunctionName,Value="taxonomy-$ENVIRONMENT" \
        --evaluation-periods 1 \
        --treat-missing-data notBreaching \
        --region us-east-1
    
    log_success "Monitoring configuration updated"
}

# Main deployment workflow
main() {
    # Handle rollback request
    if [[ "$ROLLBACK" == "true" ]]; then
        rollback_deployment
        exit 0
    fi
    
    # Confirmation for production
    if [[ "$ENVIRONMENT" == "production" && "$FORCE" == "false" ]]; then
        echo -e "${YELLOW}WARNING: You are about to deploy to PRODUCTION${NC}"
        echo -e "Service: $SERVICE_NAME"
        echo -e "Version: $VERSION"
        echo ""
        read -p "Are you sure you want to continue? (yes/no): " confirm
        if [[ "$confirm" != "yes" ]]; then
            log_info "Deployment cancelled by user"
            exit 0
        fi
    fi
    
    # Execute deployment steps
    validate_deployment
    
    if [[ "$DRY_RUN" == "false" ]]; then
        build_service
        deploy_infrastructure
        deploy_database
        deploy_lambda
        deploy_api_gateway
        update_monitoring
        run_health_checks
        
        echo ""
        log_success "=== DEPLOYMENT COMPLETED ==="
        log_info "Service: $SERVICE_NAME ($SERVICE_PORT)"
        log_info "Environment: $ENVIRONMENT"
        log_info "Version: $VERSION"
        log_info "URL: $(terraform output -raw service_url)"
        echo ""
        log_info "Monitor deployment: make monitor ENVIRONMENT=$ENVIRONMENT"
    else
        log_info "Dry run completed - no changes made"
    fi
}

# Execute main function
main "$@"

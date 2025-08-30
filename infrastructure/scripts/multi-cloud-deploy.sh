#!/bin/bash

# Copyright (c) 2025 Eventful India Marketing Services, India
# Multi-Cloud Deployment Script - Taxonomy Service
# Deploys taxonomy service across AWS, GCP, and Azure

set -euo pipefail

readonly SERVICE_NAME="taxonomy"
readonly SERVICE_PORT="3201"

# Color output
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[1;33m'
readonly RED='\033[0;31m'
readonly NC='\033[0m'

log_info() { echo -e "${YELLOW}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

deploy_to_cloud() {
    local cloud=$1
    local environment=$2
    
    log_info "🌩️ Deploying to $cloud ($environment)..."
    
    cd "infrastructure/terraform/$cloud"
    
    # Cloud-specific authentication checks
    case $cloud in
        "aws")
            if ! aws sts get-caller-identity > /dev/null 2>&1; then
                log_error "AWS credentials not configured"
                return 1
            fi
            ;;
        "gcp")
            if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | head -1 > /dev/null 2>&1; then
                log_error "GCP credentials not configured"
                return 1
            fi
            ;;
        "azure")
            if ! az account show > /dev/null 2>&1; then
                log_error "Azure credentials not configured"
                return 1
            fi
            ;;
    esac
    
    # Deploy infrastructure
    terraform init
    terraform plan -var="environment=$environment" -out="$cloud-plan"
    
    if [[ "${AUTO_APPROVE:-false}" == "true" ]]; then
        terraform apply -auto-approve "$cloud-plan"
    else
        log_info "Review plan for $cloud and confirm deployment:"
        terraform show "$cloud-plan"
        read -p "Deploy to $cloud? (y/N): " -n 1 -r
        echo
        [[ $REPLY =~ ^[Yy]$ ]] && terraform apply "$cloud-plan" || return 1
    fi
    
    log_success "Deployed to $cloud successfully"
    cd ../../..
}

# Main execution
main() {
    local environment=${1:-"development"}
    local clouds=${2:-"aws"}
    
    log_info "🌍 Multi-Cloud Deployment for $SERVICE_NAME (port $SERVICE_PORT)"
    log_info "Environment: $environment"
    log_info "Clouds: $clouds"
    
    # Parse clouds list
    IFS=',' read -ra CLOUD_LIST <<< "$clouds"
    
    # Deploy to each cloud
    for cloud in "${CLOUD_LIST[@]}"; do
        if deploy_to_cloud "$cloud" "$environment"; then
            log_success "✅ $cloud deployment completed"
        else
            log_error "❌ $cloud deployment failed"
            exit 1
        fi
    done
    
    log_success "🎉 Multi-cloud deployment completed successfully!"
    
    # Display endpoints
    echo
    log_info "📡 Service Endpoints:"
    for cloud in "${CLOUD_LIST[@]}"; do
        case $cloud in
            "aws")
                echo "  AWS: https://api.eventzr.com/v1/taxonomy"
                ;;
            "gcp")
                echo "  GCP: https://api-gcp.eventzr.com/v1/taxonomy"
                ;;
            "azure")
                echo "  Azure: https://api-azure.eventzr.com/v1/taxonomy"
                ;;
        esac
    done
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi

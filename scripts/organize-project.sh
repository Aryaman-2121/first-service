#!/bin/bash
# Copyright (c) 2025 Eventful India Marketing Services, India
# Project Organization Script - Taxonomy Service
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

log_info "=== Organizing Taxonomy Service Project ==="

# Create directory structure
create_directories() {
    log_info "Creating directory structure..."
    
    directories=(
        # Artifact 1 directories
        "contracts/api"
        "contracts/graphql"
        "contracts/asyncapi"
        "contracts/types"
        "contracts/validation"
        "database/migrations"
        "database/seeds"
        "database/views"
        "database/functions"
        
        # Artifact 2 directories  
        "backend/src/modules/taxonomy/controllers"
        "backend/src/modules/taxonomy/services"
        "backend/src/modules/taxonomy/repositories"
        "backend/src/modules/taxonomy/dto"
        "backend/src/modules/category/controllers"
        "backend/src/modules/category/services"
        "backend/src/modules/category/repositories"
        "backend/src/modules/category/dto"
        "backend/src/modules/classification/controllers"
        "backend/src/modules/classification/services"
        "backend/src/modules/classification/repositories"
        "backend/src/modules/classification/dto"
        "backend/src/common/adapters"
        "backend/src/common/guards"
        "backend/src/common/interceptors"
        "backend/src/common/filters"
        "backend/src/common/pipes"
        "backend/src/common/decorators"
        "backend/src/common/enums"
        "backend/src/common/interfaces"
        "backend/src/config"
        "backend/src/database/entities"
        "backend/test/unit"
        "backend/test/integration"
        "backend/test/fixtures"
        
        # Artifact 3 directories
        "infrastructure/terraform/aws"
        "infrastructure/terraform/gcp"
        "infrastructure/terraform/azure"
        "infrastructure/terraform/modules"
        "infrastructure/terraform/environments"
        "infrastructure/ci-cd/.github/workflows"
        "infrastructure/ci-cd/bitbucket"
        "infrastructure/ci-cd/gitlab"
        "infrastructure/docker"
        "infrastructure/kubernetes"
        "infrastructure/monitoring"
        
        # Artifact 4 directories
        "frontend/src/app/taxonomy"
        "frontend/src/components/taxonomy"
        "frontend/src/components/ui"
        "frontend/src/lib/api"
        "frontend/src/lib/stores"
        "frontend/src/lib/hooks"
        "frontend/src/lib/utils"
        "frontend/src/types"
        "frontend/src/stories"
        "frontend/tests/unit"
        "frontend/tests/e2e"
        "frontend/public"
        
        # Artifact 5 directories
        "scripts"
        "docs"
        "docs/api"
        "docs/deployment"
        "docs/development"
        "docs/architecture"
        "docs/troubleshooting"
        "reports"
        "reports/coverage"
        "reports/performance"
        "reports/security"
    )
    
    for dir in "${directories[@]}"; do
        mkdir -p "$PROJECT_ROOT/$dir"
    done
    
    log_success "Directory structure created"
}

# Organize artifacts into proper directories
organize_artifacts() {
    log_info "Organizing artifacts into directory structure..."
    
    cd "$PROJECT_ROOT"
    
    # Function to move files based on @@FILE: markers
    organize_artifact_files() {
        local artifact_file="$1"
        local artifact_number="$2"
        
        if [[ ! -f "$artifact_file" ]]; then
            log_warning "Artifact file not found: $artifact_file"
            return
        fi
        
        # Extract files with @@FILE: markers and organize them
        grep -n "^## @@FILE:" "$artifact_file" | while IFS=':' read -r line_num marker file_path; do
            # Clean up the file path
            file_path=$(echo "$file_path" | sed 's/^## @@FILE: //' | tr -d '\r')
            
            # Create directory if it doesn't exist
            dir_path=$(dirname "$file_path")
            mkdir -p "$dir_path"
            
            # Extract file content
            start_line=$((line_num + 2))  # Skip the @@FILE line and language marker
            
            # Find next @@FILE marker or end of file
            next_file_line=$(grep -n "^## @@FILE:" "$artifact_file" | grep -A 1 "^$line_num:" | tail -1 | cut -d: -f1)
            if [[ "$next_file_line" == "$line_num" ]]; then
                # This is the last file in the artifact
                end_line=$(wc -l < "$artifact_file")
            else
                end_line=$((next_file_line - 1))
            fi
            
            # Extract and save file content
            sed -n "${start_line},${end_line}p" "$artifact_file" | \
                sed '/^
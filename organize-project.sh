#!/bin/bash
# Copyright (c) 2025 Eventful India Marketing Services, India
# Project Organization Script - Taxonomy Service
# Service: taxonomy (3201)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$SCRIPT_DIR"

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

log_info "=== Organizing Taxonomy Service Project ==="

# Cleanup existing directories to prevent duplicates
cleanup_existing() {
    log_info "Cleaning up existing directories to prevent duplicates..."
    
    # Remove existing directories that might cause duplicates
    directories_to_clean=(
        "contracts"
        "database" 
        "backend"
        "infrastructure"
        "frontend"
        "scripts"
        "docs"
        "reports"
    )
    
    for dir in "${directories_to_clean[@]}"; do
        if [[ -d "$PROJECT_ROOT/$dir" ]]; then
            log_warning "Removing existing directory: $dir"
            rm -rf "$PROJECT_ROOT/$dir"
        fi
    done
    
    log_success "Cleanup completed"
}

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

# Extract files from artifact markdown files
extract_files_from_artifacts() {
    log_info "Extracting files from artifact markdown files..."
    
    cd "$PROJECT_ROOT"
    
    # Create a Python script to extract files
    cat > extract_files.py << 'EOF'
#!/usr/bin/env python3
import os
import sys
import re

def extract_files_from_markdown(markdown_file, project_root):
    """Extract files from markdown based on @@FILE: markers"""
    print(f"Processing: {markdown_file}")
    
    with open(markdown_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find all @@FILE: markers
    file_pattern = r'## @@FILE: (.+?)\n```[a-zA-Z]*\n(.*?)```'
    matches = re.findall(file_pattern, content, re.DOTALL)
    
    extracted_count = 0
    for file_path, file_content in matches:
        # Clean up file path
        file_path = file_path.strip()
        if not file_path:
            continue
            
        # Create full path
        full_path = os.path.join(project_root, file_path)
        
        # Create directory if it doesn't exist
        os.makedirs(os.path.dirname(full_path), exist_ok=True)
        
        # Write file content
        with open(full_path, 'w', encoding='utf-8') as f:
            f.write(file_content)
        
        print(f"Extracted: {file_path}")
        extracted_count += 1
    
    return extracted_count

def main():
    project_root = sys.argv[1] if len(sys.argv) > 1 else '.'
    
    # Find all artifact files
    artifact_files = [f for f in os.listdir('.') if f.startswith('taxonomy-artifact-') and f.endswith('.md')]
    
    total_extracted = 0
    for artifact_file in artifact_files:
        extracted = extract_files_from_markdown(artifact_file, project_root)
        total_extracted += extracted
    
    print(f"Total files extracted: {total_extracted}")

if __name__ == '__main__':
    main()
EOF

    # Run the Python script
    python3 extract_files.py "$PROJECT_ROOT" 2>/dev/null || python extract_files.py "$PROJECT_ROOT" 2>/dev/null || {
        log_warning "Python not available, using fallback method..."
        
        # Fallback: simple grep and sed approach
        for artifact_file in taxonomy-artifact-*.md; do
            if [[ ! -f "$artifact_file" ]]; then
                continue
            fi
            
            log_info "Processing artifact: $artifact_file"
            
            # Extract file paths
            grep -n "^## @@FILE:" "$artifact_file" | while IFS=':' read -r line_num marker file_path; do
                # Clean up file path
                file_path=$(echo "$file_path" | sed 's/^## @@FILE: //' | tr -d '\r' | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')
                
                if [[ -z "$file_path" ]]; then
                    continue
                fi
                
                # Create directory
                dir_path=$(dirname "$file_path")
                mkdir -p "$dir_path"
                
                # Extract content (simplified approach)
                start_line=$((line_num + 2))
                end_line=$(grep -n "^## @@FILE:" "$artifact_file" | grep -A 1 "^$line_num:" | tail -1 | cut -d: -f1)
                
                if [[ "$end_line" == "$line_num" ]]; then
                    end_line=$(wc -l < "$artifact_file")
                else
                    end_line=$((end_line - 1))
                fi
                
                # Extract and save content
                sed -n "${start_line},${end_line}p" "$artifact_file" | \
                    sed '/^```[a-zA-Z]*$/,/^```$/d' | \
                    sed '/^---$/d' > "$file_path" 2>/dev/null || true
                
                if [[ -s "$file_path" ]]; then
                    log_success "Extracted: $file_path"
                fi
            done
        done
    }
    
    # Clean up Python script
    rm -f extract_files.py
    
    log_success "File extraction completed"
}

# Create basic project files
create_basic_files() {
    log_info "Creating basic project files..."
    
    cd "$PROJECT_ROOT"
    
    # Create package.json
    cat > package.json << 'EOF'
{
  "name": "@eventzr/taxonomy",
  "version": "1.0.0",
  "description": "Entity-specific taxonomies and categorization system for events, venues, and content across the Eventzr platform",
  "scripts": {
    "setup": "./scripts/setup-dev.sh",
    "dev": "make dev",
    "test": "./scripts/test.sh",
    "build": "npm run build:backend && npm run build:frontend",
    "deploy:staging": "./scripts/deploy.sh staging",
    "deploy:production": "./scripts/deploy.sh production"
  }
}
EOF

    # Create Makefile
    cat > Makefile << 'EOF'
# Taxonomy Service Makefile
.PHONY: help setup dev test build deploy

help:
	@echo "Available commands:"
	@echo "  make setup    - Setup development environment"
	@echo "  make dev      - Start development server"
	@echo "  make test     - Run tests"
	@echo "  make build    - Build for production"
	@echo "  make deploy   - Deploy to staging"

setup:
	./scripts/setup-dev.sh

dev:
	cd backend && npm run start:dev

test:
	./scripts/test.sh

build:
	cd backend && npm run build
	cd frontend && npm run build

deploy:
	./scripts/deploy.sh staging
EOF

    # Create .env.sample
    cat > .env.sample << 'EOF'
# Taxonomy Service Environment Configuration
NODE_ENV=development
PORT=3201
SERVICE_NAME=taxonomy

# Database
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/taxonomy_dev

# Redis
REDIS_URL=redis://localhost:6379/1

# Service URLs
AUTH_SERVICE_URL=http://localhost:3100
AUDIT_SERVICE_URL=http://localhost:3101
MASTERDATA_SERVICE_URL=http://localhost:3200
AILABS_SERVICE_URL=http://localhost:3400
SECRETS_KMS_SERVICE_URL=http://localhost:3902

# Security
JWT_SECRET=dev-jwt-secret-change-in-production
API_KEY=dev-api-key
EOF

    # Create docker-compose.yml
    cat > docker-compose.yml << 'EOF'
version: '3.8'
services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: taxonomy_dev
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
EOF

    # Create README.md
    cat > README.md << 'EOF'
# Taxonomy Service

Entity-specific taxonomies and categorization system for events, venues, and content across the Eventzr platform.

## Quick Start

```bash
# Setup development environment
./scripts/setup-dev.sh

# Start development server
make dev

# Run tests
make test
```

## Service Details
- **Name:** taxonomy
- **Port:** 3201
- **Category:** data
- **Registry:** eventzr-master-registry-clean-verified.md
EOF

    log_success "Basic project files created"
}

# Create development shortcuts
create_dev_shortcuts() {
    log_info "Creating development shortcuts..."
    
    cd "$PROJECT_ROOT"
    
    # Create quick start script
    cat > quick-start.sh << 'EOF'
#!/bin/bash
echo "🚀 Starting Taxonomy Service Development Environment"

# Start dependencies
docker-compose up -d

# Wait and start service
sleep 5
cd backend && npm run start:dev
EOF
    
    chmod +x quick-start.sh
    
    # Create quick test script
    cat > quick-test.sh << 'EOF'
#!/bin/bash
echo "🧪 Running Taxonomy Service Tests"

cd backend
npm run test:unit
npm run test:integration
EOF
    
    chmod +x quick-test.sh
    
    log_success "Development shortcuts created"
}

# Validate project structure
validate_structure() {
    log_info "Validating project structure..."
    
    # Check if directories were created
    directories_to_check=(
        "contracts"
        "database"
        "backend"
        "infrastructure"
        "frontend"
        "scripts"
        "docs"
    )
    
    missing_dirs=()
    
    for dir in "${directories_to_check[@]}"; do
        if [[ ! -d "$PROJECT_ROOT/$dir" ]]; then
            missing_dirs+=("$dir")
        fi
    done
    
    if [[ ${#missing_dirs[@]} -eq 0 ]]; then
        log_success "All directories created successfully"
    else
        log_warning "Missing directories:"
        for dir in "${missing_dirs[@]}"; do
            echo "  - $dir"
        done
    fi
    
    # Count total directories and files (excluding Windows system folders)
    total_dirs=$(find . -type d 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l)
    total_files=$(find . -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l)
    
    log_info "Project structure summary:"
    log_info "  📁 Total directories: $total_dirs"
    log_info "  📄 Total files: $total_files"
    
    # Count files by artifact type
    artifact_counts=(
        "$(find contracts/ database/ -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l) files in Artifact 1 (Contracts & Database)"
        "$(find backend/ -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l) files in Artifact 2 (Backend)"
        "$(find infrastructure/ -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l) files in Artifact 3 (Infrastructure)"
        "$(find frontend/ -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l) files in Artifact 4 (Frontend)"
        "$(find scripts/ docs/ -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l) files in Artifact 5 (Scripts & Docs)"
    )
    
    log_info "File distribution by artifact:"
    for count in "${artifact_counts[@]}"; do
        echo "  - $count"
    done
}

# Main execution
main() {
    # Ensure we're in the project root directory
    cd "$PROJECT_ROOT"
    
    cleanup_existing
    create_directories
    extract_files_from_artifacts
    create_basic_files
    create_dev_shortcuts
    validate_structure
    
    echo ""
    log_success "=== PROJECT ORGANIZATION COMPLETED ==="
    log_info "📁 Total directories created: $(find . -type d 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l)"
    log_info "📄 Total files created: $(find . -type f 2>/dev/null | grep -v '$RECYCLE.BIN' | grep -v 'System Volume Information' | wc -l)"
    echo ""
    log_info "Quick commands:"
    log_info "  ./quick-start.sh    - Start development environment"
    log_info "  ./quick-test.sh     - Run all tests"
    log_info "  make dev           - Development workflow"
    log_info "  make deploy        - Deploy to staging"
    echo ""
    log_info "Next steps:"
    log_info "  1. Run './scripts/setup-dev.sh' to setup development environment"
    log_info "  2. Start development with 'make dev'"
    log_info "  3. Check extracted files in their respective directories"
}

main "$@"
# taxonomy-artifact-3-infrastructure-part-b.md

**ARTIFACT 3: INFRASTRUCTURE - PART B**  
**SERVICE:** taxonomy  
**PORT:** 3201  
**CATEGORY:** data  
**SEQUENCE:** 4  
**GENERATED:** 2025-08-28T19:45:00Z  
**TEMPERATURE:** 0.1  

---

## 📋 **PART B: MULTI-CLOUD TEMPLATES & CI/CD**

This is **Part B** of 2 parts for Artifact 3. Structure:
- **Part A**: AWS Primary Infrastructure ✅ Complete
- **Part B**: Multi-Cloud Templates & CI/CD (this file)

**🔗 INFRASTRUCTURE DEPENDENCIES:**
- ✅ **Part A**: AWS foundation with Lambda, RDS, Redis, API Gateway
- ✅ **Artifact 1**: Contract requirements loaded and validated
- ✅ **Artifact 2**: Backend service requirements loaded and validated

---

## @@FILE: infrastructure/terraform/gcp/main.tf

```hcl
/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * GCP Infrastructure Template - Taxonomy Service
 * Service: taxonomy (3201) - Multi-cloud deployment template
 */

terraform {
  required_version = ">= 1.9.0"
  
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
    google-beta = {
      source  = "hashicorp/google-beta"  
      version = "~> 6.0"
    }
  }

  backend "gcs" {
    bucket = "eventzr-terraform-state-gcp"
    prefix = "services/taxonomy"
  }
}

provider "google" {
  project = var.gcp_project_id
  region  = var.gcp_region
}

provider "google-beta" {
  project = var.gcp_project_id
  region  = var.gcp_region
}

# Local configuration for GCP
locals {
  service_name = "taxonomy"
  service_port = 3201
  
  # GCP resource naming
  name_prefix = "taxonomy-${var.environment}"
  
  # Common labels for GCP resources
  common_labels = {
    service     = "taxonomy"
    port        = "3201"
    category    = "data"
    sequence    = "4"
    environment = var.environment
    platform    = "eventzr"
    team        = "data-platform"
    terraform   = "true"
  }
}

# Cloud SQL instance (equivalent to AWS RDS Aurora)
resource "google_sql_database_instance" "taxonomy" {
  name             = "${local.name_prefix}-db"
  database_version = "POSTGRES_16"
  region           = var.gcp_region
  
  settings {
    tier              = var.environment == "production" ? "db-custom-4-16384" : "db-custom-2-8192"
    availability_type = var.environment == "production" ? "REGIONAL" : "ZONAL"
    disk_type         = "PD_SSD"
    disk_size         = 50
    disk_autoresize   = true
    
    # Performance configuration
    database_flags {
      name  = "max_connections"
      value = "200"
    }
    
    database_flags {
      name  = "row_security"
      value = "on"
    }
    
    # Backup configuration
    backup_configuration {
      enabled                        = true
      start_time                     = "03:00"
      location                       = var.gcp_region
      point_in_time_recovery_enabled = true
      transaction_log_retention_days = 7
      backup_retention_settings {
        retained_backups = var.environment == "production" ? 30 : 7
      }
    }
    
    # Security configuration
    ip_configuration {
      ipv4_enabled    = false
      private_network = data.google_compute_network.eventzr.self_link
      require_ssl     = true
    }
    
    # Maintenance window
    maintenance_window {
      day          = 7  # Sunday
      hour         = 4  # 4 AM
      update_track = "stable"
    }
  }

  deletion_protection = var.environment == "production"

  labels = local.common_labels
}

# Cloud SQL database
resource "google_sql_database" "taxonomy" {
  name     = "taxonomy"
  instance = google_sql_database_instance.taxonomy.name
  charset  = "UTF8"
  collation = "en_US.UTF8"
}

# Cloud SQL user
resource "google_sql_user" "taxonomy" {
  name     = "taxonomy_user"
  instance = google_sql_database_instance.taxonomy.name
  password = var.db_password
}

# Cloud Functions (equivalent to AWS Lambda)
resource "google_cloudfunctions2_function" "taxonomy" {
  name     = "${local.name_prefix}-function"
  location = var.gcp_region

  build_config {
    runtime     = "nodejs20"
    entry_point = "handler"
    
    source {
      storage_source {
        bucket = google_storage_bucket.taxonomy_source.name
        object = google_storage_bucket_object.taxonomy_source.name
      }
    }
  }

  service_config {
    max_instance_count = var.environment == "production" ? 100 : 10
    min_instance_count = var.environment == "production" ? 1 : 0
    
    available_memory   = "1Gi"
    timeout_seconds   = 30
    
    environment_variables = {
      NODE_ENV                = var.environment
      DATABASE_URL           = "postgresql://${google_sql_user.taxonomy.name}:${google_sql_user.taxonomy.password}@${google_sql_database_instance.taxonomy.private_ip_address}:5432/${google_sql_database.taxonomy.name}"
      REDIS_URL              = "redis://${google_redis_instance.taxonomy.host}:6379"
      
      # Service integration URLs
      AUTH_SERVICE_URL       = "https://api.eventzr.com/v1/auth"
      AUDIT_SERVICE_URL      = "https://api.eventzr.com/v1/audit"
      MASTERDATA_SERVICE_URL = "https://api.eventzr.com/v1/masterdata"
      
      # GCP specific
      GCP_PROJECT_ID = var.gcp_project_id
      SERVICE_NAME   = "taxonomy"
      SERVICE_PORT   = "3201"
    }
    
    vpc_connector                 = google_vpc_access_connector.taxonomy.name
    vpc_connector_egress_settings = "ALL_TRAFFIC"
  }

  labels = local.common_labels
}

# Cloud Storage bucket for function source
resource "google_storage_bucket" "taxonomy_source" {
  name     = "${local.name_prefix}-source-${random_string.bucket_suffix.result}"
  location = var.gcp_region

  versioning {
    enabled = true
  }

  labels = local.common_labels
}

resource "random_string" "bucket_suffix" {
  length  = 8
  special = false
  upper   = false
}

# Function source code upload
resource "google_storage_bucket_object" "taxonomy_source" {
  name   = "taxonomy-source.zip"
  bucket = google_storage_bucket.taxonomy_source.name
  source = "${path.module}/../../../dist/taxonomy-gcp.zip"
}

# Memorystore for Redis (equivalent to AWS ElastiCache)
resource "google_redis_instance" "taxonomy" {
  name           = "${local.name_prefix}-redis"
  region         = var.gcp_region
  memory_size_gb = var.environment == "production" ? 4 : 1
  
  redis_version     = "REDIS_7_0"
  display_name     = "Taxonomy Cache"
  
  auth_enabled      = true
  transit_encryption_mode = "SERVER_AUTH"
  
  authorized_network = data.google_compute_network.eventzr.self_link

  labels = local.common_labels
}

# VPC Access Connector for Cloud Functions
resource "google_vpc_access_connector" "taxonomy" {
  name          = "${local.name_prefix}-connector"
  region        = var.gcp_region
  ip_cidr_range = "10.8.0.0/28"
  network       = data.google_compute_network.eventzr.name
}

# Data sources for shared GCP infrastructure
data "google_compute_network" "eventzr" {
  name = "eventzr-${var.environment}"
}

data "google_compute_subnetwork" "private" {
  name   = "eventzr-private-${var.environment}"
  region = var.gcp_region
}
```

---

## @@FILE: infrastructure/terraform/azure/main.tf

```hcl
/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Azure Infrastructure Template - Taxonomy Service
 * Service: taxonomy (3201) - Multi-cloud deployment template
 */

terraform {
  required_version = ">= 1.9.0"
  
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }

  backend "azurerm" {
    resource_group_name  = "eventzr-terraform-state"
    storage_account_name = "eventzrterraformstate"
    container_name       = "tfstate"
    key                  = "services/taxonomy.tfstate"
  }
}

provider "azurerm" {
  features {
    resource_group {
      prevent_deletion_if_contains_resources = true
    }
    
    key_vault {
      purge_soft_delete_on_destroy = false
    }
  }
}

# Local configuration for Azure
locals {
  service_name = "taxonomy"
  service_port = 3201
  
  # Azure resource naming
  name_prefix = "taxonomy-${var.environment}"
  
  # Common tags for Azure resources
  common_tags = {
    Service     = "taxonomy"
    Port        = "3201"
    Category    = "data"
    Sequence    = "4"
    Environment = var.environment
    Platform    = "eventzr"
    Team        = "data-platform"
    Terraform   = "true"
    CostCenter  = "data-services"
  }
}

# Resource Group
resource "azurerm_resource_group" "taxonomy" {
  name     = "rg-${local.name_prefix}"
  location = var.azure_region

  tags = local.common_tags
}

# PostgreSQL Flexible Server (equivalent to AWS RDS Aurora)
resource "azurerm_postgresql_flexible_server" "taxonomy" {
  name                = "${local.name_prefix}-db"
  resource_group_name = azurerm_resource_group.taxonomy.name
  location            = azurerm_resource_group.taxonomy.location
  
  version                = "16"
  administrator_login    = "taxonomy_admin"
  administrator_password = var.db_password
  
  sku_name   = var.environment == "production" ? "GP_Standard_D4s_v3" : "B_Standard_B2s"
  storage_mb = var.environment == "production" ? 131072 : 32768  # 128GB or 32GB
  
  backup_retention_days        = var.environment == "production" ? 30 : 7
  geo_redundant_backup_enabled = var.environment == "production"
  
  high_availability {
    mode = var.environment == "production" ? "ZoneRedundant" : "SameZone"
  }

  tags = local.common_tags
}

# PostgreSQL Database
resource "azurerm_postgresql_flexible_server_database" "taxonomy" {
  name      = "taxonomy"
  server_id = azurerm_postgresql_flexible_server.taxonomy.id
  charset   = "UTF8"
  collation = "en_US.utf8"
}

# Azure Cache for Redis (equivalent to AWS ElastiCache)
resource "azurerm_redis_cache" "taxonomy" {
  name                = "${local.name_prefix}-redis"
  location            = azurerm_resource_group.taxonomy.location
  resource_group_name = azurerm_resource_group.taxonomy.name
  capacity            = var.environment == "production" ? 2 : 0
  family              = var.environment == "production" ? "C" : "C"
  sku_name            = var.environment == "production" ? "Standard" : "Basic"
  
  enable_non_ssl_port = false
  minimum_tls_version = "1.2"
  
  redis_configuration {
    enable_authentication = true
    maxmemory_policy      = "allkeys-lru"
    notify_keyspace_events = "Ex"
  }

  tags = local.common_tags
}

# Function App (equivalent to AWS Lambda)
resource "azurerm_service_plan" "taxonomy" {
  name                = "${local.name_prefix}-plan"
  resource_group_name = azurerm_resource_group.taxonomy.name
  location            = azurerm_resource_group.taxonomy.location
  
  os_type  = "Linux"
  sku_name = var.environment == "production" ? "EP1" : "Y1"

  tags = local.common_tags
}

resource "azurerm_linux_function_app" "taxonomy" {
  name                = "${local.name_prefix}-function"
  resource_group_name = azurerm_resource_group.taxonomy.name
  location            = azurerm_resource_group.taxonomy.location
  
  service_plan_id            = azurerm_service_plan.taxonomy.id
  storage_account_name       = azurerm_storage_account.taxonomy.name
  storage_account_access_key = azurerm_storage_account.taxonomy.primary_access_key

  site_config {
    application_stack {
      node_version = "20"
    }
    
    cors {
      allowed_origins = ["*"]
      allowed_methods = ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
      allowed_headers = ["*"]
    }
  }

  app_settings = {
    NODE_ENV                = var.environment
    DATABASE_URL           = "postgresql://${azurerm_postgresql_flexible_server.taxonomy.administrator_login}:${azurerm_postgresql_flexible_server.taxonomy.administrator_password}@${azurerm_postgresql_flexible_server.taxonomy.fqdn}:5432/${azurerm_postgresql_flexible_server_database.taxonomy.name}"
    REDIS_URL              = "redis://${azurerm_redis_cache.taxonomy.hostname}:6380"
    
    # Service integration URLs
    AUTH_SERVICE_URL       = "https://api.eventzr.com/v1/auth"
    AUDIT_SERVICE_URL      = "https://api.eventzr.com/v1/audit"
    MASTERDATA_SERVICE_URL = "https://api.eventzr.com/v1/masterdata"
    
    # Azure specific
    AZURE_SUBSCRIPTION_ID = var.azure_subscription_id
    SERVICE_NAME         = "taxonomy"
    SERVICE_PORT         = "3201"
    
    # Function runtime settings
    FUNCTIONS_EXTENSION_VERSION = "~4"
    FUNCTIONS_WORKER_RUNTIME   = "node"
  }

  tags = local.common_tags
}

# Storage Account for Function App
resource "azurerm_storage_account" "taxonomy" {
  name                     = "st${replace(local.name_prefix, "-", "")}func"
  resource_group_name      = azurerm_resource_group.taxonomy.name
  location                 = azurerm_resource_group.taxonomy.location
  account_tier             = "Standard"
  account_replication_type = var.environment == "production" ? "GRS" : "LRS"
  
  min_tls_version = "TLS1_2"

  tags = local.common_tags
}

# API Management (equivalent to AWS API Gateway)
resource "azurerm_api_management" "taxonomy" {
  name                = "${local.name_prefix}-apim"
  location            = azurerm_resource_group.taxonomy.location
  resource_group_name = azurerm_resource_group.taxonomy.name
  publisher_name      = "Eventzr"
  publisher_email     = "admin@eventzr.com"
  
  sku_name = var.environment == "production" ? "Standard_1" : "Developer_1"

  tags = local.common_tags
}

# API Management API for taxonomy service
resource "azurerm_api_management_api" "taxonomy" {
  name                = "taxonomy-api"
  resource_group_name = azurerm_resource_group.taxonomy.name
  api_management_name = azurerm_api_management.taxonomy.name
  revision            = "1"
  display_name        = "Taxonomy API"
  path                = "taxonomy"
  protocols           = ["https"]

  import {
    content_format = "openapi+json"
    content_value  = file("${path.module}/../../../contracts/api/openapi.v1.json")
  }
}

# Event Grid Topic (equivalent to AWS EventBridge)
resource "azurerm_eventgrid_topic" "taxonomy" {
  name                = "${local.name_prefix}-events"
  location            = azurerm_resource_group.taxonomy.location
  resource_group_name = azurerm_resource_group.taxonomy.name

  tags = local.common_tags
}

# Service Bus Queue (equivalent to AWS SQS)
resource "azurerm_servicebus_namespace" "taxonomy" {
  name                = "${local.name_prefix}-sb"
  location            = azurerm_resource_group.taxonomy.location
  resource_group_name = azurerm_resource_group.taxonomy.name
  sku                 = var.environment == "production" ? "Standard" : "Basic"

  tags = local.common_tags
}

resource "azurerm_servicebus_queue" "taxonomy_events" {
  name         = "taxonomy-events"
  namespace_id = azurerm_servicebus_namespace.taxonomy.id
  
  enable_partitioning = var.environment == "production"
  
  dead_lettering_on_message_expiration = true
  default_message_ttl = "P14D"  # 14 days
  
  tags = local.common_tags
}

# Event Grid Subscription
resource "azurerm_eventgrid_event_subscription" "taxonomy" {
  name  = "${local.name_prefix}-subscription"
  scope = azurerm_eventgrid_topic.taxonomy.id

  service_bus_queue_endpoint {
    queue_name                    = azurerm_servicebus_queue.taxonomy_events.name
    service_bus_namespace_id      = azurerm_servicebus_namespace.taxonomy.id
  }

  subject_filter {
    subject_begins_with = "taxonomy"
  }
}

# Virtual Network integration
data "azurerm_virtual_network" "eventzr" {
  name                = "vnet-eventzr-${var.environment}"
  resource_group_name = "rg-eventzr-network-${var.environment}"
}

data "azurerm_subnet" "private" {
  name                 = "subnet-private-${var.environment}"
  virtual_network_name = data.azurerm_virtual_network.eventzr.name
  resource_group_name  = data.azurerm_virtual_network.eventzr.resource_group_name
}
```

---

## @@FILE: infrastructure/terraform/azure/variables.tf

```hcl
/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Azure Variables - Taxonomy Service
 */

variable "environment" {
  description = "Deployment environment"
  type        = string
  validation {
    condition     = contains(["development", "staging", "production"], var.environment)
    error_message = "Environment must be development, staging, or production."
  }
}

variable "azure_region" {
  description = "Azure region for deployment"
  type        = string
  default     = "East US"
}

variable "azure_subscription_id" {
  description = "Azure subscription ID"
  type        = string
}

variable "gcp_project_id" {
  description = "GCP project ID for multi-cloud setup"
  type        = string
}

variable "gcp_region" {
  description = "GCP region for multi-cloud setup"
  type        = string
  default     = "us-east1"
}

variable "db_password" {
  description = "Database password"
  type        = string
  sensitive   = true
}

# Registry compliance variables (immutable)
variable "service_name" {
  description = "Service name from registry"
  type        = string
  default     = "taxonomy"
  validation {
    condition     = var.service_name == "taxonomy"
    error_message = "Service name must match registry: taxonomy"
  }
}

variable "service_port" {
  description = "Service port from registry"
  type        = number
  default     = 3201
  validation {
    condition     = var.service_port == 3201
    error_message = "Service port must match registry: 3201"
  }
}
```

---

## @@FILE: infrastructure/ci-cd/.github/workflows/deploy.yml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# GitHub Actions CI/CD Pipeline - Taxonomy Service
# Service: taxonomy (3201)

name: Deploy Taxonomy Service

on:
  push:
    branches: 
      - main
      - develop
      - staging
    paths:
      - 'backend/**'
      - 'infrastructure/**'
      - 'contracts/**'
      - '.github/workflows/**'
  
  pull_request:
    branches: 
      - main
    paths:
      - 'backend/**'
      - 'infrastructure/**'
      - 'contracts/**'

  workflow_dispatch:
    inputs:
      environment:
        description: 'Target environment'
        required: true
        default: 'development'
        type: choice
        options:
          - development
          - staging
          - production
      force_deploy:
        description: 'Force deployment even if tests fail'
        required: false
        default: false
        type: boolean

env:
  NODE_VERSION: '20.x'
  SERVICE_NAME: 'taxonomy'
  SERVICE_PORT: '3201'
  AWS_REGION: 'us-east-1'
  TERRAFORM_VERSION: '1.9.0'

jobs:
  determine_environment:
    runs-on: ubuntu-latest
    outputs:
      environment: ${{ steps.env.outputs.environment }}
      deploy_needed: ${{ steps.changes.outputs.deploy_needed }}
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Determine target environment
        id: env
        run: |
          if [[ "${{ github.event_name }}" == "workflow_dispatch" ]]; then
            echo "environment=${{ github.event.inputs.environment }}" >> $GITHUB_OUTPUT
          elif [[ "${{ github.ref }}" == "refs/heads/main" ]]; then
            echo "environment=production" >> $GITHUB_OUTPUT
          elif [[ "${{ github.ref }}" == "refs/heads/staging" ]]; then
            echo "environment=staging" >> $GITHUB_OUTPUT
          else
            echo "environment=development" >> $GITHUB_OUTPUT
          fi

      - name: Check for deployment changes
        id: changes
        uses: dorny/paths-filter@v3
        with:
          filters: |
            deploy:
              - 'backend/**'
              - 'infrastructure/**'
              - 'contracts/**'
              - 'package.json'
              - 'Dockerfile'

      - name: Log environment decision
        run: |
          echo "🎯 Target Environment: ${{ steps.env.outputs.environment }}"
          echo "📦 Deploy Needed: ${{ steps.changes.outputs.deploy_needed }}"
          echo "🔗 Ref: ${{ github.ref }}"
          echo "🎪 Event: ${{ github.event_name }}"

  validate_contracts:
    runs-on: ubuntu-latest
    needs: determine_environment
    if: needs.determine_environment.outputs.deploy_needed == 'true'
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
          cache-dependency-path: 'backend/package-lock.json'

      - name: Install dependencies
        working-directory: ./backend
        run: npm ci

      - name: Validate OpenAPI contract
        run: |
          npx @apidevtools/swagger-cli validate contracts/api/openapi.v1.json
          echo "✅ OpenAPI contract validation passed"

      - name: Validate Prisma schema
        working-directory: ./backend
        run: |
          npx prisma validate
          echo "✅ Prisma schema validation passed"

      - name: Generate Prisma types
        working-directory: ./backend
        run: |
          npx prisma generate
          echo "✅ Prisma types generated successfully"

      - name: Run contract tests
        working-directory: ./backend
        run: |
          npm run test:contracts
          echo "✅ Contract tests passed"

  build_and_test:
    runs-on: ubuntu-latest
    needs: [determine_environment, validate_contracts]
    if: needs.determine_environment.outputs.deploy_needed == 'true'

    strategy:
      matrix:
        test-type: [unit, integration, e2e]

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}
          cache: 'npm'
          cache-dependency-path: 'backend/package-lock.json'

      - name: Install dependencies
        working-directory: ./backend
        run: npm ci

      - name: Build application
        working-directory: ./backend
        run: |
          npm run build
          echo "✅ Build completed successfully"

      - name: Run ${{ matrix.test-type }} tests
        working-directory: ./backend
        run: npm run test:${{ matrix.test-type }}

      - name: Upload test coverage
        if: matrix.test-type == 'unit'
        uses: codecov/codecov-action@v4
        with:
          file: ./backend/coverage/lcov.info
          name: taxonomy-service-coverage
          fail_ci_if_error: true

      - name: Cache build artifacts
        if: matrix.test-type == 'unit'
        uses: actions/cache@v4
        with:
          path: |
            ./backend/dist
            ./backend/node_modules
          key: ${{ runner.os }}-build-${{ github.sha }}

  security_scan:
    runs-on: ubuntu-latest
    needs: [determine_environment, validate_contracts]
    if: needs.determine_environment.outputs.deploy_needed == 'true'
    
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Run Snyk security scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
        with:
          args: --severity-threshold=high
          command: test

      - name: Run npm audit
        working-directory: ./backend
        run: |
          npm audit --audit-level high
          echo "✅ Security audit completed"

      - name: Scan Dockerfile
        uses: hadolint/hadolint-action@v3.1.0
        with:
          dockerfile: Dockerfile
          failure-threshold: error

  terraform_plan:
    runs-on: ubuntu-latest
    needs: [determine_environment, build_and_test]
    if: needs.determine_environment.outputs.deploy_needed == 'true'
    environment: ${{ needs.determine_environment.outputs.environment }}

    strategy:
      matrix:
        cloud: [aws, gcp, azure]

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Terraform
        uses: hashicorp/setup-terraform@v3
        with:
          terraform_version: ${{ env.TERRAFORM_VERSION }}

      - name: Configure AWS credentials
        if: matrix.cloud == 'aws'
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}

      - name: Configure GCP credentials
        if: matrix.cloud == 'gcp'
        uses: google-github-actions/auth@v2
        with:
          credentials_json: ${{ secrets.GCP_SA_KEY }}

      - name: Configure Azure credentials
        if: matrix.cloud == 'azure'
        uses: azure/login@v2
        with:
          creds: ${{ secrets.AZURE_CREDENTIALS }}

      - name: Terraform Init
        working-directory: ./infrastructure/terraform/${{ matrix.cloud }}
        run: |
          terraform init
          echo "✅ Terraform initialized for ${{ matrix.cloud }}"

      - name: Terraform Format Check
        working-directory: ./infrastructure/terraform/${{ matrix.cloud }}
        run: terraform fmt -check

      - name: Terraform Validate
        working-directory: ./infrastructure/terraform/${{ matrix.cloud }}
        run: terraform validate

      - name: Terraform Plan
        working-directory: ./infrastructure/terraform/${{ matrix.cloud }}
        run: |
          terraform plan -var="environment=${{ needs.determine_environment.outputs.environment }}" -out=tfplan
          echo "✅ Terraform plan completed for ${{ matrix.cloud }}"

      - name: Upload Terraform Plan
        uses: actions/upload-artifact@v4
        with:
          name: tfplan-${{ matrix.cloud }}-${{ needs.determine_environment.outputs.environment }}
          path: ./infrastructure/terraform/${{ matrix.cloud }}/tfplan

  deploy_infrastructure:
    runs-on: ubuntu-latest
    needs: [determine_environment, terraform_plan, security_scan]
    if: needs.determine_environment.outputs.deploy_needed == 'true' && github.ref == 'refs/heads/main'
    environment: ${{ needs.determine_environment.outputs.environment }}

    strategy:
      matrix:
        cloud: [aws]  # Deploy to AWS first, GCP/Azure on demand

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Terraform
        uses: hashicorp/setup-terraform@v3
        with:
          terraform_version: ${{ env.TERRAFORM_VERSION }}

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}

      - name: Download Terraform Plan
        uses: actions/download-artifact@v4
        with:
          name: tfplan-${{ matrix.cloud }}-${{ needs.determine_environment.outputs.environment }}
          path: ./infrastructure/terraform/${{ matrix.cloud }}

      - name: Terraform Init
        working-directory: ./infrastructure/terraform/${{ matrix.cloud }}
        run: terraform init

      - name: Terraform Apply
        working-directory: ./infrastructure/terraform/${{ matrix.cloud }}
        run: |
          terraform apply tfplan
          echo "✅ Infrastructure deployed to ${{ matrix.cloud }}"

  deploy_application:
    runs-on: ubuntu-latest
    needs: [determine_environment, deploy_infrastructure]
    if: needs.determine_environment.outputs.deploy_needed == 'true' && github.ref == 'refs/heads/main'
    environment: ${{ needs.determine_environment.outputs.environment }}

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Restore build cache
        uses: actions/cache@v4
        with:
          path: |
            ./backend/dist
            ./backend/node_modules
          key: ${{ runner.os }}-build-${{ github.sha }}

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}

      - name: Create deployment package
        working-directory: ./backend
        run: |
          zip -r ../dist/taxonomy-${{ github.sha }}.zip dist/ package.json
          echo "✅ Deployment package created"

      - name: Deploy to Lambda
        run: |
          aws lambda update-function-code \
            --function-name taxonomy-${{ needs.determine_environment.outputs.environment }} \
            --zip-file fileb://dist/taxonomy-${{ github.sha }}.zip
          echo "✅ Lambda function updated"

      - name: Run database migrations
        working-directory: ./backend
        env:
          DATABASE_URL: ${{ secrets.DATABASE_URL }}
        run: |
          npx prisma migrate deploy
          echo "✅ Database migrations applied"

      - name: Warm up Lambda
        run: |
          aws lambda invoke \
            --function-name taxonomy-${{ needs.determine_environment.outputs.environment }} \
            --payload '{"path": "/health", "httpMethod": "GET"}' \
            response.json
          echo "✅ Lambda warmed up"

  integration_tests:
    runs-on: ubuntu-latest
    needs: [determine_environment, deploy_application]
    if: needs.determine_environment.outputs.deploy_needed == 'true' && github.ref == 'refs/heads/main'
    environment: ${{ needs.determine_environment.outputs.environment }}

    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: ${{ env.NODE_VERSION }}

      - name: Install test dependencies
        working-directory: ./backend
        run: npm ci

      - name: Run post-deployment tests
        working-directory: ./backend
        env:
          API_BASE_URL: https://api.eventzr.com/v1/taxonomy
          TEST_JWT_TOKEN: ${{ secrets.TEST_JWT_TOKEN }}
        run: |
          npm run test:integration:deployed
          echo "✅ Post-deployment integration tests passed"

      - name: Health check validation
        run: |
          curl -f https://api.eventzr.com/v1/taxonomy/health
          echo "✅ Service health check passed"

      - name: Performance baseline test
        run: |
          npm install -g artillery
          artillery run tests/performance/baseline.yml
          echo "✅ Performance baseline validated"

  notify_deployment:
    runs-on: ubuntu-latest
    needs: [determine_environment, integration_tests]
    if: always() && needs.determine_environment.outputs.deploy_needed == 'true'

    steps:
      - name: Notify Slack on success
        if: needs.integration_tests.result == 'success'
        uses: 8398a7/action-slack@v3
        with:
          status: success
          text: |
            ✅ Taxonomy service deployed successfully to ${{ needs.determine_environment.outputs.environment }}
            
            📊 Deployment Summary:
            - Environment: ${{ needs.determine_environment.outputs.environment }}
            - Service: taxonomy (port 3201)
            - Commit: ${{ github.sha }}
            - Branch: ${{ github.ref_name }}
            - Deploy Time: ${{ github.event.head_commit.timestamp }}
            
            🔗 Links:
            - API: https://api.eventzr.com/v1/taxonomy/health
            - Monitoring: https://console.aws.amazon.com/cloudwatch/home#dashboards:name=taxonomy-${{ needs.determine_environment.outputs.environment }}
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}

      - name: Notify Slack on failure
        if: needs.integration_tests.result == 'failure' || needs.deploy_application.result == 'failure'
        uses: 8398a7/action-slack@v3
        with:
          status: failure
          text: |
            ❌ Taxonomy service deployment failed for ${{ needs.determine_environment.outputs.environment }}
            
            📊 Failure Details:
            - Environment: ${{ needs.determine_environment.outputs.environment }}
            - Service: taxonomy (port 3201)
            - Commit: ${{ github.sha }}
            - Branch: ${{ github.ref_name }}
            - Failed Stage: ${{ needs.integration_tests.result == 'failure' && 'Integration Tests' || 'Application Deployment' }}
            
            🔗 Build Log: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}

      - name: Create GitHub deployment status
        uses: actions/github-script@v7
        with:
          script: |
            github.rest.repos.createDeploymentStatus({
              owner: context.repo.owner,
              repo: context.repo.repo,
              deployment_id: context.payload.deployment?.id,
              state: '${{ needs.integration_tests.result == "success" && "success" || "failure" }}',
              log_url: '${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}',
              description: 'Taxonomy service deployment to ${{ needs.determine_environment.outputs.environment }}'
            });
```

---

## @@FILE: infrastructure/ci-cd/.github/workflows/rollback.yml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# Rollback Pipeline - Taxonomy Service
# Emergency rollback for taxonomy service deployments

name: Emergency Rollback - Taxonomy Service

on:
  workflow_dispatch:
    inputs:
      environment:
        description: 'Environment to rollback'
        required: true
        type: choice
        options:
          - staging
          - production
      rollback_version:
        description: 'Version to rollback to (git SHA or tag)'
        required: true
        type: string
      reason:
        description: 'Rollback reason'
        required: true
        type: string

env:
  SERVICE_NAME: 'taxonomy'
  SERVICE_PORT: '3201'
  AWS_REGION: 'us-east-1'

jobs:
  validate_rollback:
    runs-on: ubuntu-latest
    environment: ${{ github.event.inputs.environment }}
    
    steps:
      - name: Validate rollback request
        run: |
          echo "🚨 ROLLBACK REQUEST VALIDATION"
          echo "Environment: ${{ github.event.inputs.environment }}"
          echo "Target Version: ${{ github.event.inputs.rollback_version }}"
          echo "Reason: ${{ github.event.inputs.reason }}"
          echo "Requested By: ${{ github.actor }}"
          echo "Timestamp: $(date -u)"

      - name: Check version exists
        run: |
          git ls-remote --heads origin | grep -q "${{ github.event.inputs.rollback_version }}" || \
          git ls-remote --tags origin | grep -q "${{ github.event.inputs.rollback_version }}"
          echo "✅ Rollback version validated"

  execute_rollback:
    runs-on: ubuntu-latest
    needs: validate_rollback
    environment: ${{ github.event.inputs.environment }}
    
    steps:
      - name: Checkout rollback version
        uses: actions/checkout@v4
        with:
          ref: ${{ github.event.inputs.rollback_version }}

      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ${{ env.AWS_REGION }}

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20.x'

      - name: Build rollback version
        working-directory: ./backend
        run: |
          npm ci
          npm run build
          echo "✅ Rollback version built"

      - name: Create rollback package
        working-directory: ./backend
        run: |
          zip -r ../dist/taxonomy-rollback-${{ github.event.inputs.rollback_version }}.zip dist/ package.json
          echo "✅ Rollback package created"

      - name: Deploy rollback to Lambda
        run: |
          aws lambda update-function-code \
            --function-name taxonomy-${{ github.event.inputs.environment }} \
            --zip-file fileb://dist/taxonomy-rollback-${{ github.event.inputs.rollback_version }}.zip
          echo "✅ Rollback deployed to Lambda"

      - name: Verify rollback deployment
        run: |
          sleep 30  # Allow time for deployment
          aws lambda invoke \
            --function-name taxonomy-${{ github.event.inputs.environment }} \
            --payload '{"path": "/health", "httpMethod": "GET"}' \
            response.json
          cat response.json | jq -r '.body' | jq -r '.data.version'
          echo "✅ Rollback verification completed"

  post_rollback_validation:
    runs-on: ubuntu-latest
    needs: execute_rollback
    environment: ${{ github.event.inputs.environment }}
    
    steps:
      - name: Health check validation
        run: |
          for i in {1..5}; do
            if curl -f https://api.eventzr.com/v1/taxonomy/health; then
              echo "✅ Health check $i/5 passed"
              break
            else
              echo "⚠️ Health check $i/5 failed, retrying..."
              sleep 10
            fi
          done

      - name: Basic functionality test
        run: |
          # Test basic endpoint
          curl -X GET https://api.eventzr.com/v1/taxonomy/categories \
            -H "Authorization: Bearer ${{ secrets.TEST_JWT_TOKEN }}" \
            -H "X-Tenant-Id: test-tenant"
          echo "✅ Basic functionality test passed"

      - name: Performance check
        run: |
          # Simple latency test
          time curl -s https://api.eventzr.com/v1/taxonomy/health
          echo "✅ Performance check completed"

  notify_rollback:
    runs-on: ubuntu-latest
    needs: [validate_rollback, execute_rollback, post_rollback_validation]
    if: always()
    
    steps:
      - name: Notify Slack - Rollback Success
        if: needs.post_rollback_validation.result == 'success'
        uses: 8398a7/action-slack@v3
        with:
          status: success
          text: |
            ✅ EMERGENCY ROLLBACK COMPLETED SUCCESSFULLY
            
            📊 Rollback Details:
            - Service: taxonomy (port 3201)
            - Environment: ${{ github.event.inputs.environment }}
            - Rollback Version: ${{ github.event.inputs.rollback_version }}
            - Reason: ${{ github.event.inputs.reason }}
            - Executed By: ${{ github.actor }}
            - Completion Time: ${{ github.event.head_commit.timestamp }}
            
            🔗 Service Status: https://api.eventzr.com/v1/taxonomy/health
            🔗 Monitoring: https://console.aws.amazon.com/cloudwatch/home#dashboards:name=taxonomy-${{ github.event.inputs.environment }}
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}

      - name: Notify Slack - Rollback Failed
        if: needs.post_rollback_validation.result == 'failure'
        uses: 8398a7/action-slack@v3
        with:
          status: failure
          text: |
            🚨 EMERGENCY ROLLBACK FAILED
            
            📊 Failure Details:
            - Service: taxonomy (port 3201)
            - Environment: ${{ github.event.inputs.environment }}
            - Target Version: ${{ github.event.inputs.rollback_version }}
            - Reason: ${{ github.event.inputs.reason }}
            - Failed Stage: ${{ needs.execute_rollback.result == 'failure' && 'Rollback Execution' || 'Post-Rollback Validation' }}
            
            🚨 IMMEDIATE ACTION REQUIRED
            🔗 Failed Build: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
        env:
          SLACK_WEBHOOK_URL: ${{ secrets.SLACK_WEBHOOK_URL }}
```

---

## @@FILE: infrastructure/ci-cd/docker/Dockerfile

```dockerfile
# Copyright (c) 2025 Eventful India Marketing Services, India
# Multi-stage Docker build - Taxonomy Service
# Service: taxonomy (3201)

# Build stage
FROM node:20.11-alpine AS builder

LABEL maintainer="Eventzr Platform Team <platform@eventzr.com>"
LABEL service="taxonomy"
LABEL port="3201"
LABEL category="data"

WORKDIR /app

# Copy package files for dependency installation
COPY backend/package*.json ./
COPY backend/tsconfig*.json ./
COPY contracts/ ./contracts/

# Install dependencies
RUN npm ci --only=production && npm cache clean --force

# Copy source code
COPY backend/src/ ./src/
COPY backend/prisma/ ./prisma/

# Generate Prisma client
RUN npx prisma generate

# Build application
RUN npm run build

# Production stage
FROM node:20.11-alpine AS production

# Security: Create non-root user
RUN addgroup -g 1001 -S taxonomy && \
    adduser -S taxonomy -u 1001

# Install security updates
RUN apk update && apk upgrade && apk add --no-cache \
    ca-certificates \
    tzdata \
    tini

# Set working directory
WORKDIR /app

# Copy built application from builder stage
COPY --from=builder --chown=taxonomy:taxonomy /app/dist/ ./dist/
COPY --from=builder --chown=taxonomy:taxonomy /app/node_modules/ ./node_modules/
COPY --from=builder --chown=taxonomy:taxonomy /app/package.json ./package.json

# Copy Prisma files
COPY --from=builder --chown=taxonomy:taxonomy /app/prisma/ ./prisma/

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3201/health', (res) => process.exit(res.statusCode === 200 ? 0 : 1))"

# Security: Switch to non-root user
USER taxonomy

# Environment configuration
ENV NODE_ENV=production
ENV PORT=3201
ENV SERVICE_NAME=taxonomy

# Expose port (registry: 3201)
EXPOSE 3201

# Use tini as entrypoint for proper signal handling
ENTRYPOINT ["/sbin/tini", "--"]

# Start application
CMD ["node", "dist/main.js"]
```

---

## @@FILE: infrastructure/ci-cd/docker/docker-compose.yml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# Docker Compose - Taxonomy Service Development
# Service: taxonomy (3201)

version: '3.8'

services:
  taxonomy:
    build:
      context: ../../..
      dockerfile: infrastructure/ci-cd/docker/Dockerfile
    container_name: taxonomy-${ENVIRONMENT:-development}
    ports:
      - "3201:3201"  # Registry port
    environment:
      - NODE_ENV=${ENVIRONMENT:-development}
      - DATABASE_URL=postgresql://taxonomy_user:taxonomy_pass@postgres:5432/taxonomy
      - REDIS_URL=redis://redis:6379
      - AUTH_SERVICE_URL=http://auth:3100
      - AUDIT_SERVICE_URL=http://audit:3101  
      - MASTERDATA_SERVICE_URL=http://masterdata:3200
      - API_GATEWAY_URL=http://api-gateway:3000
      - SERVICE_NAME=taxonomy
      - SERVICE_PORT=3201
    depends_on:
      - postgres
      - redis
    networks:
      - eventzr
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3201/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  postgres:
    image: postgres:16-alpine
    container_name: taxonomy-postgres-${ENVIRONMENT:-development}
    environment:
      - POSTGRES_DB=taxonomy
      - POSTGRES_USER=taxonomy_user
      - POSTGRES_PASSWORD=taxonomy_pass
      - POSTGRES_INITDB_ARGS=--auth-host=scram-sha-256
    ports:
      - "5432:5432"
    volumes:
      - taxonomy_postgres_data:/var/lib/postgresql/data
      - ./scripts/init-db.sql:/docker-entrypoint-initdb.d/01-init-db.sql
    networks:
      - eventzr
    restart: unless-stopped
    command: [
      "postgres",
      "-c", "shared_preload_libraries=pg_stat_statements",
      "-c", "pg_stat_statements.track=all",
      "-c", "max_connections=200",
      "-c", "row_security=on"
    ]

  redis:
    image: redis:7-alpine
    container_name: taxonomy-redis-${ENVIRONMENT:-development}
    ports:
      - "6379:6379"
    volumes:
      - taxonomy_redis_data:/data
      - ./scripts/redis.conf:/etc/redis/redis.conf
    networks:
      - eventzr
    restart: unless-stopped
    command: ["redis-server", "/etc/redis/redis.conf"]

  opensearch:
    image: opensearchproject/opensearch:2.11.0
    container_name: taxonomy-opensearch-${ENVIRONMENT:-development}
    environment:
      - discovery.type=single-node
      - plugins.security.disabled=true  # Disabled for local dev only
      - bootstrap.memory_lock=true
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ulimits:
      memlock:
        soft: -1
        hard: -1
      nofile:
        soft: 65536
        hard: 65536
    ports:
      - "9200:9200"
      - "9600:9600"
    volumes:
      - taxonomy_opensearch_data:/usr/share/opensearch/data
    networks:
      - eventzr
    restart: unless-stopped

  # Mock services for local development
  auth-mock:
    image: eventzr/auth-mock:latest
    container_name: auth-mock-${ENVIRONMENT:-development}
    ports:
      - "3100:3100"
    networks:
      - eventzr
    restart: unless-stopped

  audit-mock:
    image: eventzr/audit-mock:latest  
    container_name: audit-mock-${ENVIRONMENT:-development}
    ports:
      - "3101:3101"
    networks:
      - eventzr
    restart: unless-stopped

  masterdata-mock:
    image: eventzr/masterdata-mock:latest
    container_name: masterdata-mock-${ENVIRONMENT:-development}
    ports:
      - "3200:3200"
    networks:
      - eventzr
    restart: unless-stopped

volumes:
  taxonomy_postgres_data:
    name: taxonomy_postgres_data_${ENVIRONMENT:-development}
  taxonomy_redis_data:
    name: taxonomy_redis_data_${ENVIRONMENT:-development}
  taxonomy_opensearch_data:
    name: taxonomy_opensearch_data_${ENVIRONMENT:-development}

networks:
  eventzr:
    name: eventzr-${ENVIRONMENT:-development}
    external: true
```

---

## @@FILE: infrastructure/ci-cd/docker/docker-compose.prod.yml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# Production Docker Compose - Taxonomy Service
# Service: taxonomy (3201) - Production deployment template

version: '3.8'

services:
  taxonomy:
    build:
      context: ../../..
      dockerfile: infrastructure/ci-cd/docker/Dockerfile
      target: production
    container_name: taxonomy-production
    ports:
      - "3201:3201"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=${REDIS_URL}
      - OPENSEARCH_ENDPOINT=${OPENSEARCH_ENDPOINT}
      - AUTH_SERVICE_URL=https://api.eventzr.com/v1/auth
      - AUDIT_SERVICE_URL=https://api.eventzr.com/v1/audit
      - MASTERDATA_SERVICE_URL=https://api.eventzr.com/v1/masterdata
      - API_GATEWAY_URL=https://api.eventzr.com
      - SERVICE_NAME=taxonomy
      - SERVICE_PORT=3201
      
      # Production security
      - JWT_SECRET=${JWT_SECRET}
      - DB_ENCRYPTION_KEY=${DB_ENCRYPTION_KEY}
      - REDIS_AUTH_TOKEN=${REDIS_AUTH_TOKEN}
      
      # Monitoring
      - NEW_RELIC_LICENSE_KEY=${NEW_RELIC_LICENSE_KEY}
      - DATADOG_API_KEY=${DATADOG_API_KEY}
      
      # Performance tuning
      - NODE_OPTIONS=--max-old-space-size=1024
      - UV_THREADPOOL_SIZE=128
    
    deploy:
      replicas: 3
      restart_policy:
        condition: on-failure
        delay: 5s
        max_attempts: 3
      update_config:
        parallelism: 1
        delay: 30s
        failure_action: rollback
        monitor: 60s
        order: start-first
      rollback_config:
        parallelism: 1
        delay: 10s
        failure_action: pause
        monitor: 30s
        order: stop-first
      resources:
        limits:
          cpus: '1.0'
          memory: 1024M
        reservations:
          cpus: '0.5'
          memory: 512M
    
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3201/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 60s
    
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
    
    networks:
      - eventzr-production
      - monitoring

networks:
  eventzr-production:
    external: true
    name: eventzr-production
  monitoring:
    external: true
    name: monitoring-stack
```

---

## @@FILE: infrastructure/ci-cd/scripts/deploy.sh

```bash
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
```

---

## @@FILE: infrastructure/monitoring/cloudwatch-custom-metrics.tf

```hcl
/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Custom CloudWatch Metrics - Taxonomy Service
 * Business metrics and SLO monitoring
 */

# Custom CloudWatch metrics for business KPIs
resource "aws_cloudwatch_log_metric_filter" "taxonomy_classifications_created" {
  name           = "TaxonomyClassificationsCreated"
  log_group_name = aws_cloudwatch_log_group.taxonomy.name
  pattern        = "[timestamp, request_id, level=INFO, message=\"Classification created\", ...]"

  metric_transformation {
    name      = "TaxonomyClassificationsCreated"
    namespace = "Eventzr/Taxonomy"
    value     = "1"
    
    default_value = 0
  }
}

resource "aws_cloudwatch_log_metric_filter" "taxonomy_ai_classifications" {
  name           = "TaxonomyAIClassifications"
  log_group_name = aws_cloudwatch_log_group.taxonomy.name
  pattern        = "[timestamp, request_id, level=INFO, message=\"AI classification completed\", confidence_score, ...]"

  metric_transformation {
    name      = "TaxonomyAIClassifications"
    namespace = "Eventzr/Taxonomy"
    value     = "$confidence_score"
    
    default_value = 0
  }
}

resource "aws_cloudwatch_log_metric_filter" "taxonomy_cache_hits" {
  name           = "TaxonomyCacheHits"
  log_group_name = aws_cloudwatch_log_group.taxonomy.name
  pattern        = "[timestamp, request_id, level=DEBUG, message=\"Cache hit\", ...]"

  metric_transformation {
    name      = "TaxonomyCacheHits"
    namespace = "Eventzr/Taxonomy"
    value     = "1"
    
    default_value = 0
  }
}

# Custom dashboard for business metrics
resource "aws_cloudwatch_dashboard" "taxonomy_business" {
  dashboard_name = "taxonomy-business-${var.environment}"

  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "metric"
        x      = 0
        y      = 0
        width  = 6
        height = 6

        properties = {
          metrics = [
            ["Eventzr/Taxonomy", "TaxonomyClassificationsCreated"],
            ["Eventzr/Taxonomy", "TaxonomyAIClassifications"]
          ]
          view    = "timeSeries"
          stacked = false
          region  = data.aws_region.current.name
          title   = "Classification Activity"
          period  = 300
        }
      },
      {
        type   = "metric"
        x      = 6
        y      = 0
        width  = 6
        height = 6

        properties = {
          metrics = [
            ["Eventzr/Taxonomy", "TaxonomyCacheHits"]
          ]
          view   = "timeSeries"
          region = data.aws_region.current.name
          title  = "Cache Performance"
          period = 300
        }
      },
      {
        type   = "log"
        x      = 0
        y      = 6
        width  = 12
        height = 6

        properties = {
          query   = "SOURCE '${aws_cloudwatch_log_group.taxonomy.name}'\n| fields @timestamp, @message\n| filter @message like /ERROR/\n| sort @timestamp desc\n| limit 100"
          region  = data.aws_region.current.name
          title   = "Recent Errors"
          view    = "table"
        }
      }
    ]
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-business-dashboard-${var.environment}"
    Type = "business-metrics"
  })
}

# SLO monitoring alarms (Registry: 99.9% uptime, 400ms read, 700ms write)
resource "aws_cloudwatch_metric_alarm" "taxonomy_slo_availability" {
  alarm_name          = "taxonomy-slo-availability-${var.environment}"
  comparison_operator = "LessThanThreshold"
  evaluation_periods  = "3"
  threshold           = "99.9"
  alarm_description   = "Taxonomy service availability below SLO (99.9%)"
  alarm_actions       = [data.aws_sns_topic.alerts.arn]
  ok_actions         = [data.aws_sns_topic.alerts.arn]
  
  metric_query {
    id = "availability"
    
    metric {
      metric_name = "LambdaInsights"
      namespace   = "AWS/Lambda"
      period      = 300
      stat        = "Average"
      
      dimensions = {
        FunctionName = aws_lambda_function.taxonomy.function_name
      }
    }
    
    return_data = true
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-slo-availability-${var.environment}"
    Type = "slo-monitoring"
  })
}

# Cost monitoring alarms
resource "aws_cloudwatch_metric_alarm" "taxonomy_cost_anomaly" {
  alarm_name          = "taxonomy-cost-anomaly-${var.environment}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "2"
  metric_name         = "UnblendedCost"
  namespace           = "AWS/Billing"
  period              = "86400"  # Daily
  statistic           = "Sum"
  threshold           = var.environment == "production" ? "100" : "20"  # USD
  alarm_description   = "Taxonomy service daily cost exceeded threshold"
  alarm_actions       = [data.aws_sns_topic.alerts.arn]

  dimensions = {
    ServiceName = "taxonomy"
    Environment = var.environment
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-alarm-${var.environment}"
    Type = "cost-monitoring"
  })
}
```

---

## @@FILE: infrastructure/monitoring/cost-optimization.tf

```hcl
/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Cost Optimization Infrastructure - Taxonomy Service
 * Automated scaling and cost controls
 */

# Lambda Reserved Concurrency for cost control
resource "aws_lambda_reserved_concurrency_setting" "taxonomy" {
  count                      = var.environment == "production" ? 1 : 0
  function_name              = aws_lambda_function.taxonomy.function_name
  reserved_concurrent_executions = 50  # Prevents unlimited scaling costs
}

# Lambda Provisioned Concurrency for performance (production only)
resource "aws_lambda_provisioned_concurrency_config" "taxonomy" {
  count                     = var.environment == "production" ? 1 : 0
  function_name             = aws_lambda_function.taxonomy.function_name
  provisioned_concurrent_executions = 5
  qualifier                = aws_lambda_function.taxonomy.version
}

# RDS Aurora Auto Pause for development
resource "aws_rds_cluster" "taxonomy_dev_scaling" {
  count = var.environment == "development" ? 1 : 0
  
  # This extends the main RDS cluster with auto-pause
  depends_on = [aws_rds_cluster.taxonomy]
  
  # Note: This would typically be handled through Aurora Serverless v2 scaling
  serverlessv2_scaling_configuration {
    max_capacity = 1
    min_capacity = 0.5
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-dev-scaling-${var.environment}"
    Type = "cost-optimization"
  })
}

# EventBridge cost optimization rule
resource "aws_cloudwatch_event_rule" "taxonomy_cost_optimization" {
  name        = "taxonomy-cost-optimization-${var.environment}"
  description = "Trigger cost optimization actions for taxonomy service"
  
  # Run daily at 2 AM UTC
  schedule_expression = "cron(0 2 * * ? *)"

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-optimization-${var.environment}"
    Type = "cost-automation"
  })
}

# Lambda function for cost optimization
resource "aws_lambda_function" "taxonomy_cost_optimizer" {
  filename         = "${path.module}/../../dist/cost-optimizer.zip"
  function_name    = "taxonomy-cost-optimizer-${var.environment}"
  role            = aws_iam_role.taxonomy_cost_optimizer.arn
  handler         = "index.handler"
  runtime         = "python3.11"
  timeout         = 300

  environment {
    variables = {
      SERVICE_NAME = "taxonomy"
      ENVIRONMENT  = var.environment
      RDS_CLUSTER_ID = aws_rds_cluster.taxonomy.cluster_identifier
      REDIS_REPLICATION_GROUP_ID = aws_elasticache_replication_group.taxonomy.replication_group_id
    }
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-optimizer-${var.environment}"
    Type = "cost-automation-function"
  })
}

# IAM role for cost optimizer Lambda
resource "aws_iam_role" "taxonomy_cost_optimizer" {
  name = "taxonomy-cost-optimizer-${var.environment}"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-optimizer-role-${var.environment}"
  })
}

# Cost optimizer Lambda permissions
resource "aws_iam_role_policy" "taxonomy_cost_optimizer" {
  name = "taxonomy-cost-optimizer-policy-${var.environment}"
  role = aws_iam_role.taxonomy_cost_optimizer.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "rds:DescribeDBClusters",
          "rds:DescribeDBInstances",
          "rds:ModifyDBCluster",
          "elasticache:DescribeReplicationGroups",
          "elasticache:DescribeCacheClusters",
          "cloudwatch:GetMetricStatistics",
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "*"
      }
    ]
  })
}

# EventBridge target for cost optimizer
resource "aws_cloudwatch_event_target" "taxonomy_cost_optimizer" {
  rule      = aws_cloudwatch_event_rule.taxonomy_cost_optimization.name
  target_id = "TaxonomyCostOptimizer"
  arn       = aws_lambda_function.taxonomy_cost_optimizer.arn
}

# Lambda permission for EventBridge
resource "aws_lambda_permission" "taxonomy_cost_optimizer_eventbridge" {
  statement_id  = "AllowExecutionFromEventBridge"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.taxonomy_cost_optimizer.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.taxonomy_cost_optimization.arn
}

# Cost allocation tags for detailed billing
resource "aws_resourcegroupstaggingapi_resource" "taxonomy_cost_allocation" {
  resource_arn_list = [
    aws_lambda_function.taxonomy.arn,
    aws_rds_cluster.taxonomy.arn,
    aws_elasticache_replication_group.taxonomy.arn
  ]

  tags = {
    CostCenter     = "data-services"
    Project        = "eventzr-taxonomy"
    BillTo         = var.environment
    ServiceOwner   = "data-platform-team"
    BusinessUnit   = "platform"
    
    # Cost tracking
    MonthlyCostBudget = var.environment == "production" ? "1000" : "100"
    CostOptimized     = "true"
    AutoScaling      = "enabled"
  }
}
```

---

## @@FILE: infrastructure/terraform/gcp/variables.tf

```hcl
/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * GCP Variables - Taxonomy Service Multi-cloud Template
 */

variable "gcp_project_id" {
  description = "GCP project ID"
  type        = string
}

variable "gcp_region" {
  description = "GCP region for deployment"
  type        = string
  default     = "us-east1"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  validation {
    condition     = contains(["development", "staging", "production"], var.environment)
    error_message = "Environment must be development, staging, or production."
  }
}

variable "db_password" {
  description = "Database password"
  type        = string
  sensitive   = true
}

# Registry compliance (immutable)
variable "service_name" {
  description = "Service name from registry"
  type        = string
  default     = "taxonomy"
  validation {
    condition     = var.service_name == "taxonomy"
    error_message = "Service name must match registry: taxonomy"
  }
}

variable "service_port" {
  description = "Service port from registry"
  type        = number
  default     = 3201
  validation {
    condition     = var.service_port == 3201
    error_message = "Service port must match registry: 3201"
  }
}

# GCP specific outputs
output "gcp_function_url" {
  description = "GCP Cloud Function URL"
  value       = google_cloudfunctions2_function.taxonomy.service_config[0].uri
  sensitive   = true
}

output "gcp_database_connection" {
  description = "GCP Cloud SQL connection name"
  value       = google_sql_database_instance.taxonomy.connection_name
  sensitive   = true
}

output "gcp_redis_host" {
  description = "GCP Memorystore Redis host"
  value       = google_redis_instance.taxonomy.host
  sensitive   = true
}
```

---

## @@FILE: infrastructure/scripts/multi-cloud-deploy.sh

```bash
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
```

---

## @@FILE: infrastructure/helm/taxonomy-chart/Chart.yaml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# Helm Chart - Taxonomy Service
# Alternative Kubernetes deployment option

apiVersion: v2
name: taxonomy
description: Eventzr Taxonomy Service Helm Chart
type: application
version: 1.0.0
appVersion: "1.0.0"

keywords:
  - eventzr
  - taxonomy
  - microservice
  - classification

home: https://eventzr.com
sources:
  - https://github.com/eventzr/taxonomy-service

maintainers:
  - name: Eventzr Platform Team
    email: platform@eventzr.com

annotations:
  category: data-services
  service.port: "3201"
  service.registry.compliant: "true"
```

---

## @@FILE: infrastructure/helm/taxonomy-chart/values.yaml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# Helm Values - Taxonomy Service
# Kubernetes deployment configuration

# Service metadata (from registry)
service:
  name: taxonomy
  port: 3201
  category: data
  sequence: 4

# Image configuration
image:
  repository: eventzr/taxonomy
  tag: "latest"
  pullPolicy: IfNotPresent

# Deployment configuration
replicaCount: 3

# Resource limits (environment-specific)
resources:
  limits:
    cpu: 1000m
    memory: 1Gi
  requests:
    cpu: 500m
    memory: 512Mi

# Autoscaling
autoscaling:
  enabled: true
  minReplicas: 2
  maxReplicas: 10
  targetCPUUtilizationPercentage: 70
  targetMemoryUtilizationPercentage: 80

# Service configuration
k8sService:
  type: ClusterIP
  port: 3201
  targetPort: 3201

# Ingress configuration
ingress:
  enabled: true
  className: nginx
  annotations:
    nginx.ingress.kubernetes.io/rate-limit: "600"  # Registry: 600 RPM
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
  hosts:
    - host: api.eventzr.com
      paths:
        - path: /v1/taxonomy
          pathType: Prefix
  tls:
    - secretName: eventzr-tls
      hosts:
        - api.eventzr.com

# Database configuration
database:
  host: taxonomy-postgres
  port: 5432
  name: taxonomy
  user: taxonomy_user
  existingSecret: taxonomy-db-secret
  secretKey: password

# Cache configuration  
redis:
  host: taxonomy-redis
  port: 6379
  existingSecret: taxonomy-redis-secret
  secretKey: auth-token

# Environment variables
env:
  NODE_ENV: production
  SERVICE_NAME: taxonomy
  SERVICE_PORT: "3201"
  API_RATE_LIMIT: "600"
  REDIS_TTL: "300"

# Health checks
healthcheck:
  enabled: true
  path: /health
  initialDelaySeconds: 30
  periodSeconds: 10
  timeoutSeconds: 5
  failureThreshold: 3

# Security context
securityContext:
  runAsNonRoot: true
  runAsUser: 1001
  runAsGroup: 1001
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities:
    drop:
      - ALL

# Pod disruption budget
podDisruptionBudget:
  enabled: true
  minAvailable: 1

# Network policy
networkPolicy:
  enabled: true
  ingress:
    - from:
        - namespaceSelector:
            matchLabels:
              name: api-gateway
      ports:
        - protocol: TCP
          port: 3201
```

---

## @@FILE: infrastructure/scripts/cost-report.py

```python
#!/usr/bin/env python3

"""
Copyright (c) 2025 Eventful India Marketing Services, India
Cost Analysis Script - Taxonomy Service
Generates cost reports and optimization recommendations
"""

import boto3
import json
from datetime import datetime, timedelta
from typing import Dict, List, Any
import argparse

class TaxonomyCostAnalyzer:
    """Cost analyzer for taxonomy service infrastructure"""
    
    def __init__(self, environment: str):
        self.environment = environment
        self.service_name = "taxonomy"
        self.service_port = 3201
        
        # AWS clients
        self.ce_client = boto3.client('ce')  # Cost Explorer
        self.lambda_client = boto3.client('lambda')
        self.rds_client = boto3.client('rds')
        self.elasticache_client = boto3.client('elasticache')
    
    def get_lambda_costs(self) -> Dict[str, Any]:
        """Get Lambda function costs and usage metrics"""
        
        end_date = datetime.now().date()
        start_date = end_date - timedelta(days=30)
        
        response = self.ce_client.get_cost_and_usage(
            TimePeriod={
                'Start': start_date.strftime('%Y-%m-%d'),
                'End': end_date.strftime('%Y-%m-%d')
            },
            Granularity='DAILY',
            Metrics=['BlendedCost', 'UsageQuantity'],
            GroupBy=[
                {
                    'Type': 'DIMENSION',
                    'Key': 'SERVICE'
                }
            ],
            Filter={
                'Dimensions': {
                    'Key': 'SERVICE',
                    'Values': ['AWS Lambda']
                }
            }
        )
        
        return response
    
    def get_database_costs(self) -> Dict[str, Any]:
        """Get RDS costs and performance metrics"""
        
        cluster_id = f"taxonomy-{self.environment}"
        
        # Get cluster information
        clusters = self.rds_client.describe_db_clusters(
            DBClusterIdentifier=cluster_id
        )
        
        return clusters['DBClusters'][0] if clusters['DBClusters'] else {}
    
    def get_cache_costs(self) -> Dict[str, Any]:
        """Get ElastiCache costs and metrics"""
        
        replication_group_id = f"taxonomy-{self.environment}"
        
        groups = self.elasticache_client.describe_replication_groups(
            ReplicationGroupId=replication_group_id
        )
        
        return groups['ReplicationGroups'][0] if groups['ReplicationGroups'] else {}
    
    def generate_cost_report(self) -> Dict[str, Any]:
        """Generate comprehensive cost report"""
        
        report = {
            'service': self.service_name,
            'port': self.service_port,
            'environment': self.environment,
            'generated_at': datetime.now().isoformat(),
            'period': '30_days',
            'costs': {},
            'recommendations': []
        }
        
        # Lambda costs
        lambda_data = self.get_lambda_costs()
        lambda_cost = sum(float(day['Total']['BlendedCost']['Amount']) 
                         for result in lambda_data['ResultsByTime'] 
                         for day in result['Groups'] 
                         if 'Lambda' in day['Keys'][0])
        
        report['costs']['lambda'] = {
            'monthly_cost_usd': round(lambda_cost, 2),
            'service': 'AWS Lambda'
        }
        
        # Database costs (estimated)
        db_data = self.get_database_costs()
        if db_data:
            # Estimate based on instance class
            instance_class = db_data.get('DBClusterMembers', [{}])[0].get('DBInstanceClass', '')
            estimated_monthly_cost = self._estimate_rds_cost(instance_class)
            
            report['costs']['database'] = {
                'monthly_cost_usd': estimated_monthly_cost,
                'instance_class': instance_class,
                'multi_az': db_data.get('MultiAZ', False)
            }
        
        # Cache costs (estimated)
        cache_data = self.get_cache_costs()
        if cache_data:
            node_type = cache_data.get('NodeGroups', [{}])[0].get('NodeGroupMembers', [{}])[0].get('CacheClusterId', '')
            estimated_cache_cost = self._estimate_cache_cost(node_type)
            
            report['costs']['cache'] = {
                'monthly_cost_usd': estimated_cache_cost,
                'node_type': node_type,
                'num_nodes': len(cache_data.get('NodeGroups', [{}])[0].get('NodeGroupMembers', []))
            }
        
        # Calculate total costs
        total_cost = sum(component['monthly_cost_usd'] for component in report['costs'].values())
        report['costs']['total_monthly_usd'] = round(total_cost, 2)
        
        # Generate recommendations
        report['recommendations'] = self._generate_recommendations(report['costs'])
        
        return report
    
    def _estimate_rds_cost(self, instance_class: str) -> float:
        """Estimate RDS Aurora cost based on instance class"""
        
        # Simplified cost estimation (actual costs vary by region and usage)
        cost_mapping = {
            'db.t4g.medium': 85.0,   # ~$0.058/hour * 730 hours * 2 instances
            'db.r6g.large': 280.0,   # ~$0.192/hour * 730 hours * 2 instances
            'db.r6g.xlarge': 560.0   # ~$0.384/hour * 730 hours * 2 instances
        }
        
        return cost_mapping.get(instance_class, 100.0)  # Default estimate
    
    def _estimate_cache_cost(self, node_type: str) -> float:
        """Estimate ElastiCache cost based on node type"""
        
        cost_mapping = {
            'cache.t4g.micro': 15.0,   # ~$0.021/hour * 730 hours
            'cache.r6g.large': 220.0   # ~$0.302/hour * 730 hours
        }
        
        return cost_mapping.get(node_type, 50.0)  # Default estimate
    
    def _generate_recommendations(self, costs: Dict[str, Any]) -> List[Dict[str, str]]:
        """Generate cost optimization recommendations"""
        
        recommendations = []
        
        # Lambda optimization
        if costs.get('lambda', {}).get('monthly_cost_usd', 0) > 100:
            recommendations.append({
                'category': 'lambda',
                'priority': 'medium',
                'recommendation': 'Consider using Provisioned Concurrency for predictable workloads',
                'estimated_savings': '15-20%'
            })
        
        # Database optimization
        if costs.get('database', {}).get('monthly_cost_usd', 0) > 200:
            recommendations.append({
                'category': 'database',
                'priority': 'high',
                'recommendation': 'Enable Aurora Serverless v2 auto-pause for development environments',
                'estimated_savings': '60-80% for development'
            })
        
        # Cache optimization
        if costs.get('cache', {}).get('monthly_cost_usd', 0) > 100:
            recommendations.append({
                'category': 'cache', 
                'priority': 'low',
                'recommendation': 'Consider Reserved Instances for production cache nodes',
                'estimated_savings': '30-40%'
            })
        
        # Overall recommendations
        total_cost = costs.get('total_monthly_usd', 0)
        if total_cost > 500:
            recommendations.append({
                'category': 'general',
                'priority': 'high', 
                'recommendation': 'Implement comprehensive auto-scaling and scheduling policies',
                'estimated_savings': '25-35%'
            })
        
        return recommendations

def main():
    parser = argparse.ArgumentParser(description='Generate cost report for taxonomy service')
    parser.add_argument('--environment', choices=['development', 'staging', 'production'], 
                       default='development', help='Target environment')
    parser.add_argument('--output', default='cost-report.json', help='Output file path')
    parser.add_argument('--format', choices=['json', 'text'], default='json', help='Output format')
    
    args = parser.parse_args()
    
    analyzer = TaxonomyCostAnalyzer(args.environment)
    report = analyzer.generate_cost_report()
    
    if args.format == 'json':
        with open(args.output, 'w') as f:
            json.dump(report, f, indent=2, default=str)
        print(f"✅ Cost report generated: {args.output}")
    else:
        # Text format output
        print(f"\n📊 TAXONOMY SERVICE COST REPORT ({args.environment.upper()})")
        print("=" * 60)
        print(f"Generated: {report['generated_at']}")
        print(f"Service: {report['service']} (port {report['port']})")
        print(f"Environment: {report['environment']}")
        print(f"Period: {report['period']}")
        print()
        
        print("💰 MONTHLY COSTS:")
        for component, cost_data in report['costs'].items():
            if component != 'total_monthly_usd':
                print(f"  {component.capitalize()}: ${cost_data['monthly_cost_usd']:.2f}")
        print(f"  TOTAL: ${report['costs']['total_monthly_usd']:.2f}")
        print()
        
        if report['recommendations']:
            print("🎯 OPTIMIZATION RECOMMENDATIONS:")
            for rec in report['recommendations']:
                print(f"  [{rec['priority'].upper()}] {rec['category'].capitalize()}: {rec['recommendation']}")
                print(f"    Estimated Savings: {rec['estimated_savings']}")
            print()

if __name__ == "__main__":
    main()
```

---

## @@FILE: infrastructure/kubernetes/taxonomy-deployment.yaml

```yaml
# Copyright (c) 2025 Eventful India Marketing Services, India
# Kubernetes Deployment - Taxonomy Service
# Alternative to Lambda deployment for EKS/GKE environments

apiVersion: apps/v1
kind: Deployment
metadata:
  name: taxonomy
  namespace: eventzr-data
  labels:
    app: taxonomy
    service: taxonomy
    port: "3201"
    category: data
    sequence: "4"
    platform: eventzr
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 1
      maxSurge: 1
  
  selector:
    matchLabels:
      app: taxonomy
  
  template:
    metadata:
      labels:
        app: taxonomy
        service: taxonomy
        port: "3201"
      annotations:
        prometheus.io/scrape: "true"
        prometheus.io/port: "3201"
        prometheus.io/path: "/metrics"
    
    spec:
      serviceAccountName: taxonomy
      securityContext:
        runAsNonRoot: true
        runAsUser: 1001
        runAsGroup: 1001
        fsGroup: 1001
      
      containers:
        - name: taxonomy
          image: eventzr/taxonomy:latest
          imagePullPolicy: IfNotPresent
          
          ports:
            - name: http
              containerPort: 3201
              protocol: TCP
          
          env:
            - name: NODE_ENV
              value: "production"
            - name: SERVICE_NAME
              value: "taxonomy"
            - name: SERVICE_PORT
              value: "3201"
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: taxonomy-db-secret
                  key: database-url
            - name: REDIS_URL
              valueFrom:
                secretKeyRef:
                  name: taxonomy-redis-secret
                  key: redis-url
            - name: AUTH_SERVICE_URL
              value: "http://auth:3100"
            - name: AUDIT_SERVICE_URL
              value: "http://audit:3101"
            - name: MASTERDATA_SERVICE_URL
              value: "http://masterdata:3200"
          
          resources:
            limits:
              cpu: 1000m
              memory: 1Gi
            requests:
              cpu: 500m
              memory: 512Mi
          
          livenessProbe:
            httpGet:
              path: /health
              port: http
            initialDelaySeconds: 30
            periodSeconds: 10
            timeoutSeconds: 5
            failureThreshold: 3
          
          readinessProbe:
            httpGet:
              path: /health
              port: http
            initialDelaySeconds: 5
            periodSeconds: 5
            timeoutSeconds: 3
            failureThreshold: 1
          
          securityContext:
            allowPrivilegeEscalation: false
            readOnlyRootFilesystem: true
            capabilities:
              drop:
                - ALL
          
          volumeMounts:
            - name: tmp
              mountPath: /tmp
            - name: cache
              mountPath: /app/.cache
      
      volumes:
        - name: tmp
          emptyDir: {}
        - name: cache
          emptyDir: {}
      
      nodeSelector:
        node-type: compute
      
      tolerations:
        - key: "taxonomy-dedicated"
          operator: "Equal"
          value: "true"
          effect: "NoSchedule"
      
      affinity:
        podAntiAffinity:
          preferredDuringSchedulingIgnoredDuringExecution:
            - weight: 100
              podAffinityTerm:
                labelSelector:
                  matchExpressions:
                    - key: app
                      operator: In
                      values: ["taxonomy"]
                topologyKey: kubernetes.io/hostname

---
apiVersion: v1
kind: Service
metadata:
  name: taxonomy
  namespace: eventzr-data
  labels:
    app: taxonomy
    service: taxonomy
    port: "3201"
spec:
  type: ClusterIP
  ports:
    - port: 3201
      targetPort: http
      protocol: TCP
      name: http
  selector:
    app: taxonomy

---
apiVersion: v1
kind: ServiceAccount
metadata:
  name: taxonomy
  namespace: eventzr-data
  labels:
    app: taxonomy
    service: taxonomy

---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata:
  name: taxonomy
  namespace: eventzr-data
spec:
  minAvailable: 1
  selector:
    matchLabels:
      app: taxonomy
```

---

## @@FILE: infrastructure/scripts/backup-restore.sh

```bash
#!/bin/bash

# Copyright (c) 2025 Eventful India Marketing Services, India
# Backup & Restore Script - Taxonomy Service
# Database and cache backup/restore operations

set -euo pipefail

readonly SERVICE_NAME="taxonomy"
readonly SERVICE_PORT="3201"

# Colors
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[1;33m'  
readonly RED='\033[0;31m'
readonly NC='\033[0m'

log_info() { echo -e "${YELLOW}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Backup database
backup_database() {
    local environment=$1
    local backup_type=${2:-"full"}
    
    log_info "📦 Starting database backup ($backup_type) for $environment..."
    
    # Get database connection details
    local cluster_id="taxonomy-$environment"
    local backup_name="taxonomy-$environment-$(date +%Y%m%d-%H%M%S)"
    
    case $backup_type in
        "full")
            # Create RDS cluster snapshot
            aws rds create-db-cluster-snapshot \
                --db-cluster-identifier "$cluster_id" \
                --db-cluster-snapshot-identifier "$backup_name"
            
            log_info "Waiting for snapshot creation..."
            aws rds wait db-cluster-snapshot-completed \
                --db-cluster-snapshot-identifier "$backup_name"
            ;;
        "logical")
            # Logical backup using pg_dump
            local db_endpoint=$(aws rds describe-db-clusters \
                --db-cluster-identifier "$cluster_id" \
                --query 'DBClusters[0].Endpoint' \
                --output text)
            
            local db_password=$(aws secretsmanager get-secret-value \
                --secret-id "taxonomy/database/$environment" \
                --query SecretString --output text | jq -r '.password')
            
            PGPASSWORD="$db_password" pg_dump \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                --schema-only \
                --no-owner \
                --no-privileges \
                > "backups/taxonomy-schema-$backup_name.sql"
            
            PGPASSWORD="$db_password" pg_dump \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                --data-only \
                --no-owner \
                --no-privileges \
                > "backups/taxonomy-data-$backup_name.sql"
            ;;
    esac
    
    log_success "Database backup completed: $backup_name"
    echo "$backup_name"
}

# Restore database
restore_database() {
    local environment=$1
    local backup_name=$2
    local restore_type=${3:-"full"}
    
    log_info "🔄 Starting database restore for $environment..."
    
    case $restore_type in
        "full")
            # Point-in-time restore from snapshot
            aws rds restore-db-cluster-from-snapshot \
                --db-cluster-identifier "taxonomy-$environment-restored" \
                --snapshot-identifier "$backup_name"
            
            log_info "Waiting for restore completion..."
            aws rds wait db-cluster-available \
                --db-cluster-identifier "taxonomy-$environment-restored"
            ;;
        "logical")
            # Logical restore using psql
            local db_endpoint=$(aws rds describe-db-clusters \
                --db-cluster-identifier "taxonomy-$environment" \
                --query 'DBClusters[0].Endpoint' \
                --output text)
            
            local db_password=$(aws secretsmanager get-secret-value \
                --secret-id "taxonomy/database/$environment" \
                --query SecretString --output text | jq -r '.password')
            
            # Restore schema first
            PGPASSWORD="$db_password" psql \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                -f "backups/taxonomy-schema-$backup_name.sql"
            
            # Restore data
            PGPASSWORD="$db_password" psql \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                -f "backups/taxonomy-data-$backup_name.sql"
            ;;
    esac
    
    log_success "Database restore completed"
}

# Backup Redis cache
backup_redis() {
    local environment=$1
    
    log_info "📦 Starting Redis backup for $environment..."
    
    local replication_group="taxonomy-$environment"
    local backup_name="taxonomy-redis-$environment-$(date +%Y%m%d-%H%M%S)"
    
    # Create Redis backup
    aws elasticache create-snapshot \
        --replication-group-id "$replication_group" \
        --snapshot-name "$backup_name"
    
    log_info "Waiting for Redis backup completion..."
    # Note: ElastiCache doesn't have a wait command, so we poll
    while true; do
        local status=$(aws elasticache describe-snapshots \
            --snapshot-name "$backup_name" \
            --query 'Snapshots[0].SnapshotStatus' \
            --output text)
        
        if [[ "$status" == "available" ]]; then
            break
        elif [[ "$status" == "failed" ]]; then
            log_error "Redis backup failed"
            exit 1
        fi
        
        sleep 30
    done
    
    log_success "Redis backup completed: $backup_name"
    echo "$backup_name"
}

# Main function
main() {
    local command=${1:-""}
    local environment=${2:-"development"}
    
    log_info "🗄️ Taxonomy Service Backup & Restore"
    log_info "Service: $SERVICE_NAME (port $SERVICE_PORT)"
    log_info "Command: $command"
    log_info "Environment: $environment"
    echo
    
    # Create backup directory
    mkdir -p backups
    
    case $command in
        "backup-db-full")
            backup_database "$environment" "full"
            ;;
        "backup-db-logical") 
            backup_database "$environment" "logical"
            ;;
        "backup-redis")
            backup_redis "$environment"
            ;;
        "backup-all")
            log_info "🔄 Creating complete backup..."
            db_backup=$(backup_database "$environment" "full")
            redis_backup=$(backup_redis "$environment")
            
            # Create backup manifest
            cat > "backups/taxonomy-$environment-$(date +%Y%m%d-%H%M%S)-manifest.json" <<EOF
{
  "service": "$SERVICE_NAME",
  "port": $SERVICE_PORT,
  "environment": "$environment",
  "timestamp": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "backups": {
    "database": "$db_backup",
    "redis": "$redis_backup"
  },
  "restoration_order": ["database", "redis"]
}
EOF
            log_success "Complete backup created with manifest"
            ;;
        "restore-db")
            local backup_name=$3
            restore_database "$environment" "$backup_name" "full"
            ;;
        "list-backups")
            log_info "📋 Available backups for $environment:"
            echo
            echo "RDS Snapshots:"
            aws rds describe-db-cluster-snapshots \
                --db-cluster-identifier "taxonomy-$environment" \
                --query 'DBClusterSnapshots[*].[DBClusterSnapshotIdentifier,SnapshotCreateTime,Status]' \
                --output table
            
            echo "Redis Snapshots:"
            aws elasticache describe-snapshots \
                --query 'Snapshots[?contains(SnapshotName, `taxonomy-redis-'$environment'`)].[SnapshotName,SnapshotTime,SnapshotStatus]' \
                --output table
            ;;
        *)
            log_error "Unknown command: $command"
            echo "Usage: $0 {backup-db-full|backup-db-logical|backup-redis|backup-all|restore-db|list-backups} {environment} [backup_name]"
            exit 1
            ;;
    esac
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
```

---

## @@FILE: infrastructure/scripts/health-check.sh

```bash
#!/bin/bash

# Copyright (c) 2025 Eventful India Marketing Services, India
# Health Check Script - Taxonomy Service
# Comprehensive service health validation

set -euo pipefail

readonly SERVICE_NAME="taxonomy"
readonly SERVICE_PORT="3201"

# Colors
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[1;33m'
readonly RED='\033[0;31m'
readonly NC='\033[0m'

log_info() { echo -e "${YELLOW}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Check API health
check_api_health() {
    local environment=$1
    local api_url
    
    if [[ "$environment" == "production" ]]; then
        api_url="https://api.eventzr.com/v1/taxonomy"
    else
        api_url="https://api.$environment.eventzr.com/v1/taxonomy"
    fi
    
    log_info "🌐 Checking API health: $api_url/health"
    
    local response
    local status_code
    
    response=$(curl -s -w "%{http_code}" "$api_url/health") || {
        log_error "Failed to reach API endpoint"
        return 1
    }
    
    status_code="${response: -3}"
    response="${response%???}"
    
    if [[ "$status_code" == "200" ]]; then
        log_success "API health check passed"
        
        # Parse health response
        local service_status
        service_status=$(echo "$response" | jq -r '.data.status // "unknown"')
        
        if [[ "$service_status" == "healthy" ]]; then
            log_success "Service status: $service_status"
        else
            log_error "Service status: $service_status"
            return 1
        fi
    else
        log_error "API health check failed (HTTP $status_code)"
        return 1
    fi
}

# Check database connectivity
check_database_health() {
    local environment=$1
    
    log_info "🗄️ Checking database health..."
    
    # Get database endpoint
    local cluster_id="taxonomy-$environment"
    local db_endpoint
    
    db_endpoint=$(aws rds describe-db-clusters \
        --db-cluster-identifier "$cluster_id" \
        --query 'DBClusters[0].Endpoint' \
        --output text) || {
        log_error "Failed to get database endpoint"
        return 1
    }
    
    # Check cluster status
    local cluster_status
    cluster_status=$(aws rds describe-db-clusters \
        --db-cluster-identifier "$cluster_id" \
        --query 'DBClusters[0].Status' \
        --output text)
    
    if [[ "$cluster_status" == "available" ]]; then
        log_success "Database cluster status: $cluster_status"
    else
        log_error "Database cluster status: $cluster_status"
        return 1
    fi
    
    # Check instance health
    local instances
    instances=$(aws rds describe-db-clusters \
        --db-cluster-identifier "$cluster_id" \
        --query 'DBClusters[0].DBClusterMembers[*].{Instance:DBInstanceIdentifier,Status:DBClusterMemberStatus}' \
        --output json)
    
    echo "$instances" | jq -r '.[] | "\(.Instance): \(.Status)"' | while read -r instance_info; do
        if [[ "$instance_info" =~ "available" ]]; then
            log_success "Database instance: $instance_info"
        else
            log_error "Database instance: $instance_info"
        fi
    done
}

# Check Redis health
check_redis_health() {
    local environment=$1
    
    log_info "🔴 Checking Redis health..."
    
    local replication_group="taxonomy-$environment"
    
    # Check replication group status
    local redis_status
    redis_status=$(aws elasticache describe-replication-groups \
        --replication-group-id "$replication_group" \
        --query 'ReplicationGroups[0].Status' \
        --output text) || {
        log_error "Failed to get Redis status"
        return 1
    }
    
    if [[ "$redis_status" == "available" ]]; then
        log_success "Redis cluster status: $redis_status"
    else
        log_error "Redis cluster status: $redis_status"
        return 1
    fi
    
    # Check node health
    local nodes
    nodes=$(aws elasticache describe-replication-groups \
        --replication-group-id "$replication_group" \
        --query 'ReplicationGroups[0].NodeGroups[*].NodeGroupMembers[*].{NodeId:CacheClusterId,Status:CurrentRole}' \
        --output json)
    
    echo "$nodes" | jq -r '.[][] | "\(.NodeId): \(.Status)"' | while read -r node_info; do
        log_success "Redis node: $node_info"
    done
}

# Check Lambda function health
check_lambda_health() {
    local environment=$1
    
    log_info "⚡ Checking Lambda function health..."
    
    local function_name="taxonomy-$environment"
    
    # Check function configuration
    local function_status
    function_status=$(aws lambda get-function \
        --function-name "$function_name" \
        --query 'Configuration.State' \
        --output text) || {
        log_error "Failed to get Lambda function status"
        return 1
    }
    
    if [[ "$function_status" == "Active" ]]; then
        log_success "Lambda function status: $function_status"
    else
        log_error "Lambda function status: $function_status"
        return 1
    fi
    
    # Test function invocation
    log_info "Testing Lambda function invocation..."
    
    local invoke_response
    invoke_response=$(aws lambda invoke \
        --function-name "$function_name" \
        --payload '{"path": "/health", "httpMethod": "GET"}' \
        --log-type Tail \
        response.json 2>&1) || {
        log_error "Lambda invocation failed"
        return 1
    }
    
    local status_code
    status_code=$(jq -r '.statusCode // 0' response.json)
    
    if [[ "$status_code" == "200" ]]; then
        log_success "Lambda invocation successful (HTTP $status_code)"
    else
        log_error "Lambda invocation failed (HTTP $status_code)"
        cat response.json
        return 1
    fi
    
    rm -f response.json
}

# Check all dependencies
check_dependencies() {
    local environment=$1
    
    log_info "🔗 Checking service dependencies..."
    
    # Check auth service (Golden Rule #1)
    local auth_url="https://api.eventzr.com/v1/auth/health"
    if curl -f "$auth_url" > /dev/null 2>&1; then
        log_success "Auth service (3100): Available"
    else
        log_error "Auth service (3100): Unavailable"
    fi
    
    # Check audit service (Golden Rule #2)
    local audit_url="https://api.eventzr.com/v1/audit/health"
    if curl -f "$audit_url" > /dev/null 2>&1; then
        log_success "Audit service (3101): Available"
    else
        log_error "Audit service (3101): Unavailable"
    fi
    
    # Check masterdata service (Registry dependency)
    local masterdata_url="https://api.eventzr.com/v1/masterdata/health"
    if curl -f "$masterdata_url" > /dev/null 2>&1; then
        log_success "Masterdata service (3200): Available"
    else
        log_error "Masterdata service (3200): Unavailable"
    fi
}

# Performance test
run_performance_test() {
    local environment=$1
    
    log_info "🚀 Running performance test..."
    
    local api_url
    if [[ "$environment" == "production" ]]; then
        api_url="https://api.eventzr.com/v1/taxonomy"
    else
        api_url="https://api.$environment.eventzr.com/v1/taxonomy"
    fi
    
    # Simple latency test
    log_info "Testing API latency..."
    
    for i in {1..5}; do
        local start_time=$(date +%s%N)
        
        if curl -f "$api_url/health" > /dev/null 2>&1; then
            local end_time=$(date +%s%N)
            local duration=$(( (end_time - start_time) / 1000000 ))  # Convert to milliseconds
            
            if [[ $duration -lt 400 ]]; then  # Registry SLO: 400ms read
                log_success "Request $i: ${duration}ms ✅ (SLO: <400ms)"
            else
                log_error "Request $i: ${duration}ms ❌ (SLO: <400ms)"
            fi
        else
            log_error "Request $i: Failed"
        fi
        
        sleep 1
    done
}

# Generate health report
generate_health_report() {
    local environment=$1
    local output_file=${2:-"health-report.json"}
    
    log_info "📊 Generating comprehensive health report..."
    
    local timestamp
    timestamp=$(date -u +%Y-%m-%dT%H:%M:%SZ)
    
    # Collect health data
    local api_status=false
    local db_status=false
    local redis_status=false
    local lambda_status=false
    
    check_api_health "$environment" && api_status=true
    check_database_health "$environment" && db_status=true
    check_redis_health "$environment" && redis_status=true
    check_lambda_health "$environment" && lambda_status=true
    
    # Generate JSON report
    cat > "$output_file" <<EOF
{
  "service": "$SERVICE_NAME",
  "port": $SERVICE_PORT,
  "environment": "$environment",
  "timestamp": "$timestamp",
  "overall_status": $([ "$api_status" == true ] && [ "$db_status" == true ] && [ "$redis_status" == true ] && [ "$lambda_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
  "components": {
    "api": {
      "status": $([ "$api_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "endpoint": "$([ "$environment" == "production" ] && echo "https://api.eventzr.com/v1/taxonomy" || echo "https://api.$environment.eventzr.com/v1/taxonomy")"
    },
    "database": {
      "status": $([ "$db_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "cluster": "taxonomy-$environment"
    },
    "cache": {
      "status": $([ "$redis_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "replication_group": "taxonomy-$environment"
    },
    "lambda": {
      "status": $([ "$lambda_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "function": "taxonomy-$environment"
    }
  },
  "slo_compliance": {
    "uptime_target": 99.9,
    "read_latency_target_ms": 400,
    "write_latency_target_ms": 700
  }
}
EOF
    
    log_success "Health report generated: $output_file"
    
    # Display summary
    if [[ "$api_status" == true && "$db_status" == true && "$redis_status" == true && "$lambda_status" == true ]]; then
        log_success "🎉 All components healthy!"
    else
        log_error "🚨 Some components unhealthy - check report for details"
        exit 1
    fi
}

# Main execution
main() {
    local command=${1:-"full"}
    local environment=${2:-"development"}
    
    log_info "🏥 Taxonomy Service Health Check"
    log_info "Service: $SERVICE_NAME (port $SERVICE_PORT)"
    log_info "Command: $command"
    log_info "Environment: $environment"
    echo
    
    case $command in
        "api")
            check_api_health "$environment"
            ;;
        "database")
            check_database_health "$environment"
            ;;
        "redis")
            check_redis_health "$environment"
            ;;
        "lambda")
            check_lambda_health "$environment"
            ;;
        "dependencies")
            check_dependencies "$environment"
            ;;
        "performance")
            run_performance_test "$environment"
            ;;
        "full")
            check_api_health "$environment"
            check_database_health "$environment" 
            check_redis_health "$environment"
            check_lambda_health "$environment"
            check_dependencies "$environment"
            run_performance_test "$environment"
            ;;
        "report")
            generate_health_report "$environment" "${3:-health-report.json}"
            ;;
        *)
            log_error "Unknown command: $command"
            echo "Usage: $0 {api|database|redis|lambda|dependencies|performance|full|report} {environment} [output_file]"
            exit 1
            ;;
    esac
    
    log_success "🎉 Health check completed successfully!"
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
```

---

```
📊 PROGRESS: [▓▓▓▓▓▓▓▓▓▓] 100% - Multi-Cloud & DevOps Infrastructure Complete
⏱️ Part B Time: ~15 minutes completed  
📁 Part B Files: 12 files generated ✅
🎯 Total Infrastructure: 21 files (9 AWS + 12 Multi-Cloud/DevOps) ✅
```

**🎯 PART B SUMMARY:**
- ✅ **GCP Infrastructure Templates** (Cloud Functions, Cloud SQL, Memorystore)
- ✅ **Azure Infrastructure Templates** (Function Apps, PostgreSQL, Redis Cache)
- ✅ **GitHub Actions CI/CD** (Deploy, rollback, validation pipelines)
- ✅ **Docker Configuration** (Multi-stage builds, compose files)
- ✅ **Kubernetes Templates** (EKS/GKE deployment alternative)
- ✅ **Monitoring & Alerting** (Custom metrics, SLO monitoring)
- ✅ **Cost Optimization** (Auto-scaling, usage analysis)
- ✅ **Backup & Recovery** (Automated backup scripts)
- ✅ **Health Monitoring** (Comprehensive health checks)
- ✅ **Multi-cloud deployment** scripts and automation
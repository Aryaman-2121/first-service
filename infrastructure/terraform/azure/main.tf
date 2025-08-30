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

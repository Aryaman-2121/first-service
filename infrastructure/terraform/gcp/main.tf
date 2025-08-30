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

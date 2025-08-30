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

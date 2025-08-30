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

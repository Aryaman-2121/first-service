/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Terraform Variables - Taxonomy Service
 * Service: taxonomy (3201)
 */

# Environment configuration
variable "environment" {
  description = "Deployment environment"
  type        = string
  validation {
    condition     = contains(["development", "staging", "production"], var.environment)
    error_message = "Environment must be development, staging, or production."
  }
}

variable "aws_region" {
  description = "AWS region for deployment"
  type        = string
  default     = "us-east-1"
  validation {
    condition     = can(regex("^[a-z0-9-]+$", var.environment))
    error_message = "AWS region must be valid region identifier."
  }
}

# Database variables (from registry specifications)
variable "db_instance_class" {
  description = "RDS instance class"
  type        = string
  default     = "db.t4g.medium"
  validation {
    condition     = can(regex("^db\\.", var.db_instance_class))
    error_message = "Database instance class must be valid RDS instance type."
  }
}

variable "db_allocated_storage" {
  description = "Initial database storage in GB"
  type        = number
  default     = 20
  validation {
    condition     = var.db_allocated_storage >= 20 && var.db_allocated_storage <= 16384
    error_message = "Database storage must be between 20 and 16384 GB."
  }
}

variable "db_max_allocated_storage" {
  description = "Maximum database storage for autoscaling in GB"
  type        = number
  default     = 1000
  validation {
    condition     = var.db_max_allocated_storage >= var.db_allocated_storage
    error_message = "Maximum storage must be greater than initial storage."
  }
}

# Cache variables (registry: 300s TTL)
variable "redis_node_type" {
  description = "ElastiCache Redis node type"
  type        = string
  default     = "cache.t4g.micro"
  validation {
    condition     = can(regex("^cache\\.", var.redis_node_type))
    error_message = "Redis node type must be valid ElastiCache node type."
  }
}

variable "redis_auth_token" {
  description = "Redis AUTH token for security"
  type        = string
  sensitive   = true
  validation {
    condition     = length(var.redis_auth_token) >= 16
    error_message = "Redis auth token must be at least 16 characters."
  }
}

# Lambda configuration
variable "lambda_memory" {
  description = "Lambda memory allocation in MB"
  type        = number
  default     = 1024
  validation {
    condition     = var.lambda_memory >= 128 && var.lambda_memory <= 10240
    error_message = "Lambda memory must be between 128 and 10240 MB."
  }
}

variable "lambda_timeout" {
  description = "Lambda timeout in seconds"
  type        = number
  default     = 30
  validation {
    condition     = var.lambda_timeout >= 3 && var.lambda_timeout <= 900
    error_message = "Lambda timeout must be between 3 and 900 seconds."
  }
}

# Security variables
variable "enable_deletion_protection" {
  description = "Enable deletion protection for critical resources"
  type        = bool
  default     = true
}

variable "backup_retention_days" {
  description = "Number of days to retain backups"
  type        = number
  default     = 7
  validation {
    condition     = var.backup_retention_days >= 1 && var.backup_retention_days <= 35
    error_message = "Backup retention must be between 1 and 35 days."
  }
}

# Monitoring variables
variable "enable_enhanced_monitoring" {
  description = "Enable enhanced monitoring for database"
  type        = bool
  default     = true
}

variable "monitoring_interval" {
  description = "Enhanced monitoring interval in seconds"
  type        = number
  default     = 60
  validation {
    condition     = contains([0, 1, 5, 10, 15, 30, 60], var.monitoring_interval)
    error_message = "Monitoring interval must be 0, 1, 5, 10, 15, 30, or 60."
  }
}

# Cost optimization variables
variable "enable_spot_instances" {
  description = "Use spot instances for non-production workloads"
  type        = bool
  default     = false
}

variable "auto_pause" {
  description = "Enable Aurora auto-pause for development"
  type        = bool
  default     = false
}

# Network variables
variable "vpc_id" {
  description = "VPC ID for resource deployment"
  type        = string
  default     = null
}

variable "private_subnet_ids" {
  description = "Private subnet IDs for Lambda deployment"
  type        = list(string)
  default     = []
}

variable "database_subnet_ids" {
  description = "Database subnet IDs for RDS deployment"
  type        = list(string)
  default     = []
}

# Feature flags
variable "enable_opensearch" {
  description = "Enable OpenSearch for full-text search"
  type        = bool
  default     = true
}

variable "enable_redis_cluster" {
  description = "Enable Redis clustering for high availability"
  type        = bool
  default     = false
}

variable "enable_multi_az" {
  description = "Enable Multi-AZ deployment for high availability"
  type        = bool
  default     = true
}

# Registry compliance variables (locked values)
variable "service_name" {
  description = "Service name from registry (immutable)"
  type        = string
  default     = "taxonomy"
  validation {
    condition     = var.service_name == "taxonomy"
    error_message = "Service name must match registry value: taxonomy"
  }
}

variable "service_port" {
  description = "Service port from registry (immutable)"
  type        = number
  default     = 3201
  validation {
    condition     = var.service_port == 3201
    error_message = "Service port must match registry value: 3201"
  }
}

variable "service_category" {
  description = "Service category from registry (immutable)"
  type        = string
  default     = "data"
  validation {
    condition     = var.service_category == "data"
    error_message = "Service category must match registry value: data"
  }
}

variable "rate_limit_rpm" {
  description = "API rate limit requests per minute from registry"
  type        = number
  default     = 600
  validation {
    condition     = var.rate_limit_rpm == 600
    error_message = "Rate limit must match registry value: 600 RPM"
  }
}

# Output values for cross-stack references
output "lambda_function_arn" {
  description = "ARN of the taxonomy Lambda function"
  value       = aws_lambda_function.taxonomy.arn
}

output "lambda_function_name" {
  description = "Name of the taxonomy Lambda function"
  value       = aws_lambda_function.taxonomy.function_name
}

output "database_cluster_endpoint" {
  description = "RDS cluster endpoint"
  value       = aws_rds_cluster.taxonomy.endpoint
  sensitive   = true
}

output "database_cluster_reader_endpoint" {
  description = "RDS cluster reader endpoint"
  value       = aws_rds_cluster.taxonomy.reader_endpoint
  sensitive   = true
}

output "redis_endpoint" {
  description = "ElastiCache Redis endpoint"
  value       = aws_elasticache_replication_group.taxonomy.configuration_endpoint_address
  sensitive   = true
}

output "opensearch_endpoint" {
  description = "OpenSearch domain endpoint"
  value       = aws_opensearch_domain.taxonomy.endpoint
  sensitive   = true
}

output "api_gateway_integration_uri" {
  description = "API Gateway integration URI for taxonomy service"
  value       = aws_lambda_function.taxonomy.invoke_arn
}

output "security_group_ids" {
  description = "Security group IDs for service integration"
  value = {
    lambda   = aws_security_group.taxonomy_lambda.id
    database = aws_security_group.taxonomy_database.id
    redis    = aws_security_group.taxonomy_redis.id
  }
}

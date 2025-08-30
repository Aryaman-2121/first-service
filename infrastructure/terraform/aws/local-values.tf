/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Local Values & Computed Configuration - Taxonomy Service
 * Dynamic configuration based on environment and registry specs
 */

locals {
  # Service identification (from registry)
  service_name     = "taxonomy"
  service_port     = 3201
  service_category = "data" 
  sequence_index   = 4

  # Environment-based configurations
  is_production = var.environment == "production"
  is_development = var.environment == "development"
  
  # Database configuration (registry cluster 2)
  database_config = {
    cluster_size     = 2  # Registry requirement
    instance_class   = local.is_production ? "db.r6g.large" : "db.t4g.medium"
    backup_retention = local.is_production ? 30 : 7
    multi_az        = local.is_production
    deletion_protection = local.is_production
    performance_insights = true
  }

  # Cache configuration (registry 300s TTL)
  cache_config = {
    node_type         = local.is_production ? "cache.r6g.large" : "cache.t4g.micro"
    num_cache_nodes   = local.is_production ? 3 : 2
    ttl_seconds      = 300  # Registry requirement
    auth_enabled     = true
    encryption_transit = true
    encryption_rest    = true
  }

  # Lambda configuration
  lambda_config = {
    memory_size = local.is_production ? 1024 : 512
    timeout     = 30  # Registry SLO compliance
    runtime     = "nodejs20.x"
    reserved_concurrency = local.is_production ? 100 : 10
    provisioned_concurrency = local.is_production ? 5 : 0
  }

  # API Gateway configuration (registry: 600 RPM)
  api_config = {
    rate_limit    = 600   # Registry requirement
    burst_limit   = 1200  # 2x rate limit
    quota_limit   = local.is_production ? 500000 : 50000  # Monthly
    throttle_settings = {
      rate_limit  = 600
      burst_limit = 1200
    }
  }

  # Security configuration
  security_config = {
    encryption_in_transit = true
    encryption_at_rest   = true
    iam_database_authentication = true
    vpc_security_groups_only    = true
    ssl_enforcement            = true
  }

  # Monitoring configuration (registry SLOs)
  monitoring_config = {
    # Registry SLO targets
    slo_uptime_pct    = 99.9
    slo_p95_read_ms   = 400
    slo_p95_write_ms  = 700
    
    # Alarm thresholds (90% of SLO)
    error_rate_threshold = 0.1   # 0.1% error budget
    latency_threshold    = 360   # 90% of 400ms SLO
    
    # Log retention
    log_retention_days = local.is_production ? 30 : 14
    
    # Enhanced monitoring
    detailed_monitoring = true
    performance_insights = true
    slow_query_log      = true
  }

  # Event processing configuration
  events_config = {
    queue_visibility_timeout = 300
    dlq_max_receive_count    = 3
    message_retention_days   = 14
    event_retention_days     = 90  # Registry requirement
    batch_size              = 10
    max_concurrency         = 5
  }

  # Cost optimization settings
  cost_config = {
    enable_savings_plans = local.is_production
    enable_spot_instances = !local.is_production
    auto_pause_minutes   = local.is_development ? 5 : null
    scale_down_schedule  = local.is_development ? "cron(0 22 * * ? *)" : null
    scale_up_schedule    = local.is_development ? "cron(0 8 * * ? *)" : null
  }

  # Resource naming patterns
  naming = {
    prefix = "${local.service_name}-${var.environment}"
    
    # Resource names
    lambda_function        = "${local.service_name}-${var.environment}"
    lambda_events_processor = "${local.service_name}-events-processor-${var.environment}"
    database_cluster       = "${local.service_name}-${var.environment}"
    redis_cluster          = "${local.service_name}-${var.environment}"
    opensearch_domain      = "${local.service_name}-${var.environment}"
    
    # IAM resources
    lambda_role           = "${local.service_name}-lambda-${var.environment}"
    events_lambda_role    = "${local.service_name}-events-lambda-${var.environment}"
    
    # Security groups
    lambda_sg     = "${local.service_name}-lambda-${var.environment}"
    database_sg   = "${local.service_name}-db-${var.environment}"
    redis_sg      = "${local.service_name}-redis-${var.environment}"
    opensearch_sg = "${local.service_name}-opensearch-${var.environment}"
  }

  # Common tags applied to all resources
  common_tags = {
    # Registry compliance tags
    Service     = local.service_name
    Port        = tostring(local.service_port)
    Category    = local.service_category
    Sequence    = tostring(local.sequence_index)
    
    # Environment tags
    Environment = var.environment
    Region      = data.aws_region.current.name
    
    # Platform tags
    Platform    = "eventzr"
    Team        = "data-platform"
    Project     = "eventzr-microservices"
    
    # Management tags
    Terraform   = "true"
    ManagedBy   = "terraform"
    CreatedDate = "2025-08-28"
    
    # Cost allocation
    CostCenter  = "data-services"
    BillTo      = local.is_production ? "production" : "development"
    
    # Compliance
    DataClassification = "internal"
    BackupRequired     = tostring(local.database_config.backup_retention > 0)
    MonitoringEnabled  = "true"
  }

  # Environment-specific resource configurations
  environment_configs = {
    development = {
      instance_count          = 1
      enable_deletion_protection = false
      backup_retention_days   = 7
      log_retention_days     = 7
      auto_pause_enabled     = true
    }
    staging = {
      instance_count          = 2
      enable_deletion_protection = false
      backup_retention_days   = 14
      log_retention_days     = 14
      auto_pause_enabled     = false
    }
    production = {
      instance_count          = 3
      enable_deletion_protection = true
      backup_retention_days   = 30
      log_retention_days     = 30
      auto_pause_enabled     = false
    }
  }

  # Current environment configuration
  current_config = local.environment_configs[var.environment]

  # Service integration URLs (Golden Rules compliance)
  service_urls = {
    auth_service      = "https://api.eventzr.com/v1/auth"           # Port 3100
    audit_service     = "https://api.eventzr.com/v1/audit"          # Port 3101
    masterdata_service = "https://api.eventzr.com/v1/masterdata"     # Port 3200
    api_gateway       = "https://api.eventzr.com"                   # Port 3000
    secrets_kms       = "https://api.eventzr.com/v1/secrets-kms"    # Port 3902
  }
}

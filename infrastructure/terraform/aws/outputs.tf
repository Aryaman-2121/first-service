/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Terraform Outputs - Taxonomy Service
 * Provides integration points for other services
 */

# Service metadata outputs
output "service_metadata" {
  description = "Complete service metadata for integration"
  value = {
    name     = "taxonomy"
    port     = 3201
    category = "data"
    sequence = 4
    environment = var.environment
    region   = data.aws_region.current.name
  }
}

# Network outputs
output "vpc_config" {
  description = "VPC configuration for service integration"
  value = {
    vpc_id     = data.aws_vpc.eventzr_vpc.id
    subnet_ids = data.aws_subnets.private_subnets.ids
  }
}

# Database outputs
output "database_config" {
  description = "Database configuration for application"
  value = {
    cluster_identifier = aws_rds_cluster.taxonomy.cluster_identifier
    endpoint          = aws_rds_cluster.taxonomy.endpoint
    reader_endpoint   = aws_rds_cluster.taxonomy.reader_endpoint
    port             = aws_rds_cluster.taxonomy.port
    database_name    = aws_rds_cluster.taxonomy.database_name
    secret_arn       = aws_secretsmanager_secret.taxonomy_db.arn
  }
  sensitive = true
}

# Cache outputs
output "cache_config" {
  description = "Cache configuration for application"
  value = {
    endpoint               = aws_elasticache_replication_group.taxonomy.configuration_endpoint_address
    port                  = 6379
    replication_group_id  = aws_elasticache_replication_group.taxonomy.replication_group_id
    ttl_seconds          = 300  # Registry specification
  }
  sensitive = true
}

# Search outputs
output "search_config" {
  description = "Search configuration for application"
  value = {
    endpoint     = aws_opensearch_domain.taxonomy.endpoint
    domain_name  = aws_opensearch_domain.taxonomy.domain_name
    arn         = aws_opensearch_domain.taxonomy.arn
  }
  sensitive = true
}

# Lambda outputs
output "lambda_config" {
  description = "Lambda configuration for integration"
  value = {
    function_name = aws_lambda_function.taxonomy.function_name
    function_arn  = aws_lambda_function.taxonomy.arn
    invoke_arn    = aws_lambda_function.taxonomy.invoke_arn
    function_url  = aws_lambda_function_url.taxonomy.function_url
  }
}

# Event processing outputs
output "events_config" {
  description = "Event processing configuration"
  value = {
    queue_url                = aws_sqs_queue.taxonomy_events.url
    queue_arn                = aws_sqs_queue.taxonomy_events.arn
    dlq_url                 = aws_sqs_queue.taxonomy_events_dlq.url
    dlq_arn                 = aws_sqs_queue.taxonomy_events_dlq.arn
    processor_function_name = aws_lambda_function.taxonomy_events_processor.function_name
    event_bus_name          = data.aws_cloudwatch_event_bus.eventzr.name
  }
}

# Security outputs
output "security_config" {
  description = "Security configuration for service integration"
  value = {
    lambda_security_group   = aws_security_group.taxonomy_lambda.id
    database_security_group = aws_security_group.taxonomy_database.id
    redis_security_group    = aws_security_group.taxonomy_redis.id
    lambda_role_arn        = aws_iam_role.taxonomy_lambda.arn
    events_lambda_role_arn = aws_iam_role.taxonomy_events_lambda.arn
  }
}

# API Gateway outputs
output "api_gateway_config" {
  description = "API Gateway configuration for taxonomy service"
  value = {
    rest_api_id      = data.aws_api_gateway_rest_api.eventzr.id
    resource_id      = aws_api_gateway_resource.taxonomy.id
    proxy_resource_id = aws_api_gateway_resource.taxonomy_proxy.id
    method_id        = aws_api_gateway_method.taxonomy_proxy.id
    integration_uri  = aws_lambda_function.taxonomy.invoke_arn
    usage_plan_id    = aws_api_gateway_usage_plan.taxonomy.id
  }
}

# Monitoring outputs
output "monitoring_config" {
  description = "Monitoring and alerting configuration"
  value = {
    dashboard_url = "https://${data.aws_region.current.name}.console.aws.amazon.com/cloudwatch/home?region=${data.aws_region.current.name}#dashboards:name=${aws_cloudwatch_dashboard.taxonomy.dashboard_name}"
    log_groups = {
      lambda = aws_cloudwatch_log_group.taxonomy.name
      redis  = aws_cloudwatch_log_group.taxonomy_redis.name
    }
    alarms = {
      error_rate = aws_cloudwatch_metric_alarm.taxonomy_error_rate.arn
      latency    = aws_cloudwatch_metric_alarm.taxonomy_latency_p95.arn
      db_connections = aws_cloudwatch_metric_alarm.taxonomy_database_connections.arn
    }
  }
}

# Cost tracking outputs
output "cost_tags" {
  description = "Cost allocation tags for billing"
  value = local.common_tags
}

# Integration endpoints for other services
output "service_endpoints" {
  description = "Service endpoints for inter-service communication"
  value = {
    internal_url     = aws_lambda_function_url.taxonomy.function_url
    api_gateway_url  = "https://api.eventzr.com/v1/taxonomy"
    health_endpoint  = "${aws_lambda_function_url.taxonomy.function_url}/health"
    metrics_endpoint = "${aws_lambda_function_url.taxonomy.function_url}/metrics"
  }
}

# Registry compliance validation outputs
output "registry_compliance" {
  description = "Registry compliance validation"
  value = {
    service_name = "taxonomy"
    port         = 3201
    category     = "data"
    sequence     = 4
    dependencies_upstream = ["secrets-kms", "masterdata"]
    rate_limit_rpm = 600
    slo_targets = {
      uptime_pct     = 99.9
      p95_ms_read    = 400
      p95_ms_write   = 700
    }
  }
}

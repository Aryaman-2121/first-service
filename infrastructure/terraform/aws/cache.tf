/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Redis Cache Infrastructure - Taxonomy Service  
 * Registry: 300s TTL, high-performance requirements
 */

# Redis subnet group
resource "aws_elasticache_subnet_group" "taxonomy" {
  name       = "taxonomy-${var.environment}"
  subnet_ids = data.aws_subnets.private_subnets.ids

  tags = merge(local.common_tags, {
    Name = "taxonomy-redis-subnet-group-${var.environment}"
  })
}

# Redis parameter group
resource "aws_elasticache_parameter_group" "taxonomy" {
  family = "redis7"
  name   = "taxonomy-${var.environment}"

  # Registry requirement: 300s TTL optimization
  parameter {
    name  = "timeout"
    value = "300"
  }
  
  parameter {
    name  = "tcp-keepalive"
    value = "60"
  }
  
  # Memory optimization for taxonomy data
  parameter {
    name  = "maxmemory-policy"
    value = "allkeys-lru"
  }
  
  parameter {
    name  = "notify-keyspace-events"
    value = "Ex"  # Enable expiry events
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-redis-params-${var.environment}"
  })
}

# Redis replication group (cluster mode disabled for simplicity)
resource "aws_elasticache_replication_group" "taxonomy" {
  replication_group_id       = "taxonomy-${var.environment}"
  description                = "Redis cluster for taxonomy service caching"
  
  node_type                  = local.redis_node_type
  port                       = 6379
  parameter_group_name       = aws_elasticache_parameter_group.taxonomy.name
  
  num_cache_clusters         = var.environment == "production" ? 3 : 2
  
  # Security
  subnet_group_name          = aws_elasticache_subnet_group.taxonomy.name
  security_group_ids         = [aws_security_group.taxonomy_redis.id]
  at_rest_encryption_enabled = true
  transit_encryption_enabled = true
  auth_token                 = var.redis_auth_token
  
  # Backup
  snapshot_retention_limit   = var.environment == "production" ? 7 : 2
  snapshot_window           = "05:00-07:00"
  maintenance_window        = "sun:07:00-sun:09:00"
  
  # Performance
  multi_az_enabled          = var.environment == "production"
  automatic_failover_enabled = var.environment == "production"
  
  # Logging
  log_delivery_configuration {
    destination      = aws_cloudwatch_log_group.taxonomy_redis.name
    destination_type = "cloudwatch-logs"
    log_format       = "text"
    log_type         = "slow-log"
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-redis-${var.environment}"
    Type = "cache-cluster"
    TTL  = "300s"
  })

  lifecycle {
    ignore_changes = [auth_token]
  }
}

# CloudWatch log group for Redis
resource "aws_cloudwatch_log_group" "taxonomy_redis" {
  name              = "/aws/elasticache/taxonomy/${var.environment}/slow-log"
  retention_in_days = var.environment == "production" ? 30 : 7

  tags = merge(local.common_tags, {
    Name = "taxonomy-redis-logs-${var.environment}"
    Type = "redis-logs"
  })
}

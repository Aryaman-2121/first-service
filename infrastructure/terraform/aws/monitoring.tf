/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * CloudWatch Monitoring - Taxonomy Service
 * Registry SLOs: 99.9% uptime, 400ms read, 700ms write
 */

# CloudWatch dashboard for taxonomy service
resource "aws_cloudwatch_dashboard" "taxonomy" {
  dashboard_name = "taxonomy-${var.environment}"

  dashboard_body = jsonencode({
    widgets = [
      {
        type   = "metric"
        x      = 0
        y      = 0
        width  = 12
        height = 6

        properties = {
          metrics = [
            ["AWS/Lambda", "Duration", "FunctionName", aws_lambda_function.taxonomy.function_name],
            ["AWS/Lambda", "Errors", "FunctionName", aws_lambda_function.taxonomy.function_name],
            ["AWS/Lambda", "Invocations", "FunctionName", aws_lambda_function.taxonomy.function_name],
            ["AWS/Lambda", "Throttles", "FunctionName", aws_lambda_function.taxonomy.function_name]
          ]
          view    = "timeSeries"
          stacked = false
          region  = data.aws_region.current.name
          title   = "Taxonomy Lambda Metrics"
          period  = 300
        }
      },
      {
        type   = "metric"
        x      = 0
        y      = 6
        width  = 12
        height = 6

        properties = {
          metrics = [
            ["AWS/RDS", "DatabaseConnections", "DBClusterIdentifier", aws_rds_cluster.taxonomy.cluster_identifier],
            ["AWS/RDS", "CPUUtilization", "DBClusterIdentifier", aws_rds_cluster.taxonomy.cluster_identifier],
            ["AWS/RDS", "FreeableMemory", "DBClusterIdentifier", aws_rds_cluster.taxonomy.cluster_identifier],
            ["AWS/RDS", "ReadLatency", "DBClusterIdentifier", aws_rds_cluster.taxonomy.cluster_identifier],
            ["AWS/RDS", "WriteLatency", "DBClusterIdentifier", aws_rds_cluster.taxonomy.cluster_identifier]
          ]
          view   = "timeSeries"
          region = data.aws_region.current.name
          title  = "Database Performance Metrics"
          period = 300
        }
      },
      {
        type   = "metric"
        x      = 12
        y      = 0
        width  = 12
        height = 6

        properties = {
          metrics = [
            ["AWS/ElastiCache", "CPUUtilization", "CacheClusterId", "${aws_elasticache_replication_group.taxonomy.replication_group_id}-001"],
            ["AWS/ElastiCache", "FreeableMemory", "CacheClusterId", "${aws_elasticache_replication_group.taxonomy.replication_group_id}-001"],
            ["AWS/ElastiCache", "NetworkBytesIn", "CacheClusterId", "${aws_elasticache_replication_group.taxonomy.replication_group_id}-001"],
            ["AWS/ElastiCache", "NetworkBytesOut", "CacheClusterId", "${aws_elasticache_replication_group.taxonomy.replication_group_id}-001"]
          ]
          view   = "timeSeries"
          region = data.aws_region.current.name
          title  = "Cache Performance Metrics"
          period = 300
        }
      }
    ]
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-dashboard-${var.environment}"
    Type = "monitoring-dashboard"
  })
}

# CloudWatch alarms for SLO monitoring
resource "aws_cloudwatch_metric_alarm" "taxonomy_error_rate" {
  alarm_name          = "taxonomy-error-rate-${var.environment}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "2"
  metric_name         = "Errors"
  namespace           = "AWS/Lambda"
  period              = "300"
  statistic           = "Sum"
  threshold           = "10"
  alarm_description   = "Taxonomy service error rate too high"
  alarm_actions       = [data.aws_sns_topic.alerts.arn]

  dimensions = {
    FunctionName = aws_lambda_function.taxonomy.function_name
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-error-alarm-${var.environment}"
    Type = "error-monitoring"
  })
}

resource "aws_cloudwatch_metric_alarm" "taxonomy_latency_p95" {
  alarm_name          = "taxonomy-latency-p95-${var.environment}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "3"
  metric_name         = "Duration"
  namespace           = "AWS/Lambda"
  period              = "300"
  statistic           = "Average"
  extended_statistic  = "p95"
  threshold           = "400"  # Registry SLO: 400ms read
  alarm_description   = "Taxonomy service P95 latency exceeds SLO"
  alarm_actions       = [data.aws_sns_topic.alerts.arn]

  dimensions = {
    FunctionName = aws_lambda_function.taxonomy.function_name
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-latency-alarm-${var.environment}"
    Type = "performance-monitoring"
  })
}

resource "aws_cloudwatch_metric_alarm" "taxonomy_database_connections" {
  alarm_name          = "taxonomy-db-connections-${var.environment}"
  comparison_operator = "GreaterThanThreshold"
  evaluation_periods  = "2"
  metric_name         = "DatabaseConnections"
  namespace           = "AWS/RDS"
  period              = "300"
  statistic           = "Average"
  threshold           = "80"
  alarm_description   = "Taxonomy database connection count too high"
  alarm_actions       = [data.aws_sns_topic.alerts.arn]

  dimensions = {
    DBClusterIdentifier = aws_rds_cluster.taxonomy.cluster_identifier
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-db-connections-alarm-${var.environment}"
    Type = "database-monitoring"
  })
}

# Data source for shared SNS alerts topic
data "aws_sns_topic" "alerts" {
  name = "eventzr-alerts-${var.environment}"
}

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

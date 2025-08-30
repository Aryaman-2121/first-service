/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Cost Optimization Infrastructure - Taxonomy Service
 * Automated scaling and cost controls
 */

# Lambda Reserved Concurrency for cost control
resource "aws_lambda_reserved_concurrency_setting" "taxonomy" {
  count                      = var.environment == "production" ? 1 : 0
  function_name              = aws_lambda_function.taxonomy.function_name
  reserved_concurrent_executions = 50  # Prevents unlimited scaling costs
}

# Lambda Provisioned Concurrency for performance (production only)
resource "aws_lambda_provisioned_concurrency_config" "taxonomy" {
  count                     = var.environment == "production" ? 1 : 0
  function_name             = aws_lambda_function.taxonomy.function_name
  provisioned_concurrent_executions = 5
  qualifier                = aws_lambda_function.taxonomy.version
}

# RDS Aurora Auto Pause for development
resource "aws_rds_cluster" "taxonomy_dev_scaling" {
  count = var.environment == "development" ? 1 : 0
  
  # This extends the main RDS cluster with auto-pause
  depends_on = [aws_rds_cluster.taxonomy]
  
  # Note: This would typically be handled through Aurora Serverless v2 scaling
  serverlessv2_scaling_configuration {
    max_capacity = 1
    min_capacity = 0.5
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-dev-scaling-${var.environment}"
    Type = "cost-optimization"
  })
}

# EventBridge cost optimization rule
resource "aws_cloudwatch_event_rule" "taxonomy_cost_optimization" {
  name        = "taxonomy-cost-optimization-${var.environment}"
  description = "Trigger cost optimization actions for taxonomy service"
  
  # Run daily at 2 AM UTC
  schedule_expression = "cron(0 2 * * ? *)"

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-optimization-${var.environment}"
    Type = "cost-automation"
  })
}

# Lambda function for cost optimization
resource "aws_lambda_function" "taxonomy_cost_optimizer" {
  filename         = "${path.module}/../../dist/cost-optimizer.zip"
  function_name    = "taxonomy-cost-optimizer-${var.environment}"
  role            = aws_iam_role.taxonomy_cost_optimizer.arn
  handler         = "index.handler"
  runtime         = "python3.11"
  timeout         = 300

  environment {
    variables = {
      SERVICE_NAME = "taxonomy"
      ENVIRONMENT  = var.environment
      RDS_CLUSTER_ID = aws_rds_cluster.taxonomy.cluster_identifier
      REDIS_REPLICATION_GROUP_ID = aws_elasticache_replication_group.taxonomy.replication_group_id
    }
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-optimizer-${var.environment}"
    Type = "cost-automation-function"
  })
}

# IAM role for cost optimizer Lambda
resource "aws_iam_role" "taxonomy_cost_optimizer" {
  name = "taxonomy-cost-optimizer-${var.environment}"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "lambda.amazonaws.com"
        }
      }
    ]
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-cost-optimizer-role-${var.environment}"
  })
}

# Cost optimizer Lambda permissions
resource "aws_iam_role_policy" "taxonomy_cost_optimizer" {
  name = "taxonomy-cost-optimizer-policy-${var.environment}"
  role = aws_iam_role.taxonomy_cost_optimizer.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "rds:DescribeDBClusters",
          "rds:DescribeDBInstances",
          "rds:ModifyDBCluster",
          "elasticache:DescribeReplicationGroups",
          "elasticache:DescribeCacheClusters",
          "cloudwatch:GetMetricStatistics",
          "logs:CreateLogGroup",
          "logs:CreateLogStream",
          "logs:PutLogEvents"
        ]
        Resource = "*"
      }
    ]
  })
}

# EventBridge target for cost optimizer
resource "aws_cloudwatch_event_target" "taxonomy_cost_optimizer" {
  rule      = aws_cloudwatch_event_rule.taxonomy_cost_optimization.name
  target_id = "TaxonomyCostOptimizer"
  arn       = aws_lambda_function.taxonomy_cost_optimizer.arn
}

# Lambda permission for EventBridge
resource "aws_lambda_permission" "taxonomy_cost_optimizer_eventbridge" {
  statement_id  = "AllowExecutionFromEventBridge"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.taxonomy_cost_optimizer.function_name
  principal     = "events.amazonaws.com"
  source_arn    = aws_cloudwatch_event_rule.taxonomy_cost_optimization.arn
}

# Cost allocation tags for detailed billing
resource "aws_resourcegroupstaggingapi_resource" "taxonomy_cost_allocation" {
  resource_arn_list = [
    aws_lambda_function.taxonomy.arn,
    aws_rds_cluster.taxonomy.arn,
    aws_elasticache_replication_group.taxonomy.arn
  ]

  tags = {
    CostCenter     = "data-services"
    Project        = "eventzr-taxonomy"
    BillTo         = var.environment
    ServiceOwner   = "data-platform-team"
    BusinessUnit   = "platform"
    
    # Cost tracking
    MonthlyCostBudget = var.environment == "production" ? "1000" : "100"
    CostOptimized     = "true"
    AutoScaling      = "enabled"
  }
}

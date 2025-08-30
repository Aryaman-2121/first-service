/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Event Infrastructure - Taxonomy Service
 * Registry: AsyncAPI events, real-time data updates
 */

# EventBridge custom bus for taxonomy events
data "aws_cloudwatch_event_bus" "eventzr" {
  name = "eventzr-${var.environment}"
}

# EventBridge rule for taxonomy updates
resource "aws_cloudwatch_event_rule" "taxonomy_updated" {
  name        = "taxonomy-updated-${var.environment}"
  description = "Route taxonomy update events to downstream services"
  event_bus_name = data.aws_cloudwatch_event_bus.eventzr.name

  event_pattern = jsonencode({
    source      = ["taxonomy"]
    detail-type = ["Taxonomy Updated", "Category Created", "Category Updated", "Entity Classified"]
    detail = {
      tenant_id = [{ exists = true }]
      entity_type = [{ exists = true }]
    }
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-event-rule-${var.environment}"
    Type = "eventbridge-rule"
  })
}

# SQS queue for taxonomy event processing
resource "aws_sqs_queue" "taxonomy_events" {
  name = "taxonomy-events-${var.environment}"
  
  # Performance configuration
  visibility_timeout_seconds = 300
  message_retention_seconds  = 1209600  # 14 days
  max_message_size          = 262144   # 256KB
  delay_seconds             = 0
  receive_wait_time_seconds = 20       # Long polling
  
  # Security
  kms_master_key_id                 = data.aws_kms_key.sqs.arn
  kms_data_key_reuse_period_seconds = 300
  
  # Dead letter queue
  redrive_policy = jsonencode({
    deadLetterTargetArn = aws_sqs_queue.taxonomy_events_dlq.arn
    maxReceiveCount     = 3
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-events-queue-${var.environment}"
    Type = "event-processing"
  })
}

# Dead letter queue for failed event processing
resource "aws_sqs_queue" "taxonomy_events_dlq" {
  name = "taxonomy-events-dlq-${var.environment}"
  
  message_retention_seconds = 2419200  # 28 days
  kms_master_key_id        = data.aws_kms_key.sqs.arn

  tags = merge(local.common_tags, {
    Name = "taxonomy-events-dlq-${var.environment}"
    Type = "dead-letter-queue"
  })
}

# EventBridge target: SQS queue
resource "aws_cloudwatch_event_target" "taxonomy_sqs" {
  rule           = aws_cloudwatch_event_rule.taxonomy_updated.name
  target_id      = "TaxonomySQSTarget"
  arn           = aws_sqs_queue.taxonomy_events.arn
  event_bus_name = data.aws_cloudwatch_event_bus.eventzr.name

  # Message transformation
  sqs_target {
    message_group_id = "taxonomy-${var.environment}"
  }

  # Input transformation for consistent event format
  input_transformer {
    input_paths = {
      tenant_id   = "$.detail.tenant_id"
      entity_type = "$.detail.entity_type"
      entity_id   = "$.detail.entity_id"
      event_type  = "$.detail-type"
      timestamp   = "$.time"
    }
    
    input_template = jsonencode({
      tenant_id   = "<tenant_id>"
      entity_type = "<entity_type>"
      entity_id   = "<entity_id>"
      event_type  = "<event_type>"
      timestamp   = "<timestamp>"
      source      = "taxonomy"
      service_port = 3201
      correlation_id = "$util.uuid()"
    })
  }
}

# SQS queue policy for EventBridge
resource "aws_sqs_queue_policy" "taxonomy_events" {
  queue_url = aws_sqs_queue.taxonomy_events.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "events.amazonaws.com"
        }
        Action   = "sqs:SendMessage"
        Resource = aws_sqs_queue.taxonomy_events.arn
        Condition = {
          StringEquals = {
            "aws:SourceAccount" = data.aws_caller_identity.current.account_id
          }
        }
      }
    ]
  })
}

# Lambda function for async event processing
resource "aws_lambda_function" "taxonomy_events_processor" {
  function_name = "taxonomy-events-processor-${var.environment}"
  role          = aws_iam_role.taxonomy_events_lambda.arn
  handler       = "dist/events.handler"
  runtime       = "nodejs20.x"
  
  timeout     = 60
  memory_size = 512
  
  filename         = "${path.module}/../../../dist/taxonomy-events.zip"
  source_code_hash = data.archive_file.taxonomy_events_zip.output_base64sha256

  vpc_config {
    subnet_ids         = data.aws_subnets.private_subnets.ids
    security_group_ids = [aws_security_group.taxonomy_lambda.id]
  }

  environment {
    variables = {
      NODE_ENV = var.environment
      SQS_QUEUE_URL = aws_sqs_queue.taxonomy_events.url
      DATABASE_URL = "postgresql://${aws_rds_cluster.taxonomy.master_username}:${aws_rds_cluster.taxonomy.master_password}@${aws_rds_cluster.taxonomy.endpoint}:5432/${aws_rds_cluster.taxonomy.database_name}"
    }
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-events-processor-${var.environment}"
    Type = "event-processor"
  })
}

# Event source mapping: SQS to Lambda
resource "aws_lambda_event_source_mapping" "taxonomy_events" {
  event_source_arn = aws_sqs_queue.taxonomy_events.arn
  function_name    = aws_lambda_function.taxonomy_events_processor.arn
  enabled          = true
  
  batch_size                         = 10
  maximum_batching_window_in_seconds = 5
  
  # Error handling
  function_response_types = ["ReportBatchItemFailures"]
}

# IAM role for events Lambda
resource "aws_iam_role" "taxonomy_events_lambda" {
  name = "taxonomy-events-lambda-${var.environment}"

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
    Name = "taxonomy-events-lambda-role-${var.environment}"
  })
}

# Events Lambda policies
resource "aws_iam_role_policy" "taxonomy_events_lambda" {
  name = "taxonomy-events-lambda-policy-${var.environment}"
  role = aws_iam_role.taxonomy_events_lambda.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "sqs:ReceiveMessage",
          "sqs:DeleteMessage",
          "sqs:GetQueueAttributes"
        ]
        Resource = aws_sqs_queue.taxonomy_events.arn
      },
      {
        Effect = "Allow"
        Action = [
          "rds-db:connect"
        ]
        Resource = "${aws_rds_cluster.taxonomy.arn}/*"
      }
    ]
  })
}

resource "aws_iam_role_policy_attachment" "taxonomy_events_lambda_basic" {
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
  role       = aws_iam_role.taxonomy_events_lambda.name
}

# Package for events processor
data "archive_file" "taxonomy_events_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../../backend/dist-events"
  output_path = "${path.module}/../../../dist/taxonomy-events.zip"
  excludes    = ["**/*.map", "**/*.test.js"]
}

# KMS key data source for SQS
data "aws_kms_key" "sqs" {
  key_id = "alias/eventzr-sqs-${var.environment}"
}

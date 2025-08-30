/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Lambda Infrastructure - Taxonomy Service
 * Registry: Port 3201, NestJS runtime, multi-tenant architecture
 */

# Lambda execution role
resource "aws_iam_role" "taxonomy_lambda" {
  name = "taxonomy-lambda-${var.environment}"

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
    Name = "taxonomy-lambda-role-${var.environment}"
    Type = "lambda-execution-role"
  })
}

# Lambda function policy
resource "aws_iam_role_policy" "taxonomy_lambda" {
  name = "taxonomy-lambda-policy-${var.environment}"
  role = aws_iam_role.taxonomy_lambda.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      # Database access
      {
        Effect = "Allow"
        Action = [
          "rds:DescribeDBInstances",
          "rds:DescribeDBClusters",
          "rds-db:connect"
        ]
        Resource = [
          aws_rds_cluster.taxonomy.arn,
          "${aws_rds_cluster.taxonomy.arn}:*"
        ]
      },
      # Secrets access
      {
        Effect = "Allow"
        Action = [
          "secretsmanager:GetSecretValue",
          "secretsmanager:DescribeSecret"
        ]
        Resource = [
          aws_secretsmanager_secret.taxonomy_db.arn,
          "arn:aws:secretsmanager:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:secret:eventzr/${var.environment}/secrets-kms/*"
        ]
      },
      # KMS access
      {
        Effect = "Allow"
        Action = [
          "kms:Decrypt",
          "kms:DescribeKey"
        ]
        Resource = [
          data.aws_kms_key.lambda.arn,
          data.aws_kms_key.rds.arn,
          data.aws_kms_key.secrets.arn
        ]
      },
      # OpenSearch access
      {
        Effect = "Allow"
        Action = [
          "es:ESHttpGet",
          "es:ESHttpPost",
          "es:ESHttpPut",
          "es:ESHttpDelete",
          "es:ESHttpHead"
        ]
        Resource = "${aws_opensearch_domain.taxonomy.arn}/*"
      },
      # EventBridge access
      {
        Effect = "Allow"
        Action = [
          "events:PutEvents"
        ]
        Resource = "arn:aws:events:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:event-bus/eventzr-${var.environment}"
      },
      # Service integration via VPC endpoints
      {
        Effect = "Allow"
        Action = [
          "execute-api:Invoke"
        ]
        Resource = [
          "arn:aws:execute-api:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:*/*/POST/*",
          "arn:aws:execute-api:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:*/*/GET/*",
          "arn:aws:execute-api:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:*/*/PUT/*",
          "arn:aws:execute-api:${data.aws_caller_identity.current.account_id}:*/*/DELETE/*"
        ]
      }
    ]
  })
}

# Attach basic Lambda execution role
resource "aws_iam_role_policy_attachment" "taxonomy_lambda_basic" {
  policy_arn = "arn:aws:iam::aws:policy/service-role/AWSLambdaVPCAccessExecutionRole"
  role       = aws_iam_role.taxonomy_lambda.name
}

# Lambda function
resource "aws_lambda_function" "taxonomy" {
  function_name = "taxonomy-${var.environment}"
  role          = aws_iam_role.taxonomy_lambda.arn
  handler       = "dist/main.handler"
  runtime       = "nodejs20.x"
  
  # Performance configuration from registry
  timeout     = local.lambda_timeout
  memory_size = local.lambda_memory
  
  # Package configuration
  filename         = "${path.module}/../../../dist/taxonomy.zip"
  source_code_hash = data.archive_file.taxonomy_zip.output_base64sha256
  
  # Network configuration
  vpc_config {
    subnet_ids         = data.aws_subnets.private_subnets.ids
    security_group_ids = [aws_security_group.taxonomy_lambda.id]
  }
  
  # Environment variables
  environment {
    variables = {
      NODE_ENV                    = var.environment
      DATABASE_URL               = "postgresql://${aws_rds_cluster.taxonomy.master_username}:${aws_rds_cluster.taxonomy.master_password}@${aws_rds_cluster.taxonomy.endpoint}:5432/${aws_rds_cluster.taxonomy.database_name}"
      REDIS_URL                  = "redis://${aws_elasticache_replication_group.taxonomy.configuration_endpoint_address}:6379"
      OPENSEARCH_ENDPOINT        = "https://${aws_opensearch_domain.taxonomy.endpoint}"
      
      # Service integration URLs (Golden Rules compliance)
      AUTH_SERVICE_URL           = "https://api.eventzr.com/v1/auth"           # Port 3100
      AUDIT_SERVICE_URL          = "https://api.eventzr.com/v1/audit"          # Port 3101  
      MASTERDATA_SERVICE_URL     = "https://api.eventzr.com/v1/masterdata"     # Port 3200
      API_GATEWAY_URL            = "https://api.eventzr.com"                   # Port 3000
      
      # Secret references
      DB_SECRET_ARN              = aws_secretsmanager_secret.taxonomy_db.arn
      SECRETS_KMS_KEY_ARN        = data.aws_kms_key.secrets.arn
      
      # Registry compliance
      SERVICE_NAME               = "taxonomy"
      SERVICE_PORT               = "3201"
      SERVICE_CATEGORY           = "data"
      
      # Performance tuning
      REDIS_TTL                  = "300"
      API_RATE_LIMIT            = "600"
      MAX_CONCURRENT_REQUESTS    = "100"
    }
  }

  # Runtime security
  kms_key_arn = data.aws_kms_key.lambda.arn

  # Performance monitoring
  tracing_config {
    mode = "Active"  # X-Ray tracing
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-function-${var.environment}"
    Type = "nodejs-lambda"
  })

  lifecycle {
    ignore_changes = [
      environment[0].variables["DATABASE_URL"]  # Managed by secrets
    ]
  }
}

# Lambda deployment package
data "archive_file" "taxonomy_zip" {
  type        = "zip"
  source_dir  = "${path.module}/../../../backend/dist"
  output_path = "${path.module}/../../../dist/taxonomy.zip"
  excludes    = ["**/*.map", "**/*.test.js"]
}

# Lambda log group
resource "aws_cloudwatch_log_group" "taxonomy" {
  name              = "/aws/lambda/taxonomy-${var.environment}"
  retention_in_days = var.environment == "production" ? 30 : 14

  tags = merge(local.common_tags, {
    Name = "taxonomy-lambda-logs-${var.environment}"
    Type = "lambda-logs"
  })
}

# Lambda function URL (for internal service communication)
resource "aws_lambda_function_url" "taxonomy" {
  function_name      = aws_lambda_function.taxonomy.function_name
  authorization_type = "AWS_IAM"
  
  cors {
    allow_credentials = false
    allow_origins     = ["*"]
    allow_methods     = ["GET", "POST", "PUT", "DELETE", "OPTIONS"]
    allow_headers     = ["*"]
    max_age          = 300
  }

  lifecycle {
    create_before_destroy = true
  }
}

# Lambda permissions for API Gateway
resource "aws_lambda_permission" "taxonomy_api_gateway" {
  statement_id  = "AllowExecutionFromAPIGateway"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.taxonomy.function_name
  principal     = "apigateway.amazonaws.com"

  # Restrict to specific API Gateway
  source_arn = "arn:aws:execute-api:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:${data.aws_api_gateway_rest_api.eventzr.id}/*/*"
}

# Data source for shared API Gateway
data "aws_api_gateway_rest_api" "eventzr" {
  name = "eventzr-${var.environment}"
}

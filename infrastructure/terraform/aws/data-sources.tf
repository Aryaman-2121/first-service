/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Data Sources - Taxonomy Service Infrastructure
 * Shared infrastructure references and dependencies
 */

# Current AWS account and region
data "aws_caller_identity" "current" {}
data "aws_region" "current" {}

# Shared VPC infrastructure
data "aws_vpc" "eventzr_vpc" {
  filter {
    name   = "tag:Name"
    values = ["eventzr-${var.environment}-vpc"]
  }
  
  filter {
    name   = "tag:Platform"
    values = ["eventzr"]
  }
}

# Private subnets for Lambda deployment
data "aws_subnets" "private_subnets" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.eventzr_vpc.id]
  }
  
  filter {
    name   = "tag:Type"
    values = ["private"]
  }
  
  filter {
    name   = "tag:Environment"
    values = [var.environment]
  }
}

# Database subnets for RDS deployment
data "aws_subnets" "database_subnets" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.eventzr_vpc.id]
  }
  
  filter {
    name   = "tag:Type"  
    values = ["database"]
  }
  
  filter {
    name   = "tag:Environment"
    values = [var.environment]
  }
}

# Shared KMS keys for encryption
data "aws_kms_key" "lambda" {
  key_id = "alias/eventzr-lambda-${var.environment}"
}

data "aws_kms_key" "rds" {
  key_id = "alias/eventzr-rds-${var.environment}"
}

data "aws_kms_key" "secrets" {
  key_id = "alias/eventzr-secrets-${var.environment}"
}

data "aws_kms_key" "sqs" {
  key_id = "alias/eventzr-sqs-${var.environment}"
}

data "aws_kms_key" "opensearch" {
  key_id = "alias/eventzr-opensearch-${var.environment}"
}

# Shared API Gateway
data "aws_api_gateway_rest_api" "eventzr" {
  name = "eventzr-${var.environment}"
}

# Shared API Gateway authorizer
data "aws_api_gateway_authorizer" "jwt" {
  rest_api_id = data.aws_api_gateway_rest_api.eventzr.id
  name        = "jwt-authorizer-${var.environment}"
}

# Shared EventBridge custom bus
data "aws_cloudwatch_event_bus" "eventzr" {
  name = "eventzr-${var.environment}"
}

# Shared SNS topic for alerts
data "aws_sns_topic" "alerts" {
  name = "eventzr-alerts-${var.environment}"
}

# IAM role for cross-service communication
data "aws_iam_role" "api_gateway_execution" {
  name = "api-gateway-execution-${var.environment}"
}

# Parameter Store values for shared configuration
data "aws_ssm_parameter" "jwt_public_key" {
  name = "/eventzr/${var.environment}/auth/jwt-public-key"
}

data "aws_ssm_parameter" "api_gateway_id" {
  name = "/eventzr/${var.environment}/api-gateway/rest-api-id"
}

# Route53 hosted zone for DNS
data "aws_route53_zone" "eventzr" {
  name = var.environment == "production" ? "eventzr.com" : "${var.environment}.eventzr.com"
}

# ACM certificate for HTTPS
data "aws_acm_certificate" "eventzr" {
  domain   = var.environment == "production" ? "api.eventzr.com" : "api.${var.environment}.eventzr.com"
  statuses = ["ISSUED"]
}

# Security group for shared resources
data "aws_security_group" "eventzr_default" {
  filter {
    name   = "tag:Name"
    values = ["eventzr-default-${var.environment}"]
  }
  
  filter {
    name   = "tag:Type"
    values = ["default-sg"]
  }
}

# ECR repository for container images (if needed for ECS/EKS alternative)
data "aws_ecr_repository" "taxonomy" {
  name = "eventzr/${local.service_name}"
}

# Availability zones for the region
data "aws_availability_zones" "available" {
  state = "available"
}

# Latest AMI for EC2 instances (if needed for ECS alternative)
data "aws_ami" "amazon_linux" {
  most_recent = true
  owners      = ["amazon"]
  
  filter {
    name   = "name"
    values = ["amzn2-ami-hvm-*-x86_64-gp2"]
  }
}

# Service discovery namespace (for service mesh)
data "aws_service_discovery_dns_namespace" "eventzr" {
  name = "eventzr.${var.environment}.local"
  type = "DNS_PRIVATE"
}

# Load balancer for service mesh (if using ALB instead of Lambda URLs)
data "aws_lb" "eventzr_internal" {
  name = "eventzr-internal-${var.environment}"
}

# Target group for load balancer integration
data "aws_lb_target_group" "taxonomy" {
  name = "taxonomy-${var.environment}"
}

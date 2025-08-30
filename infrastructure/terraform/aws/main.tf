/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * AWS Primary Infrastructure - Taxonomy Service
 * Service: taxonomy (3201)
 * Registry: eventzr-master-registry-clean-verified.md
 */

terraform {
  required_version = ">= 1.9.0"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  backend "s3" {
    bucket = "eventzr-terraform-state"
    key    = "services/taxonomy/terraform.tfstate"
    region = "us-east-1"
    
    dynamodb_table = "terraform-locks"
    encrypt        = true
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Environment    = var.environment
      Service       = "taxonomy"
      Port          = "3201"
      Category      = "data"
      Sequence      = "4"
      Platform      = "eventzr"
      Team          = "data-platform"
      Project       = "eventzr-microservices"
      Terraform     = "true"
      ManagedBy     = "terraform"
      CreatedDate   = "2025-08-28"
      CostCenter    = "data-services"
    }
  }
}

# Data sources
data "aws_caller_identity" "current" {}
data "aws_region" "current" {}

# VPC Configuration
data "aws_vpc" "eventzr_vpc" {
  filter {
    name   = "tag:Name"
    values = ["eventzr-${var.environment}-vpc"]
  }
}

data "aws_subnets" "private_subnets" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.eventzr_vpc.id]
  }
  
  filter {
    name   = "tag:Type"
    values = ["private"]
  }
}

data "aws_subnets" "database_subnets" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.eventzr_vpc.id]
  }
  
  filter {
    name   = "tag:Type"
    values = ["database"]
  }
}

# Security Groups
resource "aws_security_group" "taxonomy_lambda" {
  name_prefix = "taxonomy-lambda-${var.environment}-"
  vpc_id      = data.aws_vpc.eventzr_vpc.id

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [data.aws_vpc.eventzr_vpc.cidr_block]
    description = "HTTPS from VPC"
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
    description = "All outbound traffic"
  }

  tags = {
    Name = "taxonomy-lambda-${var.environment}"
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_security_group" "taxonomy_database" {
  name_prefix = "taxonomy-db-${var.environment}-"
  vpc_id      = data.aws_vpc.eventzr_vpc.id

  ingress {
    from_port       = 5432
    to_port         = 5432
    protocol        = "tcp"
    security_groups = [aws_security_group.taxonomy_lambda.id]
    description     = "PostgreSQL from Lambda"
  }

  tags = {
    Name = "taxonomy-database-${var.environment}"
  }

  lifecycle {
    create_before_destroy = true
  }
}

resource "aws_security_group" "taxonomy_redis" {
  name_prefix = "taxonomy-redis-${var.environment}-"
  vpc_id      = data.aws_vpc.eventzr_vpc.id

  ingress {
    from_port       = 6379
    to_port         = 6379
    protocol        = "tcp"
    security_groups = [aws_security_group.taxonomy_lambda.id]
    description     = "Redis from Lambda"
  }

  tags = {
    Name = "taxonomy-redis-${var.environment}"
  }

  lifecycle {
    create_before_destroy = true
  }
}

# Local values for computed configurations
locals {
  service_name = "taxonomy"
  service_port = 3201
  
  # Database configuration from registry
  db_cluster_size = 2
  
  # Lambda configuration
  lambda_timeout = 30
  lambda_memory  = 1024
  
  # Cache configuration from registry  
  redis_ttl = 300
  
  # Rate limiting from registry
  api_rpm = 600
  
  # Environment-specific settings
  db_instance_class = var.environment == "production" ? "db.r6g.large" : "db.t4g.medium"
  redis_node_type   = var.environment == "production" ? "cache.r6g.large" : "cache.t4g.micro"
  
  common_tags = {
    Service     = local.service_name
    Port        = tostring(local.service_port)
    Environment = var.environment
    Category    = "data"
    Sequence    = "4"
  }
}

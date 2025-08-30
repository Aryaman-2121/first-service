/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * OpenSearch Infrastructure - Taxonomy Service
 * Registry: Elasticsearch indices for taxonomy search
 */

# OpenSearch domain for taxonomy search
resource "aws_opensearch_domain" "taxonomy" {
  domain_name           = "taxonomy-${var.environment}"
  engine_version        = "OpenSearch_2.11"
  
  cluster_config {
    instance_type            = var.environment == "production" ? "t3.medium.search" : "t3.small.search"
    instance_count           = var.environment == "production" ? 3 : 2
    dedicated_master_enabled = var.environment == "production"
    master_instance_type     = var.environment == "production" ? "t3.small.search" : null
    master_instance_count    = var.environment == "production" ? 3 : null
    zone_awareness_enabled   = var.environment == "production"
    
    zone_awareness_config {
      availability_zone_count = var.environment == "production" ? 3 : 2
    }
  }

  # Storage configuration
  ebs_options {
    ebs_enabled = true
    volume_type = "gp3"
    volume_size = var.environment == "production" ? 100 : 20
  }

  # VPC configuration
  vpc_options {
    subnet_ids         = slice(data.aws_subnets.private_subnets.ids, 0, var.environment == "production" ? 3 : 2)
    security_group_ids = [aws_security_group.taxonomy_opensearch.id]
  }

  # Security
  encrypt_at_rest {
    enabled    = true
    kms_key_id = data.aws_kms_key.opensearch.arn
  }
  
  node_to_node_encryption {
    enabled = true
  }
  
  domain_endpoint_options {
    enforce_https       = true
    tls_security_policy = "Policy-Min-TLS-1-2-2019-07"
  }

  # Access policy
  access_policies = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          AWS = aws_iam_role.taxonomy_lambda.arn
        }
        Action   = "es:*"
        Resource = "arn:aws:es:${data.aws_region.current.name}:${data.aws_caller_identity.current.account_id}:domain/taxonomy-${var.environment}/*"
      }
    ]
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-opensearch-${var.environment}"
    Type = "search-domain"
  })

  lifecycle {
    prevent_destroy = true
  }
}

# Security group for OpenSearch
resource "aws_security_group" "taxonomy_opensearch" {
  name_prefix = "taxonomy-opensearch-${var.environment}-"
  vpc_id      = data.aws_vpc.eventzr_vpc.id

  ingress {
    from_port       = 443
    to_port         = 443
    protocol        = "tcp"
    security_groups = [aws_security_group.taxonomy_lambda.id]
    description     = "HTTPS from Lambda"
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-opensearch-${var.environment}"
  })

  lifecycle {
    create_before_destroy = true
  }
}

# Data source for OpenSearch KMS key
data "aws_kms_key" "opensearch" {
  key_id = "alias/eventzr-opensearch-${var.environment}"
}

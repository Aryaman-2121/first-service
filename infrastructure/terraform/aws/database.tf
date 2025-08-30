/**
 * Copyright (c) 2025 Eventful India Marketing Services, India  
 * AWS Database Infrastructure - Taxonomy Service
 * Registry Compliance: Port 3201, Cluster 2, PostgreSQL Aurora
 */

# Database subnet group
resource "aws_db_subnet_group" "taxonomy" {
  name       = "taxonomy-${var.environment}"
  subnet_ids = data.aws_subnets.database_subnets.ids

  tags = merge(local.common_tags, {
    Name = "taxonomy-db-subnet-group-${var.environment}"
    Type = "database"
  })
}

# Database parameter group for PostgreSQL optimization
resource "aws_db_parameter_group" "taxonomy" {
  family = "aurora-postgresql16"
  name   = "taxonomy-${var.environment}"

  # Performance optimization parameters
  parameter {
    name  = "shared_preload_libraries"
    value = "pg_stat_statements,auto_explain"
  }
  
  parameter {
    name  = "log_statement"
    value = "all"
  }
  
  parameter {
    name  = "log_duration"
    value = "1"
  }
  
  parameter {
    name  = "log_min_duration_statement"
    value = "1000"  # Log queries taking >1 second
  }

  # Connection optimization
  parameter {
    name  = "max_connections"
    value = "200"
  }

  # Row Level Security optimization
  parameter {
    name  = "row_security"
    value = "1"
  }

  tags = merge(local.common_tags, {
    Name = "taxonomy-parameter-group-${var.environment}"
  })
}

# Aurora cluster for PostgreSQL (Registry: cluster 2)
resource "aws_rds_cluster" "taxonomy" {
  cluster_identifier = "taxonomy-${var.environment}"
  engine             = "aurora-postgresql"
  engine_version     = "16.4"
  engine_mode        = "provisioned"
  
  database_name   = "taxonomy"
  master_username = "taxonomy_admin"
  manage_master_user_password = true
  master_user_secret_kms_key_id = data.aws_kms_key.rds.arn
  
  db_subnet_group_name   = aws_db_subnet_group.taxonomy.name
  vpc_security_group_ids = [aws_security_group.taxonomy_database.id]
  db_cluster_parameter_group_name = aws_db_parameter_group.taxonomy.name
  
  # Multi-tenant security
  storage_encrypted               = true
  kms_key_id                     = data.aws_kms_key.rds.arn
  iam_database_authentication_enabled = true
  
  # Performance settings
  performance_insights_enabled          = true
  performance_insights_kms_key_id      = data.aws_kms_key.rds.arn
  performance_insights_retention_period = 7
  
  # Backup configuration
  backup_retention_period = var.environment == "production" ? 30 : 7
  preferred_backup_window = "03:00-04:00"
  preferred_maintenance_window = "sun:04:00-sun:05:00"
  
  # Registry cluster 2 requirement
  serverlessv2_scaling_configuration {
    max_capacity = var.environment == "production" ? 16 : 4
    min_capacity = 0.5
  }
  
  # Security
  deletion_protection = var.environment == "production"
  skip_final_snapshot = var.environment != "production"
  final_snapshot_identifier = var.environment == "production" ? "taxonomy-final-${var.environment}-${formatdate("YYYY-MM-DD-hhmm", timestamp())}" : null
  
  # Monitoring
  enabled_cloudwatch_logs_exports = ["postgresql"]
  
  # Change management
  apply_immediately = var.environment != "production"

  tags = merge(local.common_tags, {
    Name = "taxonomy-cluster-${var.environment}"
    Type = "aurora-postgresql"
    Size = "cluster-2"
  })

  lifecycle {
    prevent_destroy = true
    ignore_changes = [
      master_password,
      final_snapshot_identifier
    ]
  }
}

# Registry requirement: cluster 2 instances
resource "aws_rds_cluster_instance" "taxonomy" {
  count              = 2
  identifier         = "taxonomy-${var.environment}-${count.index + 1}"
  cluster_identifier = aws_rds_cluster.taxonomy.id
  instance_class     = local.db_instance_class
  engine             = aws_rds_cluster.taxonomy.engine
  engine_version     = aws_rds_cluster.taxonomy.engine_version
  
  # Performance monitoring
  performance_insights_enabled = true
  performance_insights_kms_key_id = data.aws_kms_key.rds.arn
  
  # Instance-specific monitoring
  monitoring_interval = 60
  monitoring_role_arn = aws_iam_role.rds_enhanced_monitoring.arn

  tags = merge(local.common_tags, {
    Name = "taxonomy-instance-${var.environment}-${count.index + 1}"
    Type = "aurora-postgresql-instance"
  })
}

# Database secret access for Lambda
resource "aws_secretsmanager_secret" "taxonomy_db" {
  name        = "taxonomy/database/${var.environment}"
  description = "Database credentials for taxonomy service"
  kms_key_id  = data.aws_kms_key.secrets.arn

  tags = merge(local.common_tags, {
    Name = "taxonomy-db-secret-${var.environment}"
    Type = "database-credentials"
  })
}

resource "aws_secretsmanager_secret_version" "taxonomy_db" {
  secret_id = aws_secretsmanager_secret.taxonomy_db.id
  secret_string = jsonencode({
    host     = aws_rds_cluster.taxonomy.endpoint
    port     = 5432
    dbname   = aws_rds_cluster.taxonomy.database_name
    username = aws_rds_cluster.taxonomy.master_username
    password = aws_rds_cluster.taxonomy.master_password
  })

  lifecycle {
    ignore_changes = [secret_string]
  }
}

# Enhanced monitoring role for RDS
resource "aws_iam_role" "rds_enhanced_monitoring" {
  name = "taxonomy-rds-monitoring-${var.environment}"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Action = "sts:AssumeRole"
        Effect = "Allow"
        Principal = {
          Service = "monitoring.rds.amazonaws.com"
        }
      }
    ]
  })

  tags = merge(local.common_tags, {
    Name = "taxonomy-rds-monitoring-role-${var.environment}"
  })
}

resource "aws_iam_role_policy_attachment" "rds_enhanced_monitoring" {
  role       = aws_iam_role.rds_enhanced_monitoring.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonRDSEnhancedMonitoringRole"
}

# Data sources for KMS keys
data "aws_kms_key" "rds" {
  key_id = "alias/eventzr-rds-${var.environment}"
}

data "aws_kms_key" "secrets" {
  key_id = "alias/eventzr-secrets-${var.environment}"
}

data "aws_kms_key" "lambda" {
  key_id = "alias/eventzr-lambda-${var.environment}"
}

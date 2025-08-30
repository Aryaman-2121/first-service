#!/bin/bash

# Copyright (c) 2025 Eventful India Marketing Services, India
# Backup & Restore Script - Taxonomy Service
# Database and cache backup/restore operations

set -euo pipefail

readonly SERVICE_NAME="taxonomy"
readonly SERVICE_PORT="3201"

# Colors
readonly GREEN='\033[0;32m'
readonly YELLOW='\033[1;33m'  
readonly RED='\033[0;31m'
readonly NC='\033[0m'

log_info() { echo -e "${YELLOW}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Backup database
backup_database() {
    local environment=$1
    local backup_type=${2:-"full"}
    
    log_info "📦 Starting database backup ($backup_type) for $environment..."
    
    # Get database connection details
    local cluster_id="taxonomy-$environment"
    local backup_name="taxonomy-$environment-$(date +%Y%m%d-%H%M%S)"
    
    case $backup_type in
        "full")
            # Create RDS cluster snapshot
            aws rds create-db-cluster-snapshot \
                --db-cluster-identifier "$cluster_id" \
                --db-cluster-snapshot-identifier "$backup_name"
            
            log_info "Waiting for snapshot creation..."
            aws rds wait db-cluster-snapshot-completed \
                --db-cluster-snapshot-identifier "$backup_name"
            ;;
        "logical")
            # Logical backup using pg_dump
            local db_endpoint=$(aws rds describe-db-clusters \
                --db-cluster-identifier "$cluster_id" \
                --query 'DBClusters[0].Endpoint' \
                --output text)
            
            local db_password=$(aws secretsmanager get-secret-value \
                --secret-id "taxonomy/database/$environment" \
                --query SecretString --output text | jq -r '.password')
            
            PGPASSWORD="$db_password" pg_dump \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                --schema-only \
                --no-owner \
                --no-privileges \
                > "backups/taxonomy-schema-$backup_name.sql"
            
            PGPASSWORD="$db_password" pg_dump \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                --data-only \
                --no-owner \
                --no-privileges \
                > "backups/taxonomy-data-$backup_name.sql"
            ;;
    esac
    
    log_success "Database backup completed: $backup_name"
    echo "$backup_name"
}

# Restore database
restore_database() {
    local environment=$1
    local backup_name=$2
    local restore_type=${3:-"full"}
    
    log_info "🔄 Starting database restore for $environment..."
    
    case $restore_type in
        "full")
            # Point-in-time restore from snapshot
            aws rds restore-db-cluster-from-snapshot \
                --db-cluster-identifier "taxonomy-$environment-restored" \
                --snapshot-identifier "$backup_name"
            
            log_info "Waiting for restore completion..."
            aws rds wait db-cluster-available \
                --db-cluster-identifier "taxonomy-$environment-restored"
            ;;
        "logical")
            # Logical restore using psql
            local db_endpoint=$(aws rds describe-db-clusters \
                --db-cluster-identifier "taxonomy-$environment" \
                --query 'DBClusters[0].Endpoint' \
                --output text)
            
            local db_password=$(aws secretsmanager get-secret-value \
                --secret-id "taxonomy/database/$environment" \
                --query SecretString --output text | jq -r '.password')
            
            # Restore schema first
            PGPASSWORD="$db_password" psql \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                -f "backups/taxonomy-schema-$backup_name.sql"
            
            # Restore data
            PGPASSWORD="$db_password" psql \
                -h "$db_endpoint" \
                -U taxonomy_admin \
                -d taxonomy \
                -f "backups/taxonomy-data-$backup_name.sql"
            ;;
    esac
    
    log_success "Database restore completed"
}

# Backup Redis cache
backup_redis() {
    local environment=$1
    
    log_info "📦 Starting Redis backup for $environment..."
    
    local replication_group="taxonomy-$environment"
    local backup_name="taxonomy-redis-$environment-$(date +%Y%m%d-%H%M%S)"
    
    # Create Redis backup
    aws elasticache create-snapshot \
        --replication-group-id "$replication_group" \
        --snapshot-name "$backup_name"
    
    log_info "Waiting for Redis backup completion..."
    # Note: ElastiCache doesn't have a wait command, so we poll
    while true; do
        local status=$(aws elasticache describe-snapshots \
            --snapshot-name "$backup_name" \
            --query 'Snapshots[0].SnapshotStatus' \
            --output text)
        
        if [[ "$status" == "available" ]]; then
            break
        elif [[ "$status" == "failed" ]]; then
            log_error "Redis backup failed"
            exit 1
        fi
        
        sleep 30
    done
    
    log_success "Redis backup completed: $backup_name"
    echo "$backup_name"
}

# Main function
main() {
    local command=${1:-""}
    local environment=${2:-"development"}
    
    log_info "🗄️ Taxonomy Service Backup & Restore"
    log_info "Service: $SERVICE_NAME (port $SERVICE_PORT)"
    log_info "Command: $command"
    log_info "Environment: $environment"
    echo
    
    # Create backup directory
    mkdir -p backups
    
    case $command in
        "backup-db-full")
            backup_database "$environment" "full"
            ;;
        "backup-db-logical") 
            backup_database "$environment" "logical"
            ;;
        "backup-redis")
            backup_redis "$environment"
            ;;
        "backup-all")
            log_info "🔄 Creating complete backup..."
            db_backup=$(backup_database "$environment" "full")
            redis_backup=$(backup_redis "$environment")
            
            # Create backup manifest
            cat > "backups/taxonomy-$environment-$(date +%Y%m%d-%H%M%S)-manifest.json" <<EOF
{
  "service": "$SERVICE_NAME",
  "port": $SERVICE_PORT,
  "environment": "$environment",
  "timestamp": "$(date -u +%Y-%m-%dT%H:%M:%SZ)",
  "backups": {
    "database": "$db_backup",
    "redis": "$redis_backup"
  },
  "restoration_order": ["database", "redis"]
}
EOF
            log_success "Complete backup created with manifest"
            ;;
        "restore-db")
            local backup_name=$3
            restore_database "$environment" "$backup_name" "full"
            ;;
        "list-backups")
            log_info "📋 Available backups for $environment:"
            echo
            echo "RDS Snapshots:"
            aws rds describe-db-cluster-snapshots \
                --db-cluster-identifier "taxonomy-$environment" \
                --query 'DBClusterSnapshots[*].[DBClusterSnapshotIdentifier,SnapshotCreateTime,Status]' \
                --output table
            
            echo "Redis Snapshots:"
            aws elasticache describe-snapshots \
                --query 'Snapshots[?contains(SnapshotName, `taxonomy-redis-'$environment'`)].[SnapshotName,SnapshotTime,SnapshotStatus]' \
                --output table
            ;;
        *)
            log_error "Unknown command: $command"
            echo "Usage: $0 {backup-db-full|backup-db-logical|backup-redis|backup-all|restore-db|list-backups} {environment} [backup_name]"
            exit 1
            ;;
    esac
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi

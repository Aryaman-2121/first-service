#!/bin/bash

# Copyright (c) 2025 Eventful India Marketing Services, India
# Health Check Script - Taxonomy Service
# Comprehensive service health validation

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

# Check API health
check_api_health() {
    local environment=$1
    local api_url
    
    if [[ "$environment" == "production" ]]; then
        api_url="https://api.eventzr.com/v1/taxonomy"
    else
        api_url="https://api.$environment.eventzr.com/v1/taxonomy"
    fi
    
    log_info "🌐 Checking API health: $api_url/health"
    
    local response
    local status_code
    
    response=$(curl -s -w "%{http_code}" "$api_url/health") || {
        log_error "Failed to reach API endpoint"
        return 1
    }
    
    status_code="${response: -3}"
    response="${response%???}"
    
    if [[ "$status_code" == "200" ]]; then
        log_success "API health check passed"
        
        # Parse health response
        local service_status
        service_status=$(echo "$response" | jq -r '.data.status // "unknown"')
        
        if [[ "$service_status" == "healthy" ]]; then
            log_success "Service status: $service_status"
        else
            log_error "Service status: $service_status"
            return 1
        fi
    else
        log_error "API health check failed (HTTP $status_code)"
        return 1
    fi
}

# Check database connectivity
check_database_health() {
    local environment=$1
    
    log_info "🗄️ Checking database health..."
    
    # Get database endpoint
    local cluster_id="taxonomy-$environment"
    local db_endpoint
    
    db_endpoint=$(aws rds describe-db-clusters \
        --db-cluster-identifier "$cluster_id" \
        --query 'DBClusters[0].Endpoint' \
        --output text) || {
        log_error "Failed to get database endpoint"
        return 1
    }
    
    # Check cluster status
    local cluster_status
    cluster_status=$(aws rds describe-db-clusters \
        --db-cluster-identifier "$cluster_id" \
        --query 'DBClusters[0].Status' \
        --output text)
    
    if [[ "$cluster_status" == "available" ]]; then
        log_success "Database cluster status: $cluster_status"
    else
        log_error "Database cluster status: $cluster_status"
        return 1
    fi
    
    # Check instance health
    local instances
    instances=$(aws rds describe-db-clusters \
        --db-cluster-identifier "$cluster_id" \
        --query 'DBClusters[0].DBClusterMembers[*].{Instance:DBInstanceIdentifier,Status:DBClusterMemberStatus}' \
        --output json)
    
    echo "$instances" | jq -r '.[] | "\(.Instance): \(.Status)"' | while read -r instance_info; do
        if [[ "$instance_info" =~ "available" ]]; then
            log_success "Database instance: $instance_info"
        else
            log_error "Database instance: $instance_info"
        fi
    done
}

# Check Redis health
check_redis_health() {
    local environment=$1
    
    log_info "🔴 Checking Redis health..."
    
    local replication_group="taxonomy-$environment"
    
    # Check replication group status
    local redis_status
    redis_status=$(aws elasticache describe-replication-groups \
        --replication-group-id "$replication_group" \
        --query 'ReplicationGroups[0].Status' \
        --output text) || {
        log_error "Failed to get Redis status"
        return 1
    }
    
    if [[ "$redis_status" == "available" ]]; then
        log_success "Redis cluster status: $redis_status"
    else
        log_error "Redis cluster status: $redis_status"
        return 1
    fi
    
    # Check node health
    local nodes
    nodes=$(aws elasticache describe-replication-groups \
        --replication-group-id "$replication_group" \
        --query 'ReplicationGroups[0].NodeGroups[*].NodeGroupMembers[*].{NodeId:CacheClusterId,Status:CurrentRole}' \
        --output json)
    
    echo "$nodes" | jq -r '.[][] | "\(.NodeId): \(.Status)"' | while read -r node_info; do
        log_success "Redis node: $node_info"
    done
}

# Check Lambda function health
check_lambda_health() {
    local environment=$1
    
    log_info "⚡ Checking Lambda function health..."
    
    local function_name="taxonomy-$environment"
    
    # Check function configuration
    local function_status
    function_status=$(aws lambda get-function \
        --function-name "$function_name" \
        --query 'Configuration.State' \
        --output text) || {
        log_error "Failed to get Lambda function status"
        return 1
    }
    
    if [[ "$function_status" == "Active" ]]; then
        log_success "Lambda function status: $function_status"
    else
        log_error "Lambda function status: $function_status"
        return 1
    fi
    
    # Test function invocation
    log_info "Testing Lambda function invocation..."
    
    local invoke_response
    invoke_response=$(aws lambda invoke \
        --function-name "$function_name" \
        --payload '{"path": "/health", "httpMethod": "GET"}' \
        --log-type Tail \
        response.json 2>&1) || {
        log_error "Lambda invocation failed"
        return 1
    }
    
    local status_code
    status_code=$(jq -r '.statusCode // 0' response.json)
    
    if [[ "$status_code" == "200" ]]; then
        log_success "Lambda invocation successful (HTTP $status_code)"
    else
        log_error "Lambda invocation failed (HTTP $status_code)"
        cat response.json
        return 1
    fi
    
    rm -f response.json
}

# Check all dependencies
check_dependencies() {
    local environment=$1
    
    log_info "🔗 Checking service dependencies..."
    
    # Check auth service (Golden Rule #1)
    local auth_url="https://api.eventzr.com/v1/auth/health"
    if curl -f "$auth_url" > /dev/null 2>&1; then
        log_success "Auth service (3100): Available"
    else
        log_error "Auth service (3100): Unavailable"
    fi
    
    # Check audit service (Golden Rule #2)
    local audit_url="https://api.eventzr.com/v1/audit/health"
    if curl -f "$audit_url" > /dev/null 2>&1; then
        log_success "Audit service (3101): Available"
    else
        log_error "Audit service (3101): Unavailable"
    fi
    
    # Check masterdata service (Registry dependency)
    local masterdata_url="https://api.eventzr.com/v1/masterdata/health"
    if curl -f "$masterdata_url" > /dev/null 2>&1; then
        log_success "Masterdata service (3200): Available"
    else
        log_error "Masterdata service (3200): Unavailable"
    fi
}

# Performance test
run_performance_test() {
    local environment=$1
    
    log_info "🚀 Running performance test..."
    
    local api_url
    if [[ "$environment" == "production" ]]; then
        api_url="https://api.eventzr.com/v1/taxonomy"
    else
        api_url="https://api.$environment.eventzr.com/v1/taxonomy"
    fi
    
    # Simple latency test
    log_info "Testing API latency..."
    
    for i in {1..5}; do
        local start_time=$(date +%s%N)
        
        if curl -f "$api_url/health" > /dev/null 2>&1; then
            local end_time=$(date +%s%N)
            local duration=$(( (end_time - start_time) / 1000000 ))  # Convert to milliseconds
            
            if [[ $duration -lt 400 ]]; then  # Registry SLO: 400ms read
                log_success "Request $i: ${duration}ms ✅ (SLO: <400ms)"
            else
                log_error "Request $i: ${duration}ms ❌ (SLO: <400ms)"
            fi
        else
            log_error "Request $i: Failed"
        fi
        
        sleep 1
    done
}

# Generate health report
generate_health_report() {
    local environment=$1
    local output_file=${2:-"health-report.json"}
    
    log_info "📊 Generating comprehensive health report..."
    
    local timestamp
    timestamp=$(date -u +%Y-%m-%dT%H:%M:%SZ)
    
    # Collect health data
    local api_status=false
    local db_status=false
    local redis_status=false
    local lambda_status=false
    
    check_api_health "$environment" && api_status=true
    check_database_health "$environment" && db_status=true
    check_redis_health "$environment" && redis_status=true
    check_lambda_health "$environment" && lambda_status=true
    
    # Generate JSON report
    cat > "$output_file" <<EOF
{
  "service": "$SERVICE_NAME",
  "port": $SERVICE_PORT,
  "environment": "$environment",
  "timestamp": "$timestamp",
  "overall_status": $([ "$api_status" == true ] && [ "$db_status" == true ] && [ "$redis_status" == true ] && [ "$lambda_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
  "components": {
    "api": {
      "status": $([ "$api_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "endpoint": "$([ "$environment" == "production" ] && echo "https://api.eventzr.com/v1/taxonomy" || echo "https://api.$environment.eventzr.com/v1/taxonomy")"
    },
    "database": {
      "status": $([ "$db_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "cluster": "taxonomy-$environment"
    },
    "cache": {
      "status": $([ "$redis_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "replication_group": "taxonomy-$environment"
    },
    "lambda": {
      "status": $([ "$lambda_status" == true ] && echo "\"healthy\"" || echo "\"unhealthy\""),
      "function": "taxonomy-$environment"
    }
  },
  "slo_compliance": {
    "uptime_target": 99.9,
    "read_latency_target_ms": 400,
    "write_latency_target_ms": 700
  }
}
EOF
    
    log_success "Health report generated: $output_file"
    
    # Display summary
    if [[ "$api_status" == true && "$db_status" == true && "$redis_status" == true && "$lambda_status" == true ]]; then
        log_success "🎉 All components healthy!"
    else
        log_error "🚨 Some components unhealthy - check report for details"
        exit 1
    fi
}

# Main execution
main() {
    local command=${1:-"full"}
    local environment=${2:-"development"}
    
    log_info "🏥 Taxonomy Service Health Check"
    log_info "Service: $SERVICE_NAME (port $SERVICE_PORT)"
    log_info "Command: $command"
    log_info "Environment: $environment"
    echo
    
    case $command in
        "api")
            check_api_health "$environment"
            ;;
        "database")
            check_database_health "$environment"
            ;;
        "redis")
            check_redis_health "$environment"
            ;;
        "lambda")
            check_lambda_health "$environment"
            ;;
        "dependencies")
            check_dependencies "$environment"
            ;;
        "performance")
            run_performance_test "$environment"
            ;;
        "full")
            check_api_health "$environment"
            check_database_health "$environment" 
            check_redis_health "$environment"
            check_lambda_health "$environment"
            check_dependencies "$environment"
            run_performance_test "$environment"
            ;;
        "report")
            generate_health_report "$environment" "${3:-health-report.json}"
            ;;
        *)
            log_error "Unknown command: $command"
            echo "Usage: $0 {api|database|redis|lambda|dependencies|performance|full|report} {environment} [output_file]"
            exit 1
            ;;
    esac
    
    log_success "🎉 Health check completed successfully!"
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi

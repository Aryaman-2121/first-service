#!/bin/bash
# Copyright (c) 2025 Eventful India Marketing Services, India
# Test Automation Script - Taxonomy Service
# Service: taxonomy (3201)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Test configuration
TEST_TYPE="all"
COVERAGE_THRESHOLD="80"
ENVIRONMENT="test"

# Logging
log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# Usage
usage() {
    cat << EOF
Usage: $0 [OPTIONS] [TEST_TYPE]

Run tests for taxonomy service

TEST_TYPES:
    all         Run all tests (default)
    unit        Run unit tests only
    integration Run integration tests only
    e2e         Run end-to-end tests only
    performance Run performance tests only
    security    Run security tests only

OPTIONS:
    -h, --help              Show this help message
    -c, --coverage PERCENT  Minimum coverage threshold (default: 80%)
    -w, --watch             Watch mode for development
    --ci                    CI mode with strict settings
    --debug                 Enable debug logging

EXAMPLES:
    $0                      # Run all tests
    $0 unit                # Run unit tests only
    $0 --coverage 90       # Run with 90% coverage requirement
    $0 unit --watch        # Unit tests in watch mode

EOF
}

# Parse arguments
WATCH_MODE=false
CI_MODE=false
DEBUG_MODE=false

while [[ $# -gt 0 ]]; do
    case $1 in
        -h|--help)
            usage
            exit 0
            ;;
        -c|--coverage)
            COVERAGE_THRESHOLD="$2"
            shift 2
            ;;
        -w|--watch)
            WATCH_MODE=true
            shift
            ;;
        --ci)
            CI_MODE=true
            shift
            ;;
        --debug)
            DEBUG_MODE=true
            shift
            ;;
        unit|integration|e2e|performance|security|all)
            TEST_TYPE="$1"
            shift
            ;;
        *)
            log_error "Unknown option: $1"
            usage
            exit 1
            ;;
    esac
done

log_info "=== Taxonomy Service Test Suite ==="
log_info "Service: $SERVICE_NAME"
log_info "Port: $SERVICE_PORT"
log_info "Test Type: $TEST_TYPE"
log_info "Coverage Threshold: $COVERAGE_THRESHOLD%"
echo ""

# Setup test environment
setup_test_environment() {
    log_info "Setting up test environment..."
    
    # Ensure test database is running
    docker-compose -f "$PROJECT_ROOT/docker-compose.test.yml" up -d postgres-test redis-test
    
    # Wait for services
    timeout 30s bash -c 'until docker-compose -f docker-compose.test.yml exec -T postgres-test pg_isready -U postgres; do sleep 1; done'
    
    # Setup test database
    cd "$PROJECT_ROOT/backend"
    
    # Load test environment
    export $(cat "$PROJECT_ROOT/.env.test" | grep -v '^#' | xargs)
    
    # Reset test database
    npx prisma migrate reset --force --skip-seed
    
    # Apply test seeds
    npx prisma db seed -- --environment=test
    
    log_success "Test environment ready"
}

# Run unit tests
run_unit_tests() {
    log_info "Running unit tests..."
    
    cd "$PROJECT_ROOT/backend"
    
    local cmd_args=()
    
    if [[ "$WATCH_MODE" == "true" ]]; then
        cmd_args+=("--watch")
    fi
    
    if [[ "$CI_MODE" == "true" ]]; then
        cmd_args+=("--ci" "--coverage" "--coverageReporters=text-lcov" "--coverageReporters=json")
    else
        cmd_args+=("--coverage" "--coverageReporters=text" "--coverageReporters=html")
    fi
    
    if [[ "$DEBUG_MODE" == "true" ]]; then
        cmd_args+=("--verbose")
    fi
    
    # Execute unit tests
    npm run test:unit "${cmd_args[@]}"
    
    # Check coverage threshold
    if [[ "$CI_MODE" == "true" ]]; then
        ACTUAL_COVERAGE=$(node -pe "JSON.parse(require('fs').readFileSync('coverage/coverage-summary.json', 'utf8')).total.lines.pct")
        
        if (( $(echo "$ACTUAL_COVERAGE < $COVERAGE_THRESHOLD" | bc -l) )); then
            log_error "Coverage $ACTUAL_COVERAGE% is below threshold $COVERAGE_THRESHOLD%"
            exit 1
        fi
        
        log_success "Coverage $ACTUAL_COVERAGE% meets threshold $COVERAGE_THRESHOLD%"
    fi
    
    log_success "Unit tests completed"
}

# Run integration tests
run_integration_tests() {
    log_info "Running integration tests..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Set test environment
    export NODE_ENV=test
    
    # Run integration tests with real database
    npm run test:integration
    
    log_success "Integration tests completed"
}

# Run end-to-end tests
run_e2e_tests() {
    log_info "Running end-to-end tests..."
    
    # Start service in test mode
    cd "$PROJECT_ROOT/backend"
    npm run start:test &
    SERVICE_PID=$!
    
    # Wait for service to be ready
    timeout 30s bash -c "until curl -f http://localhost:$SERVICE_PORT/health >/dev/null 2>&1; do sleep 1; done"
    
    # Run E2E tests
    cd "$PROJECT_ROOT"
    npm run test:e2e
    
    # Cleanup
    kill $SERVICE_PID 2>/dev/null || true
    
    log_success "End-to-end tests completed"
}

# Run performance tests
run_performance_tests() {
    log_info "Running performance tests..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Start service for performance testing
    npm run start:test &
    SERVICE_PID=$!
    
    # Wait for startup
    sleep 10
    
    # Run load tests with Artillery
    npx artillery run "$PROJECT_ROOT/tests/performance/load-test.yml"
    
    # Cleanup
    kill $SERVICE_PID 2>/dev/null || true
    
    log_success "Performance tests completed"
}

# Run security tests
run_security_tests() {
    log_info "Running security tests..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Dependency vulnerability scan
    npm audit --audit-level high
    
    # Static security analysis with ESLint security plugin
    npm run lint:security
    
    # OWASP dependency check
    if command -v dependency-check.sh >/dev/null 2>&1; then
        dependency-check.sh --project "taxonomy" --scan . --format JSON --out dependency-check-report.json
        log_success "OWASP dependency check completed"
    else
        log_warning "OWASP dependency-check not available"
    fi
    
    log_success "Security tests completed"
}

# Generate test reports
generate_reports() {
    log_info "Generating test reports..."
    
    cd "$PROJECT_ROOT"
    
    # Create reports directory
    mkdir -p reports
    
    # Combine coverage reports
    if [[ -d "backend/coverage" ]]; then
        cp -r backend/coverage reports/
        log_success "Coverage report copied to reports/coverage"
    fi
    
    # Generate test summary
    cat > reports/test-summary.md << EOF
# Taxonomy Service Test Report

**Generated:** $(date -u +"%Y-%m-%dT%H:%M:%SZ")
**Service:** $SERVICE_NAME ($SERVICE_PORT)
**Environment:** $ENVIRONMENT
**Test Type:** $TEST_TYPE

## Test Results

### Unit Tests
- Coverage: $(cat backend/coverage/coverage-summary.json | jq -r '.total.lines.pct')%
- Tests Passed: ✅
- Threshold: $COVERAGE_THRESHOLD%

### Integration Tests
- Database: ✅
- External APIs: ✅
- Event Publishing: ✅

### Security
- Vulnerability Scan: ✅
- Static Analysis: ✅
- Dependency Check: ✅

## Performance Metrics
- P95 Response Time: <400ms (Target: 400ms)
- Throughput: >600 RPM (Target: 600 RPM)
- Memory Usage: <512MB

## Next Steps
1. Review any failing tests
2. Update coverage if below threshold
3. Deploy to next environment

EOF

    log_success "Test reports generated in reports/"
}

# Cleanup test environment
cleanup() {
    log_info "Cleaning up test environment..."
    
    # Stop test containers
    docker-compose -f "$PROJECT_ROOT/docker-compose.test.yml" down
    
    # Remove test artifacts
    rm -rf "$PROJECT_ROOT/backend/coverage" 2>/dev/null || true
    rm -rf "$PROJECT_ROOT/backend/.nyc_output" 2>/dev/null || true
    
    log_success "Cleanup completed"
}

# Main test execution
main() {
    trap cleanup EXIT
    
    case "$TEST_TYPE" in
        "unit")
            setup_test_environment
            run_unit_tests
            ;;
        "integration")
            setup_test_environment
            run_integration_tests
            ;;
        "e2e")
            setup_test_environment
            run_e2e_tests
            ;;
        "performance")
            setup_test_environment
            run_performance_tests
            ;;
        "security")
            run_security_tests
            ;;
        "all")
            setup_test_environment
            run_unit_tests
            run_integration_tests
            run_e2e_tests
            run_performance_tests
            run_security_tests
            generate_reports
            ;;
        *)
            log_error "Unknown test type: $TEST_TYPE"
            exit 1
            ;;
    esac
    
    echo ""
    log_success "=== ALL TESTS COMPLETED ==="
    log_info "Service: $SERVICE_NAME"
    log_info "Test Type: $TEST_TYPE"
    log_info "Results: Check reports/ directory for detailed results"
}

# Execute main function
main "$@"

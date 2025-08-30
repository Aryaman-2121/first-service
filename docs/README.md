# Taxonomy Service Documentation

Complete documentation for the taxonomy service in the Eventzr platform.

## 📚 Documentation Structure

### [API Documentation](api/)
- **[OpenAPI Specification](api/api-documentation.html)** - Interactive API explorer
- **[Postman Collection](api/taxonomy-postman-collection.json)** - Ready-to-import API collection
- **[GraphQL Schema](api/graphql-schema.md)** - Advanced query documentation

### [Architecture Documentation](architecture/)
- **[Service Architecture](architecture/service-architecture.md)** - Complete system design
- **[Database Schema](architecture/database-schema.md)** - Data model and relationships
- **[Integration Patterns](architecture/integration-patterns.md)** - Service communication

### [Development Documentation](development/)
- **[Getting Started](development/getting-started.md)** - Setup and development workflow
- **[Code Standards](development/code-standards.md)** - Coding conventions and patterns
- **[Testing Strategy](development/testing-strategy.md)** - Comprehensive testing approach

### [Deployment Documentation](deployment/)
- **[Deployment Guide](deployment/deployment-guide.md)** - Environment deployment procedures
- **[Infrastructure Guide](deployment/infrastructure.md)** - Cloud resource management
- **[Monitoring Setup](deployment/monitoring.md)** - Observability configuration

### [Troubleshooting Documentation](troubleshooting/)
- **[Common Issues](troubleshooting/common-issues.md)** - Frequently encountered problems
- **[Performance Optimization](troubleshooting/performance-optimization.md)** - Performance tuning
- **[Emergency Procedures](troubleshooting/emergency-procedures.md)** - Incident response

## 🎯 Quick Access

### For Developers
1. **First Time:** [Getting Started Guide](development/getting-started.md)
2. **API Reference:** [Interactive API Docs](api/api-documentation.html)
3. **Testing:** Run `make test` or see [Testing Strategy](development/testing-strategy.md)
4. **Standards:** Review [Code Standards](development/code-standards.md)

### For DevOps
1. **Deployment:** [Deployment Guide](deployment/deployment-guide.md)
2. **Infrastructure:** [Infrastructure Setup](deployment/infrastructure.md)
3. **Monitoring:** [Monitoring Configuration](deployment/monitoring.md)
4. **Troubleshooting:** [Common Issues](troubleshooting/common-issues.md)

### For Product Teams
1. **Service Overview:** [Architecture Overview](architecture/service-architecture.md)
2. **API Capabilities:** [API Documentation](api/api-documentation.html)
3. **Integration:** [Integration Patterns](architecture/integration-patterns.md)

## 🚀 Service Information

**Registry Details:**
- **Service:** taxonomy
- **Port:** 3201
- **Category:** data
- **Sequence:** 4
- **Public URL:** https://api.eventzr.com/v1/taxonomy

**Key Capabilities:**
- Hierarchical taxonomy management
- AI-powered entity classification
- Multi-tenant data isolation
- Real-time search integration
- Bulk operations support
- Multi-namespace organization

**Integration Points:**
- Authentication via auth:3100
- Audit logging via audit:3101  
- Reference data via masterdata:3200
- AI processing via ailabs:3400
- Search indexing via search:3202

## 📊 Service Health

Check current service status:

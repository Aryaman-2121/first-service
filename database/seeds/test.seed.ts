/**
 * Test Environment Seed Data for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

import { PrismaClient } from '@prisma/client';
import { Logger } from '@nestjs/common';

const prisma = new PrismaClient();
const logger = new Logger('TaxonomyTestSeed');

export async function seedTestData() {
  try {
    logger.log('🧪 Starting test data seeding...');

    // Test tenant IDs
    const TEST_TENANT_1 = '123e4567-e89b-12d3-a456-426614174000';
    const TEST_TENANT_2 = '123e4567-e89b-12d3-a456-426614174001';

    // Seed namespaces (same as production)
    await prisma.namespace.createMany({
      data: [
        {
          name: 'core',
          description: 'Core system taxonomies',
          type: 'core',
          editable: false,
          metadata: { system: true, protected: true }
        },
        {
          name: 'app',
          description: 'Application taxonomies',
          type: 'app',
          editable: true,
          metadata: { system: false }
        },
        {
          name: 'test',
          description: 'Test-specific taxonomies',
          type: 'tenant',
          editable: true,
          metadata: { system: false, test: true }
        }
      ],
      skipDuplicates: true
    });

    // Create test taxonomies for each tenant
    for (const tenantId of [TEST_TENANT_1, TEST_TENANT_2]) {
      // Event taxonomy for tenant
      const eventTaxonomy = await prisma.taxonomy.upsert({
        where: {
          tenantId_namespace_entityType: {
            tenantId,
            namespace: 'test',
            entityType: 'event'
          }
        },
        update: {},
        create: {
          tenantId,
          namespace: 'test',
          entityType: 'event',
          name: `Test Event Taxonomy ${tenantId.slice(-4)}`,
          description: 'Test event classification',
          status: 'active',
          metadata: { test: true, tenantId }
        }
      });

      // Create test categories with various scenarios
      const testCategories = await prisma.category.createMany({
        data: [
          {
            tenantId,
            taxonomyId: eventTaxonomy.id,
            name: 'Test Root Category',
            slug: 'test-root',
            description: 'Root level test category',
            level: 0,
            path: 'test-root',
            sortOrder: 100,
            isLeaf: false,
            metadata: { test: true, level: 'root' }
          },
          {
            tenantId,
            taxonomyId: eventTaxonomy.id,
            name: 'Test Leaf Category',
            slug: 'test-leaf',
            description: 'Leaf level test category', 
            level: 0,
            path: 'test-leaf',
            sortOrder: 200,
            isLeaf: true,
            metadata: { test: true, level: 'leaf' },
            aiGenerated: true,
            confidenceScore: 0.85
          },
          {
            tenantId,
            taxonomyId: eventTaxonomy.id,
            name: 'Test High Confidence',
            slug: 'test-high-confidence',
            description: 'High confidence AI category',
            level: 0,
            path: 'test-high-confidence',
            sortOrder: 300,
            isLeaf: true,
            metadata: { test: true, confidence: 'high' },
            aiGenerated: true,
            confidenceScore: 0.99,
            synonyms: ['high-conf', 'certain']
          },
          {
            tenantId,
            taxonomyId: eventTaxonomy.id,
            name: 'Test Low Confidence',
            slug: 'test-low-confidence',
            description: 'Low confidence AI category',
            level: 0,
            path: 'test-low-confidence',
            sortOrder: 400,
            isLeaf: true,
            metadata: { test: true, confidence: 'low' },
            aiGenerated: true,
            confidenceScore: 0.35,
            synonyms: ['low-conf', 'uncertain']
          }
        ],
        skipDuplicates: true
      });

      // Get test categories for classifications
      const categories = await prisma.category.findMany({
        where: { tenantId, taxonomyId: eventTaxonomy.id }
      });

      // Create test classifications
      if (categories.length > 0) {
        await prisma.classification.createMany({
          data: [
            {
              tenantId,
              entityType: 'event',
              entityId: `550e8400-e29b-41d4-a716-44665544000${tenantId.slice(-1)}`,
              categoryId: categories[0].id,
              confidenceScore: 1.0,
              assignedBy: 'system',
              status: 'confirmed',
              assignmentContext: { test: true, method: 'manual' }
            },
            {
              tenantId,
              entityType: 'event',
              entityId: `550e8400-e29b-41d4-a716-44665544001${tenantId.slice(-1)}`,
              categoryId: categories[1]?.id || categories[0].id,
              confidenceScore: 0.75,
              assignedBy: 'ai',
              status: 'pending',
              assignmentContext: { 
                test: true,
                algorithm: 'test-ml-model',
                features: ['title', 'description']
              }
            }
          ],
          skipDuplicates: true
        });
      }
    }

    logger.log('✅ Test data seeding completed successfully');

    // Log test data summary
    const taxonomyCount = await prisma.taxonomy.count();
    const categoryCount = await prisma.category.count();
    const classificationCount = await prisma.classification.count();
    
    logger.log(`📊 Test data: ${taxonomyCount} taxonomies, ${categoryCount} categories, ${classificationCount} classifications`);

  } catch (error) {
    logger.error('❌ Test data seeding failed:', error);
    throw error;
  }
}

export async function cleanTestData() {
  try {
    logger.log('🧹 Cleaning test data...');
    
    // Clean all test tenant data
    await prisma.classification.deleteMany({});
    await prisma.category.deleteMany({});
    await prisma.taxonomy.deleteMany({});
    
    // Keep core namespaces but clean test namespaces
    await prisma.namespace.deleteMany({
      where: {
        name: { not: { in: ['core', 'app', 'system'] } }
      }
    });
    
    logger.log('✅ Test data cleanup completed');
    
  } catch (error) {
    logger.error('❌ Test data cleanup failed:', error);
    throw error;
  }
}

// Test data helpers for unit tests
export class TestDataBuilder {
  static createTaxonomy(overrides: Partial<any> = {}) {
    return {
      tenantId: '123e4567-e89b-12d3-a456-426614174000',
      namespace: 'test',
      entityType: 'event',
      name: 'Test Taxonomy',
      description: 'Test taxonomy for unit tests',
      status: 'active',
      metadata: { test: true },
      ...overrides
    };
  }

  static createCategory(taxonomyId: string, overrides: Partial<any> = {}) {
    return {
      tenantId: '123e4567-e89b-12d3-a456-426614174000',
      taxonomyId,
      name: 'Test Category',
      slug: 'test-category',
      description: 'Test category for unit tests',
      level: 0,
      path: 'test-category',
      sortOrder: 100,
      isLeaf: true,
      metadata: { test: true },
      ...overrides
    };
  }

  static createClassification(categoryId: string, overrides: Partial<any> = {}) {
    return {
      tenantId: '123e4567-e89b-12d3-a456-426614174000',
      entityType: 'event',
      entityId: '550e8400-e29b-41d4-a716-446655440000',
      categoryId,
      confidenceScore: 0.8,
      assignedBy: 'user',
      status: 'confirmed',
      assignmentContext: { test: true },
      ...overrides
    };
  }
}

// Execute if run directly  
if (require.main === module) {
  seedTestData()
    .then(() => process.exit(0))
    .catch((error) => {
      logger.error(error);
      process.exit(1);
    });
}

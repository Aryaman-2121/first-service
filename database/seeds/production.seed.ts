/**
 * Production Environment Seed Data for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

import { PrismaClient } from '@prisma/client';
import { Logger } from '@nestjs/common';

const prisma = new PrismaClient();
const logger = new Logger('TaxonomyProductionSeed');

export async function seedProductionData() {
  try {
    logger.log('🚀 Starting production data seeding...');

    // Seed core namespaces (required for system)
    await prisma.namespace.createMany({
      data: [
        {
          name: 'core',
          description: 'Core system taxonomies - non-editable',
          type: 'core',
          editable: false,
          metadata: {
            system: true,
            protected: true,
            version: '1.0.0',
            lastUpdated: new Date().toISOString()
          }
        },
        {
          name: 'app',
          description: 'Application taxonomies - admin editable',
          type: 'app',
          editable: true,
          metadata: {
            system: false,
            version: '1.0.0',
            editableBy: ['admin', 'super_admin']
          }
        },
        {
          name: 'system',
          description: 'System internal taxonomies - protected',
          type: 'system',
          editable: false,
          metadata: {
            system: true,
            internal: true,
            protected: true
          }
        },
        {
          name: 'tenant',
          description: 'Tenant-specific taxonomies - fully customizable',
          type: 'tenant',
          editable: true,
          metadata: {
            system: false,
            customizable: true,
            tenantManaged: true
          }
        },
        {
          name: 'marketplace',
          description: 'Marketplace shared taxonomies - licensed',
          type: 'marketplace',
          editable: false,
          metadata: {
            system: false,
            licensed: true,
            commercial: true
          }
        }
      ],
      skipDuplicates: true
    });

    logger.log('✅ Core namespaces seeded');

    // Note: Production taxonomies are tenant-specific and will be created
    // by the application as tenants onboard. We only seed the framework.

    // Verify seed success
    const namespaceCount = await prisma.namespace.count();
    logger.log(`📊 Production seeding complete: ${namespaceCount} namespaces initialized`);

  } catch (error) {
    logger.error('❌ Production data seeding failed:', error);
    throw error;
  }
}

export async function validateProductionData() {
  try {
    logger.log('🔍 Validating production data integrity...');

    // Validate required namespaces exist
    const requiredNamespaces = ['core', 'app', 'system', 'tenant', 'marketplace'];
    
    for (const namespace of requiredNamespaces) {
      const exists = await prisma.namespace.findUnique({
        where: { name: namespace }
      });
      
      if (!exists) {
        throw new Error(`Required namespace '${namespace}' is missing`);
      }
    }

    // Validate namespace types are correct
    const coreNamespace = await prisma.namespace.findUnique({
      where: { name: 'core' }
    });

    if (coreNamespace?.editable !== false) {
      throw new Error('Core namespace must not be editable');
    }

    // Validate no orphaned data
    const orphanedCategories = await prisma.category.count({
      where: {
        taxonomy: null
      }
    });

    if (orphanedCategories > 0) {
      throw new Error(`Found ${orphanedCategories} orphaned categories`);
    }

    logger.log('✅ Production data validation passed');

  } catch (error) {
    logger.error('❌ Production data validation failed:', error);
    throw error;
  }
}

// Execute if run directly
if (require.main === module) {
  seedProductionData()
    .then(() => validateProductionData())
    .then(() => process.exit(0))
    .catch((error) => {
      logger.error(error);
      process.exit(1);
    });
}

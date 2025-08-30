/**
 * Development Environment Seed Data for Taxonomy Service
 * Service: taxonomy (3201)
 * Generated: 2025-08-28T12:00:00Z
 */

import { PrismaClient } from '@prisma/client';
import { Logger } from '@nestjs/common';

const prisma = new PrismaClient();
const logger = new Logger('TaxonomyDevelopmentSeed');

export async function seedDevelopmentData() {
  try {
    logger.log('🌱 Starting development data seeding...');

    // Development tenant for testing
    const DEV_TENANT_ID = '550e8400-e29b-41d4-a716-446655440000';

    // Seed core namespaces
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
          description: 'Application-specific taxonomies',
          type: 'app',
          editable: true,
          metadata: { system: false }
        },
        {
          name: 'system',
          description: 'System internal taxonomies', 
          type: 'system',
          editable: false,
          metadata: { system: true, internal: true }
        },
        {
          name: 'tenant',
          description: 'Tenant-customizable taxonomies',
          type: 'tenant', 
          editable: true,
          metadata: { system: false, customizable: true }
        }
      ],
      skipDuplicates: true
    });

    // Seed core event taxonomy
    const eventTaxonomy = await prisma.taxonomy.upsert({
      where: {
        tenantId_namespace_entityType: {
          tenantId: DEV_TENANT_ID,
          namespace: 'core',
          entityType: 'event'
        }
      },
      update: {},
      create: {
        tenantId: DEV_TENANT_ID,
        namespace: 'core',
        entityType: 'event',
        name: 'Event Categories',
        description: 'Core event classification system',
        status: 'active',
        metadata: {
          version: '1.0.0',
          source: 'system',
          editable: false
        }
      }
    });

    // Seed event categories hierarchy
    const musicCategory = await prisma.category.upsert({
      where: {
        tenantId_taxonomyId_slug: {
          tenantId: DEV_TENANT_ID,
          taxonomyId: eventTaxonomy.id,
          slug: 'music'
        }
      },
      update: {},
      create: {
        tenantId: DEV_TENANT_ID,
        taxonomyId: eventTaxonomy.id,
        name: 'Music',
        slug: 'music',
        description: 'Music events and performances',
        level: 0,
        path: 'music',
        sortOrder: 100,
        isLeaf: false,
        metadata: { icon: 'music', color: '#FF6B6B' },
        synonyms: ['concerts', 'musical', 'audio']
      }
    });

    await prisma.category.createMany({
      data: [
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: eventTaxonomy.id,
          parentId: musicCategory.id,
          name: 'Rock Concert',
          slug: 'rock-concert',
          description: 'Rock and metal music concerts',
          level: 1,
          path: 'music/rock-concert',
          sortOrder: 100,
          isLeaf: true,
          metadata: { genre: 'rock', volume: 'high' },
          synonyms: ['rock show', 'metal concert', 'hard rock']
        },
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: eventTaxonomy.id,
          parentId: musicCategory.id,
          name: 'Classical Concert',
          slug: 'classical-concert',
          description: 'Classical music performances',
          level: 1,
          path: 'music/classical-concert',
          sortOrder: 200,
          isLeaf: true,
          metadata: { genre: 'classical', venue: 'concert-hall' },
          synonyms: ['symphony', 'orchestra', 'chamber music']
        },
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: eventTaxonomy.id,
          parentId: musicCategory.id,
          name: 'Electronic Festival',
          slug: 'electronic-festival',
          description: 'Electronic dance music festivals',
          level: 1,
          path: 'music/electronic-festival',
          sortOrder: 300,
          isLeaf: true,
          metadata: { genre: 'electronic', duration: 'multi-day' },
          synonyms: ['EDM festival', 'rave', 'electronic music']
        }
      ],
      skipDuplicates: true
    });

    // Seed venue taxonomy
    const venueTaxonomy = await prisma.taxonomy.upsert({
      where: {
        tenantId_namespace_entityType: {
          tenantId: DEV_TENANT_ID,
          namespace: 'core',
          entityType: 'venue'
        }
      },
      update: {},
      create: {
        tenantId: DEV_TENANT_ID,
        namespace: 'core',
        entityType: 'venue',
        name: 'Venue Types',
        description: 'Venue classification system',
        status: 'active',
        metadata: {
          version: '1.0.0',
          source: 'system'
        }
      }
    });

    // Seed venue categories
    await prisma.category.createMany({
      data: [
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: venueTaxonomy.id,
          name: 'Concert Hall',
          slug: 'concert-hall',
          description: 'Indoor venues designed for musical performances',
          level: 0,
          path: 'concert-hall',
          sortOrder: 100,
          isLeaf: true,
          metadata: { 
            capacity: 'medium',
            acoustics: 'optimized',
            indoor: true
          },
          synonyms: ['auditorium', 'music hall']
        },
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: venueTaxonomy.id,
          name: 'Stadium',
          slug: 'stadium', 
          description: 'Large outdoor venues for major events',
          level: 0,
          path: 'stadium',
          sortOrder: 200,
          isLeaf: true,
          metadata: {
            capacity: 'large',
            outdoor: true,
            sports: true
          },
          synonyms: ['arena', 'colosseum', 'amphitheater']
        },
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: venueTaxonomy.id,
          name: 'Club',
          slug: 'club',
          description: 'Intimate venues for nightlife and small concerts',
          level: 0, 
          path: 'club',
          sortOrder: 300,
          isLeaf: true,
          metadata: {
            capacity: 'small',
            atmosphere: 'intimate', 
            indoor: true
          },
          synonyms: ['nightclub', 'lounge', 'bar venue']
        }
      ],
      skipDuplicates: true
    });

    // Seed user taxonomy for testing
    const userTaxonomy = await prisma.taxonomy.upsert({
      where: {
        tenantId_namespace_entityType: {
          tenantId: DEV_TENANT_ID,
          namespace: 'app',
          entityType: 'user'
        }
      },
      update: {},
      create: {
        tenantId: DEV_TENANT_ID,
        namespace: 'app',
        entityType: 'user',
        name: 'User Types',
        description: 'User classification for personalization',
        status: 'active',
        metadata: {
          version: '1.0.0',
          customizable: true
        }
      }
    });

    // Seed user categories
    await prisma.category.createMany({
      data: [
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: userTaxonomy.id,
          name: 'Event Organizer',
          slug: 'event-organizer',
          description: 'Professional event planning and management',
          level: 0,
          path: 'event-organizer',
          sortOrder: 100,
          isLeaf: true,
          metadata: { role: 'business', permissions: ['create_event', 'manage_venue'] },
          synonyms: ['planner', 'coordinator', 'producer']
        },
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: userTaxonomy.id,
          name: 'Artist',
          slug: 'artist',
          description: 'Performers and entertainers',
          level: 0,
          path: 'artist',
          sortOrder: 200,
          isLeaf: true,
          metadata: { role: 'creator', permissions: ['create_profile', 'manage_content'] },
          synonyms: ['performer', 'entertainer', 'musician']
        },
        {
          tenantId: DEV_TENANT_ID,
          taxonomyId: userTaxonomy.id,
          name: 'Attendee',
          slug: 'attendee',
          description: 'Event participants and audience members',
          level: 0,
          path: 'attendee',
          sortOrder: 300,
          isLeaf: true,
          metadata: { role: 'consumer', permissions: ['book_ticket', 'rate_event'] },
          synonyms: ['participant', 'guest', 'audience']
        }
      ],
      skipDuplicates: true
    });

    // Seed sample classifications for testing
    const sampleCategories = await prisma.category.findMany({
      where: {
        tenantId: DEV_TENANT_ID,
        isLeaf: true
      },
      take: 3
    });

    if (sampleCategories.length > 0) {
      await prisma.classification.createMany({
        data: [
          {
            tenantId: DEV_TENANT_ID,
            entityType: 'event',
            entityId: '550e8400-e29b-41d4-a716-446655440001',
            categoryId: sampleCategories[0].id,
            confidenceScore: 0.95,
            assignedBy: 'ai',
            status: 'confirmed',
            assignmentContext: { 
              algorithm: 'content-analysis',
              features: ['title', 'description', 'tags']
            }
          },
          {
            tenantId: DEV_TENANT_ID,
            entityType: 'venue',
            entityId: '550e8400-e29b-41d4-a716-446655440002',
            categoryId: sampleCategories[1].id,
            confidenceScore: 1.0,
            assignedBy: 'system',
            status: 'confirmed',
            assignmentContext: { source: 'venue-registration' }
          }
        ],
        skipDuplicates: true
      });
    }

    logger.log('✅ Development data seeding completed successfully');
    
    // Log seeding summary
    const taxonomyCount = await prisma.taxonomy.count({ where: { tenantId: DEV_TENANT_ID } });
    const categoryCount = await prisma.category.count({ where: { tenantId: DEV_TENANT_ID } });
    const classificationCount = await prisma.classification.count({ where: { tenantId: DEV_TENANT_ID } });
    
    logger.log(`📊 Seeded: ${taxonomyCount} taxonomies, ${categoryCount} categories, ${classificationCount} classifications`);
    
  } catch (error) {
    logger.error('❌ Development data seeding failed:', error);
    throw error;
  }
}

export async function cleanDevelopmentData() {
  try {
    logger.log('🧹 Cleaning development data...');
    
    const DEV_TENANT_ID = '550e8400-e29b-41d4-a716-446655440000';
    
    // Clean in dependency order
    await prisma.classification.deleteMany({ where: { tenantId: DEV_TENANT_ID } });
    await prisma.category.deleteMany({ where: { tenantId: DEV_TENANT_ID } });
    await prisma.taxonomy.deleteMany({ where: { tenantId: DEV_TENANT_ID } });
    
    logger.log('✅ Development data cleanup completed');
    
  } catch (error) {
    logger.error('❌ Development data cleanup failed:', error);
    throw error;
  }
}

// Execute if run directly
if (require.main === module) {
  seedDevelopmentData()
    .then(() => process.exit(0))
    .catch((error) => {
      logger.error(error);
      process.exit(1);
    });
}

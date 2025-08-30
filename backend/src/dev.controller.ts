/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Development Test Controller - Dummy Data for Frontend Testing
 * Service: taxonomy (3201)
 */

import { Controller, Get, Post, Put, Delete, Query, Param, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiParam, ApiBody } from '@nestjs/swagger';

@ApiTags('Development')
@Controller('dev')
export class DevController {
  
  @Get('test')
  @ApiOperation({ 
    summary: 'Simple test endpoint (No Auth)',
    description: 'Development endpoint for testing without authentication'
  })
  @ApiResponse({ status: 200, description: 'Test successful' })
  async test() {
    return {
      success: true,
      message: 'Taxonomy service is running!',
      timestamp: new Date().toISOString(),
      service: 'taxonomy',
      port: 3201,
      version: '1.0.0',
    };
  }

  @Get('namespaces')
  @ApiOperation({ 
    summary: 'Get all namespaces (Dummy Data)',
    description: 'Returns dummy namespace data for frontend testing'
  })
  @ApiResponse({ status: 200, description: 'Namespaces retrieved successfully' })
  async getNamespaces() {
    return {
      success: true,
      data: [
        {
          name: 'core',
          description: 'Core system taxonomies',
          type: 'system',
          editable: false,
          metadata: {},
          taxonomies_count: 5,
          entities_count: 1000,
          created_at: '2025-08-29T05:00:00Z',
          updated_at: '2025-08-29T05:00:00Z',
        },
        {
          name: 'events',
          description: 'Event-related taxonomies',
          type: 'app',
          editable: true,
          metadata: {},
          taxonomies_count: 3,
          entities_count: 500,
          created_at: '2025-08-29T05:00:00Z',
          updated_at: '2025-08-29T05:00:00Z',
        },
        {
          name: 'venues',
          description: 'Venue classification taxonomies',
          type: 'tenant',
          editable: true,
          metadata: {},
          taxonomies_count: 2,
          entities_count: 200,
          created_at: '2025-08-29T05:00:00Z',
          updated_at: '2025-08-29T05:00:00Z',
        },
        {
          name: 'users',
          description: 'User preference taxonomies',
          type: 'tenant',
          editable: true,
          metadata: {},
          taxonomies_count: 1,
          entities_count: 150,
          created_at: '2025-08-29T05:00:00Z',
          updated_at: '2025-08-29T05:00:00Z',
        }
      ],
      metadata: {
        request_id: 'dev-namespaces',
        timestamp: new Date().toISOString(),
        total_count: 4,
      },
    };
  }

  @Get('taxonomies')
  @ApiOperation({ 
    summary: 'Search taxonomies (Dummy Data)',
    description: 'Returns dummy taxonomy data for frontend testing'
  })
  @ApiQuery({ name: 'namespace', required: false, description: 'Filter by namespace' })
  @ApiQuery({ name: 'entity_type', required: false, description: 'Filter by entity type' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by status' })
  @ApiQuery({ name: 'search', required: false, description: 'Search query' })
  @ApiQuery({ name: 'page', required: false, description: 'Page number' })
  @ApiQuery({ name: 'limit', required: false, description: 'Results per page' })
  @ApiResponse({ status: 200, description: 'Taxonomies retrieved successfully' })
  async searchTaxonomies(
    @Query('namespace') namespace?: string,
    @Query('entity_type') entityType?: string,
    @Query('status') status?: string,
    @Query('search') search?: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    const allTaxonomies = [
      {
        id: '550e8400-e29b-41d4-a716-446655440000',
        tenant_id: 'dev-tenant-123',
        namespace: 'events',
        entity_type: 'event',
        name: 'Event Categories',
        description: 'Main event classification system',
        status: 'active',
        version: 1,
        metadata: {},
        categories_count: 25,
        active_categories_count: 23,
        usage_count: 450,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        created_by: 'system',
        updated_by: 'admin',
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        tenant_id: 'dev-tenant-123',
        namespace: 'venues',
        entity_type: 'venue',
        name: 'Venue Types',
        description: 'Venue classification by type and capacity',
        status: 'active',
        version: 2,
        metadata: {},
        categories_count: 15,
        active_categories_count: 14,
        usage_count: 200,
        created_at: '2025-08-29T04:30:00Z',
        updated_at: '2025-08-29T05:15:00Z',
        created_by: 'admin',
        updated_by: 'admin',
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        tenant_id: 'dev-tenant-123',
        namespace: 'core',
        entity_type: 'content',
        name: 'Content Tags',
        description: 'Content classification and tagging system',
        status: 'draft',
        version: 1,
        metadata: {},
        categories_count: 30,
        active_categories_count: 0,
        usage_count: 0,
        created_at: '2025-08-29T03:00:00Z',
        updated_at: '2025-08-29T03:00:00Z',
        created_by: 'system',
        updated_by: 'system',
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        tenant_id: 'dev-tenant-123',
        namespace: 'users',
        entity_type: 'user',
        name: 'User Interests',
        description: 'User preference and interest classification',
        status: 'active',
        version: 1,
        metadata: {},
        categories_count: 20,
        active_categories_count: 18,
        usage_count: 300,
        created_at: '2025-08-29T02:00:00Z',
        updated_at: '2025-08-29T04:00:00Z',
        created_by: 'admin',
        updated_by: 'admin',
      }
    ];

    // Apply filters
    let filteredTaxonomies = allTaxonomies;

    if (namespace) {
      filteredTaxonomies = filteredTaxonomies.filter(t => t.namespace === namespace);
    }
    if (entityType) {
      filteredTaxonomies = filteredTaxonomies.filter(t => t.entity_type === entityType);
    }
    if (status) {
      filteredTaxonomies = filteredTaxonomies.filter(t => t.status === status);
    }
    if (search) {
      filteredTaxonomies = filteredTaxonomies.filter(t => 
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Apply pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filteredTaxonomies.slice(startIndex, endIndex);

    return {
      success: true,
      data: paginatedData,
      pagination: {
        page: page,
        limit: limit,
        total: filteredTaxonomies.length,
        total_pages: Math.ceil(filteredTaxonomies.length / limit),
        has_next: endIndex < filteredTaxonomies.length,
        has_prev: page > 1,
      },
      metadata: {
        request_id: 'dev-taxonomies',
        timestamp: new Date().toISOString(),
        filters: { namespace, entity_type: entityType, status, search },
      },
    };
  }

  @Get('taxonomies/:id')
  @ApiOperation({ 
    summary: 'Get taxonomy by ID (Dummy Data)',
    description: 'Returns dummy taxonomy details'
  })
  @ApiParam({ name: 'id', description: 'Taxonomy ID' })
  @ApiQuery({ name: 'include_tree', required: false, description: 'Include category tree' })
  @ApiResponse({ status: 200, description: 'Taxonomy retrieved successfully' })
  async getTaxonomy(
    @Param('id') id: string,
    @Query('include_tree') includeTree?: boolean,
  ) {
    const taxonomy = {
      id: id,
      tenant_id: 'dev-tenant-123',
      namespace: 'events',
      entity_type: 'event',
      name: 'Event Categories',
      description: 'Main event classification system',
      status: 'active',
      version: 1,
      metadata: { created_by_system: true },
      categories_count: 25,
      active_categories_count: 23,
      usage_count: 450,
      created_at: '2025-08-29T05:00:00Z',
      updated_at: '2025-08-29T05:00:00Z',
      created_by: 'system',
      updated_by: 'admin',
    };

    if (includeTree) {
      return {
        success: true,
        data: {
          taxonomy: taxonomy,
          tree: await this.getMockCategoryTree(),
          statistics: {
            total_categories: 25,
            max_depth: 3,
            leaf_categories: 18,
            ai_generated_percentage: 15.5,
          }
        },
        metadata: {
          request_id: 'dev-taxonomy-tree',
          timestamp: new Date().toISOString(),
        },
      };
    }

    return {
      success: true,
      data: taxonomy,
      metadata: {
        request_id: 'dev-taxonomy',
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Get('categories')
  @ApiOperation({ 
    summary: 'Get categories (Dummy Data)',
    description: 'Returns dummy category data for frontend testing'
  })
  @ApiQuery({ name: 'namespace', required: true, description: 'Taxonomy namespace' })
  @ApiQuery({ name: 'entity_type', required: true, description: 'Entity type for taxonomy' })
  @ApiQuery({ name: 'parent_id', required: false, description: 'Parent category ID' })
  @ApiQuery({ name: 'level', required: false, description: 'Hierarchy level' })
  @ApiQuery({ name: 'include_counts', required: false, description: 'Include usage counts' })
  @ApiResponse({ status: 200, description: 'Categories retrieved successfully' })
  async getCategories(
    @Query('namespace') namespace: string,
    @Query('entity_type') entityType: string,
    @Query('parent_id') parentId?: string,
    @Query('level') level?: number,
    @Query('include_counts') includeCounts?: boolean,
  ) {
    return {
      success: true,
      data: await this.getMockCategories(parentId, level),
      metadata: {
        request_id: 'dev-categories',
        timestamp: new Date().toISOString(),
        total_count: 6,
        namespace: namespace,
        entity_type: entityType,
        filters: { parent_id: parentId, level: level, include_counts: includeCounts },
      },
    };
  }

  @Post('taxonomies')
  @ApiOperation({ 
    summary: 'Create taxonomy (Dummy Response)',
    description: 'Mock taxonomy creation'
  })
  @ApiBody({
    description: 'Taxonomy creation data',
    schema: {
      type: 'object',
      properties: {
        namespace: { type: 'string' },
        entity_type: { type: 'string' },
        name: { type: 'string' },
        description: { type: 'string' },
        metadata: { type: 'object' }
      }
    }
  })
  @ApiResponse({ status: 201, description: 'Taxonomy created successfully' })
  async createTaxonomy(@Body() body: any) {
    const newId = '550e8400-e29b-41d4-a716-' + Date.now().toString();
    
    return {
      success: true,
      data: {
        id: newId,
        tenant_id: 'dev-tenant-123',
        namespace: body.namespace || 'events',
        entity_type: body.entity_type || 'event',
        name: body.name || 'New Taxonomy',
        description: body.description || 'A new taxonomy created via API',
        status: 'draft',
        version: 1,
        metadata: body.metadata || {},
        categories_count: 0,
        active_categories_count: 0,
        usage_count: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        created_by: 'dev-user',
        updated_by: 'dev-user',
      },
      metadata: {
        request_id: 'dev-create-taxonomy',
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Put('taxonomies/:id')
  @ApiOperation({ 
    summary: 'Update taxonomy (Dummy Response)',
    description: 'Mock taxonomy update'
  })
  @ApiParam({ name: 'id', description: 'Taxonomy ID' })
  @ApiResponse({ status: 200, description: 'Taxonomy updated successfully' })
  async updateTaxonomy(@Param('id') id: string, @Body() body: any) {
    return {
      success: true,
      data: {
        id: id,
        tenant_id: 'dev-tenant-123',
        namespace: 'events',
        entity_type: 'event',
        name: body.name || 'Updated Taxonomy',
        description: body.description || 'Updated taxonomy description',
        status: body.status || 'active',
        version: 2,
        metadata: body.metadata || {},
        categories_count: 25,
        active_categories_count: 23,
        usage_count: 450,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: new Date().toISOString(),
        created_by: 'system',
        updated_by: 'dev-user',
      },
      metadata: {
        request_id: 'dev-update-taxonomy',
        timestamp: new Date().toISOString(),
      },
    };
  }

  @Delete('taxonomies/:id')
  @ApiOperation({ 
    summary: 'Delete taxonomy (Dummy Response)',
    description: 'Mock taxonomy deletion'
  })
  @ApiParam({ name: 'id', description: 'Taxonomy ID' })
  @ApiQuery({ name: 'cascade', required: false, description: 'Cascade delete categories' })
  @ApiResponse({ status: 200, description: 'Taxonomy deleted successfully' })
  async deleteTaxonomy(@Param('id') id: string, @Query('cascade') cascade?: boolean) {
    return {
      success: true,
      metadata: {
        request_id: 'dev-delete-taxonomy',
        timestamp: new Date().toISOString(),
        deleted_id: id,
        cascade: cascade || false,
        message: 'Taxonomy successfully deleted (mock)',
      },
    };
  }

  @Post('classify')
  @ApiOperation({ 
    summary: 'Classify entity (Dummy Response)',
    description: 'Mock entity classification'
  })
  @ApiResponse({ status: 201, description: 'Entity classified successfully' })
  async classifyEntity(@Body() body: any) {
    return {
      success: true,
      data: [
        {
          id: '550e8400-e29b-41d4-a716-' + Date.now().toString(),
          tenant_id: 'dev-tenant-123',
          entity_type: body.entity_type || 'event',
          entity_id: body.entity_id || 'test-entity-123',
          category_id: body.category_id || '550e8400-e29b-41d4-a716-446655440001',
          confidence_score: body.confidence_score || 0.95,
          assigned_by: 'ai',
          assignment_context: body.assignment_context || {},
          status: 'confirmed',
          expires_at: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          created_by: 'dev-user',
          updated_by: 'dev-user',
        }
      ],
      metadata: {
        request_id: 'dev-classify',
        timestamp: new Date().toISOString(),
        total_count: 1,
      },
    };
  }

  // Helper methods
  private async getMockCategories(parentId?: string, level?: number) {
    const categories = [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        tenant_id: 'dev-tenant-123',
        taxonomy_id: '550e8400-e29b-41d4-a716-446655440000',
        parent_id: null,
        name: 'Music Events',
        slug: 'music-events',
        description: 'All music-related events',
        level: 0,
        path: '/music-events',
        sort_order: 1,
        is_leaf: false,
        metadata: {},
        icon_url: 'https://cdn.eventzr.com/icons/music.svg',
        color: '#3B82F6',
        synonyms: ['concerts', 'musical performances'],
        ai_generated: false,
        confidence_score: null,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        children_count: 3,
        usage_count: 150,
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440002',
        tenant_id: 'dev-tenant-123',
        taxonomy_id: '550e8400-e29b-41d4-a716-446655440000',
        parent_id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'Rock Concerts',
        slug: 'rock-concerts',
        description: 'Rock music concerts',
        level: 1,
        path: '/music-events/rock-concerts',
        sort_order: 1,
        is_leaf: true,
        metadata: {},
        icon_url: 'https://cdn.eventzr.com/icons/rock.svg',
        color: '#EF4444',
        synonyms: ['rock shows', 'rock performances'],
        ai_generated: true,
        confidence_score: 0.92,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        children_count: 0,
        usage_count: 75,
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440003',
        tenant_id: 'dev-tenant-123',
        taxonomy_id: '550e8400-e29b-41d4-a716-446655440000',
        parent_id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'Classical Music',
        slug: 'classical-music',
        description: 'Classical music performances',
        level: 1,
        path: '/music-events/classical-music',
        sort_order: 2,
        is_leaf: true,
        metadata: {},
        icon_url: 'https://cdn.eventzr.com/icons/classical.svg',
        color: '#8B5CF6',
        synonyms: ['orchestral', 'symphony'],
        ai_generated: false,
        confidence_score: null,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        children_count: 0,
        usage_count: 45,
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        tenant_id: 'dev-tenant-123',
        taxonomy_id: '550e8400-e29b-41d4-a716-446655440000',
        parent_id: null,
        name: 'Sports Events',
        slug: 'sports-events',
        description: 'All sports-related events',
        level: 0,
        path: '/sports-events',
        sort_order: 2,
        is_leaf: false,
        metadata: {},
        icon_url: 'https://cdn.eventzr.com/icons/sports.svg',
        color: '#10B981',
        synonyms: ['athletics', 'competitions'],
        ai_generated: false,
        confidence_score: null,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        children_count: 2,
        usage_count: 200,
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440005',
        tenant_id: 'dev-tenant-123',
        taxonomy_id: '550e8400-e29b-41d4-a716-446655440000',
        parent_id: '550e8400-e29b-41d4-a716-446655440004',
        name: 'Football',
        slug: 'football',
        description: 'Football matches and tournaments',
        level: 1,
        path: '/sports-events/football',
        sort_order: 1,
        is_leaf: true,
        metadata: {},
        icon_url: 'https://cdn.eventzr.com/icons/football.svg',
        color: '#F59E0B',
        synonyms: ['soccer', 'football matches'],
        ai_generated: true,
        confidence_score: 0.88,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        children_count: 0,
        usage_count: 120,
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440006',
        tenant_id: 'dev-tenant-123',
        taxonomy_id: '550e8400-e29b-41d4-a716-446655440000',
        parent_id: null,
        name: 'Conference & Business',
        slug: 'conference-business',
        description: 'Professional conferences and business events',
        level: 0,
        path: '/conference-business',
        sort_order: 3,
        is_leaf: false,
        metadata: {},
        icon_url: 'https://cdn.eventzr.com/icons/conference.svg',
        color: '#6366F1',
        synonyms: ['business events', 'corporate events'],
        ai_generated: false,
        confidence_score: null,
        created_at: '2025-08-29T05:00:00Z',
        updated_at: '2025-08-29T05:00:00Z',
        children_count: 3,
        usage_count: 85,
      }
    ];

    // Filter by parent_id if provided
    if (parentId) {
      return categories.filter(c => c.parent_id === parentId);
    }

    // Filter by level if provided
    if (level !== undefined) {
      return categories.filter(c => c.level === level);
    }

    return categories;
  }

  private async getMockCategoryTree() {
    return [
      {
        id: '550e8400-e29b-41d4-a716-446655440001',
        name: 'Music Events',
        slug: 'music-events',
        level: 0,
        depth: 0,
        children: [
          {
            id: '550e8400-e29b-41d4-a716-446655440002',
            name: 'Rock Concerts',
            slug: 'rock-concerts',
            level: 1,
            depth: 1,
            children: []
          },
          {
            id: '550e8400-e29b-41d4-a716-446655440003',
            name: 'Classical Music',
            slug: 'classical-music',
            level: 1,
            depth: 1,
            children: []
          }
        ]
      },
      {
        id: '550e8400-e29b-41d4-a716-446655440004',
        name: 'Sports Events',
        slug: 'sports-events',
        level: 0,
        depth: 0,
        children: [
          {
            id: '550e8400-e29b-41d4-a716-446655440005',
            name: 'Football',
            slug: 'football',
            level: 1,
            depth: 1,
            children: []
          }
        ]
      }
    ];
  }
}

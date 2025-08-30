/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Taxonomy Controller - Main API endpoints
 * Service: taxonomy (3201)
 */

import { 
  Controller, Get, Post, Put, Delete, Body, Param, Query, 
  UseGuards, UseInterceptors, HttpStatus, ValidationPipe 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { TaxonomyService } from '../services/taxonomy.service';
import { CategoryService } from '../../category/services/category.service';
import { ClassificationService } from '../../classification/services/classification.service';
import { AuthGuard } from '../../../common/guards/auth.guard';
import { TenantGuard } from '../../../common/guards/tenant.guard';
import { AuditInterceptor } from '../../../common/interceptors/audit.interceptor';
import { RateLimitGuard } from '../../../common/guards/rate-limit.guard';
import { StandardResponse } from '../../../common/types/response.types';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { CurrentTenant } from '../../../common/decorators/current-tenant.decorator';
import { UserContext } from '../../../common/interfaces/auth.interface';
import { TenantContext } from '../../../common/interfaces/tenant.interface';

// DTOs
import { CreateTaxonomyDto } from '../dto/create-taxonomy.dto';
import { UpdateTaxonomyDto } from '../dto/update-taxonomy.dto';
import { GetCategoriesDto } from '../dto/get-categories.dto';
import { CreateTagDto } from '../dto/create-tag.dto';
import { SearchTaxonomyDto } from '../dto/search-taxonomy.dto';
import { ClassifyEntityDto } from '../../classification/dto/classify-entity.dto';

// Response DTOs
import { TaxonomyResponse } from '../dto/taxonomy-response.dto';
import { CategoryResponse } from '../../category/dto/category-response.dto';
import { ClassificationResponse } from '../../classification/dto/classification-response.dto';
import { TaxonomyTreeResponse } from '../dto/taxonomy-tree-response.dto';

@ApiTags('Taxonomy')
@ApiBearerAuth()
@Controller('v1/taxonomy')
@UseGuards(AuthGuard, TenantGuard, RateLimitGuard)
@UseInterceptors(AuditInterceptor)
export class TaxonomyController {
  constructor(
    private readonly taxonomyService: TaxonomyService,
    private readonly categoryService: CategoryService,
    private readonly classificationService: ClassificationService,
  ) {}

  // Registry API: GET /v1/taxonomy/categories
  @Get('categories')
  @ApiOperation({ 
    summary: 'Get categories for taxonomy',
    description: 'Retrieve hierarchical categories from specified namespace and entity type'
  })
  @ApiQuery({ name: 'namespace', required: true, description: 'Taxonomy namespace' })
  @ApiQuery({ name: 'entity_type', required: true, description: 'Entity type for taxonomy' })
  @ApiQuery({ name: 'parent_id', required: false, description: 'Parent category ID for filtered results' })
  @ApiQuery({ name: 'level', required: false, description: 'Hierarchy level (0-based)' })
  @ApiQuery({ name: 'include_counts', required: false, description: 'Include usage counts' })
  @ApiResponse({ status: 200, description: 'Categories retrieved successfully', type: [CategoryResponse] })
  @ApiResponse({ status: 400, description: 'Invalid namespace or entity type' })
  @ApiResponse({ status: 403, description: 'Insufficient permissions' })
  async getCategories(
    @Query(new ValidationPipe({ transform: true })) query: GetCategoriesDto,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<CategoryResponse[]>> {
    const categories = await this.categoryService.getCategories(
      tenant.id,
      query.namespace,
      query.entity_type,
      {
        parent_id: query.parent_id,
        level: query.level,
        include_counts: query.include_counts,
      }
    );

    return {
      success: true,
      data: categories,
      timestamp: new Date().toISOString(),
      path: '/api/v1/taxonomies/categories',
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
        total_count: categories.length,
      },
    };
  }

  // Registry API: POST /v1/taxonomy/create
  @Post('create')
  @ApiOperation({ 
    summary: 'Create new taxonomy',
    description: 'Create a new taxonomy with hierarchical categories'
  })
  @ApiResponse({ status: 201, description: 'Taxonomy created successfully', type: TaxonomyResponse })
  @ApiResponse({ status: 400, description: 'Invalid taxonomy data' })
  @ApiResponse({ status: 409, description: 'Taxonomy already exists' })
  async createTaxonomy(
    @Body() createTaxonomyDto: CreateTaxonomyDto,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<TaxonomyResponse>> {
    const taxonomy = await this.taxonomyService.createTaxonomy(
      tenant.id,
      createTaxonomyDto,
      user.id
    );

    return {
      success: true,
      data: taxonomy,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  // Registry API: GET /v1/taxonomy/{id}
  @Get(':id')
  @ApiOperation({ 
    summary: 'Get taxonomy by ID',
    description: 'Retrieve specific taxonomy with optional category tree'
  })
  @ApiParam({ name: 'id', description: 'Taxonomy ID', type: 'string' })
  @ApiQuery({ name: 'include_tree', required: false, description: 'Include category tree' })
  @ApiQuery({ name: 'max_depth', required: false, description: 'Maximum tree depth' })
  @ApiResponse({ status: 200, description: 'Taxonomy retrieved successfully', type: TaxonomyResponse })
  @ApiResponse({ status: 404, description: 'Taxonomy not found' })
  async getTaxonomy(
    @Param('id') id: string,
    @Query('include_tree') includeTree: boolean = false,
    @Query('max_depth') maxDepth: number = 5,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<TaxonomyResponse | TaxonomyTreeResponse>> {
    if (includeTree) {
      const taxonomyTree = await this.taxonomyService.getTaxonomyTree(
        tenant.id,
        id,
        maxDepth
      );
      return {
        success: true,
        data: taxonomyTree,
        metadata: {
          request_id: user.correlationId,
          timestamp: new Date().toISOString(),
        },
      };
    }

    const taxonomy = await this.taxonomyService.getTaxonomy(tenant.id, id);
    
    return {
      success: true,
      data: taxonomy,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  // Registry API: PUT /v1/taxonomy/{id}
  @Put(':id')
  @ApiOperation({ 
    summary: 'Update taxonomy',
    description: 'Update existing taxonomy properties'
  })
  @ApiParam({ name: 'id', description: 'Taxonomy ID', type: 'string' })
  @ApiResponse({ status: 200, description: 'Taxonomy updated successfully', type: TaxonomyResponse })
  @ApiResponse({ status: 404, description: 'Taxonomy not found' })
  @ApiResponse({ status: 409, description: 'Update conflict' })
  async updateTaxonomy(
    @Param('id') id: string,
    @Body() updateTaxonomyDto: UpdateTaxonomyDto,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<TaxonomyResponse>> {
    const taxonomy = await this.taxonomyService.updateTaxonomy(
      tenant.id,
      id,
      updateTaxonomyDto,
      user.id
    );

    return {
      success: true,
      data: taxonomy,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  // Registry API: DELETE /v1/taxonomy/{id}
  @Delete(':id')
  @ApiOperation({ 
    summary: 'Delete taxonomy',
    description: 'Soft delete taxonomy and cascade to categories'
  })
  @ApiParam({ name: 'id', description: 'Taxonomy ID', type: 'string' })
  @ApiQuery({ name: 'cascade', required: false, description: 'Cascade delete to categories' })
  @ApiResponse({ status: 200, description: 'Taxonomy deleted successfully' })
  @ApiResponse({ status: 404, description: 'Taxonomy not found' })
  async deleteTaxonomy(
    @Param('id') id: string,
    @Query('cascade') cascade: boolean = true,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<void>> {
    await this.taxonomyService.deleteTaxonomy(tenant.id, id, cascade, user.id);

    return {
      success: true,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  // Registry API: POST /v1/taxonomy/tag
  @Post('tag')
  @ApiOperation({ 
    summary: 'Create taxonomy tag',
    description: 'Create or assign tags to entities for flexible classification'
  })
  @ApiResponse({ status: 201, description: 'Tag created successfully', type: ClassificationResponse })
  @ApiResponse({ status: 400, description: 'Invalid tag data' })
  async createTag(
    @Body() createTagDto: CreateTagDto,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<ClassificationResponse>> {
    const classification = await this.classificationService.createClassification(
      tenant.id,
      {
        entity_type: createTagDto.entity_type,
        entity_id: createTagDto.entity_id,
        category_ids: createTagDto.category_ids,
        use_ai: false,
        context: createTagDto.context || {},
      },
      user.id
    );

    return {
      success: true,
      data: classification,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  // Registry API: GET /v1/taxonomy/search
  @Get('search')
  @ApiOperation({ 
    summary: 'Search taxonomies and categories',
    description: 'Full-text search across taxonomy hierarchy with faceted results'
  })
  @ApiQuery({ name: 'query', required: true, description: 'Search query' })
  @ApiQuery({ name: 'namespace', required: false, description: 'Filter by namespace' })
  @ApiQuery({ name: 'entity_type', required: false, description: 'Filter by entity type' })
  @ApiQuery({ name: 'limit', required: false, description: 'Result limit' })
  @ApiQuery({ name: 'offset', required: false, description: 'Result offset' })
  @ApiResponse({ status: 200, description: 'Search completed successfully' })
  async searchTaxonomies(
    @Query(new ValidationPipe({ transform: true })) searchDto: SearchTaxonomyDto,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<any>> {
    const results = await this.taxonomyService.searchTaxonomies(
      tenant.id,
      searchDto
    );

    return {
      success: true,
      data: results,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
        total_count: results.total,
        pagination: {
          page: Math.floor(searchDto.offset / searchDto.limit) + 1,
          limit: searchDto.limit,
          total_pages: Math.ceil(results.total / searchDto.limit),
          has_next_page: (searchDto.offset + searchDto.limit) < results.total,
          has_previous_page: searchDto.offset > 0,
        },
      },
    };
  }

  // Additional endpoint for AI-powered classification
  @Post('classify')
  @ApiOperation({ 
    summary: 'AI-powered entity classification',
    description: 'Automatically classify entities using AI with confidence scoring'
  })
  @ApiResponse({ status: 201, description: 'Entity classified successfully', type: [ClassificationResponse] })
  @ApiResponse({ status: 400, description: 'Invalid classification data' })
  async classifyEntity(
    @Body() classifyDto: ClassifyEntityDto,
    @CurrentTenant() tenant: TenantContext,
    @CurrentUser() user: UserContext,
  ): Promise<StandardResponse<ClassificationResponse[]>> {
    const classifications = await this.classificationService.classifyEntity(
      tenant.id,
      classifyDto,
      user.id
    );

    return {
      success: true,
      data: classifications,
      metadata: {
        request_id: user.correlationId,
        timestamp: new Date().toISOString(),
        total_count: classifications.length,
      },
    };
  }
}

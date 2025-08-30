/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Taxonomy Service - Core business logic
 * Service: taxonomy (3201)
 */

import { Injectable, NotFoundException, ConflictException, Logger } from '@nestjs/common';
import { TaxonomyRepository } from '../repositories/taxonomy.repository';
import { CategoryRepository } from '../../category/repositories/category.repository';
import { AuditAdapter } from '../../../common/adapters/audit.adapter';
import { AuthAdapter } from '../../../common/adapters/auth.adapter';
import { MasterdataAdapter } from '../../../common/adapters/masterdata.adapter';
import { CreateTaxonomyDto } from '../dto/create-taxonomy.dto';
import { UpdateTaxonomyDto } from '../dto/update-taxonomy.dto';
import { SearchTaxonomyDto } from '../dto/search-taxonomy.dto';
import { TaxonomyResponse } from '../dto/taxonomy-response.dto';
import { TaxonomyTreeResponse } from '../dto/taxonomy-tree-response.dto';
import { TaxonomyEntity } from '../../../../../contracts/types/database.types';
import { TaxonomyStatus } from '../../../common/enums/taxonomy.enum';

@Injectable()
export class TaxonomyService {
  private readonly logger = new Logger(TaxonomyService.name);

  constructor(
    private readonly taxonomyRepository: TaxonomyRepository,
    private readonly categoryRepository: CategoryRepository,
    private readonly auditAdapter: AuditAdapter,
    private readonly authAdapter: AuthAdapter,
    private readonly masterdataAdapter: MasterdataAdapter,
  ) {}

  async createTaxonomy(
    tenantId: string,
    createDto: CreateTaxonomyDto,
    userId: string,
  ): Promise<TaxonomyResponse> {
    this.logger.log(`Creating taxonomy: ${createDto.name} for tenant: ${tenantId}`);

    // Validate namespace exists (Golden Rule #3: Internal APIs via api-gateway:3000)
    const namespaceValid = await this.masterdataAdapter.validateNamespace(createDto.namespace);
    if (!namespaceValid) {
      throw new ConflictException(`Invalid namespace: ${createDto.namespace}`);
    }

    // Check if taxonomy already exists for this namespace + entity_type
    const existingTaxonomy = await this.taxonomyRepository.findByNamespaceAndEntity(
      tenantId,
      createDto.namespace,
      createDto.entity_type
    );

    if (existingTaxonomy) {
      throw new ConflictException(
        `Taxonomy already exists for ${createDto.namespace}.${createDto.entity_type}`
      );
    }

    // Create taxonomy entity
    const taxonomyData: Partial<TaxonomyEntity> = {
      tenantId: tenantId,
      namespace: createDto.namespace,
      entityType: createDto.entity_type,
      name: createDto.name,
      description: createDto.description,
      status: this.mapTaxonomyStatus(createDto.status),
      metadata: createDto.metadata || {},
      createdBy: userId,
      updatedBy: userId,
    };

    const createdTaxonomy = await this.taxonomyRepository.create(taxonomyData);

    // Convert to response DTO
    return this.toTaxonomyResponse(createdTaxonomy);
  }

  async getTaxonomy(tenantId: string, taxonomyId: string): Promise<TaxonomyResponse> {
    const taxonomy = await this.taxonomyRepository.findById(tenantId, taxonomyId);
    
    if (!taxonomy) {
      throw new NotFoundException(`Taxonomy not found: ${taxonomyId}`);
    }

    return this.toTaxonomyResponse(taxonomy);
  }

  async getTaxonomyTree(
    tenantId: string,
    taxonomyId: string,
    maxDepth: number = 5,
  ): Promise<TaxonomyTreeResponse> {
    const taxonomy = await this.getTaxonomy(tenantId, taxonomyId);
    
    // Get hierarchical category tree
    const categoryTree = await this.categoryRepository.getCategoryTree(
      tenantId,
      taxonomyId,
      maxDepth
    );

    // Calculate tree statistics
    const treeStats = this.calculateTreeStats(categoryTree);

    return {
      ...taxonomy,
      tree: categoryTree,
      max_depth: maxDepth,
      tree_stats: treeStats,
    };
  }

  async updateTaxonomy(
    tenantId: string,
    taxonomyId: string,
    updateDto: UpdateTaxonomyDto,
    userId: string,
  ): Promise<TaxonomyResponse> {
    const existingTaxonomy = await this.taxonomyRepository.findById(tenantId, taxonomyId);
    
    if (!existingTaxonomy) {
      throw new NotFoundException(`Taxonomy not found: ${taxonomyId}`);
    }

    // Prepare update data
    const updateData: Partial<TaxonomyEntity> = {
      ...updateDto,
      status: updateDto.status ? this.mapTaxonomyStatus(updateDto.status) : undefined,
      updatedBy: userId,
    };

    const updatedTaxonomy = await this.taxonomyRepository.update(
      tenantId,
      taxonomyId,
      updateData
    );

    return this.toTaxonomyResponse(updatedTaxonomy);
  }

  async deleteTaxonomy(
    tenantId: string,
    taxonomyId: string,
    cascade: boolean,
    userId: string,
  ): Promise<void> {
    const taxonomy = await this.taxonomyRepository.findById(tenantId, taxonomyId);
    
    if (!taxonomy) {
      throw new NotFoundException(`Taxonomy not found: ${taxonomyId}`);
    }

    if (cascade) {
      // Get all categories in this taxonomy
      const categories = await this.categoryRepository.findByTaxonomy(tenantId, taxonomyId);
      
      // Soft delete all categories first
      await this.categoryRepository.deleteBulk(
        tenantId,
        categories.map(cat => cat.id),
        userId
      );
    }

    // Soft delete taxonomy
    await this.taxonomyRepository.delete(tenantId, taxonomyId, userId);
  }

  async searchTaxonomies(
    tenantId: string,
    searchDto: SearchTaxonomyDto,
  ): Promise<{ taxonomies: TaxonomyResponse[]; total: number }> {
    const { taxonomies, total } = await this.taxonomyRepository.searchTaxonomies(
      tenantId,
      searchDto.query,
      {
        namespace: searchDto.namespace,
        entity_type: searchDto.entity_type,
        limit: searchDto.limit,
        offset: searchDto.offset,
      }
    );

    return {
      taxonomies: taxonomies.map(taxonomy => this.toTaxonomyResponse(taxonomy)),
      total,
    };
  }

  private toTaxonomyResponse(taxonomy: TaxonomyEntity): TaxonomyResponse {
    return {
      id: taxonomy.id,
      tenant_id: taxonomy.tenantId,
      namespace: taxonomy.namespace,
      entity_type: taxonomy.entityType,
      name: taxonomy.name,
      description: taxonomy.description,
      status: taxonomy.status as TaxonomyStatus,
      metadata: taxonomy.metadata as Record<string, any>,
      version: taxonomy.version,
      created_at: taxonomy.createdAt.toISOString(),
      updated_at: taxonomy.updatedAt.toISOString(),
      created_by: taxonomy.createdBy,
      updated_by: taxonomy.updatedBy,
    };
  }

  private calculateTreeStats(tree: any[]): any {
    let totalNodes = 0;
    let leafNodes = 0;
    let maxDepth = 0;
    let depthSum = 0;

    const traverse = (nodes: any[], currentDepth: number = 0) => {
      for (const node of nodes) {
        totalNodes++;
        depthSum += currentDepth;
        maxDepth = Math.max(maxDepth, currentDepth);
        
        if (!node.children || node.children.length === 0) {
          leafNodes++;
        } else {
          traverse(node.children, currentDepth + 1);
        }
      }
    };

    traverse(tree);

    return {
      total_nodes: totalNodes,
      leaf_nodes: leafNodes,
      max_depth: maxDepth,
      avg_depth: totalNodes > 0 ? Math.round((depthSum / totalNodes) * 100) / 100 : 0,
    };
  }

  private mapTaxonomyStatus(status?: TaxonomyStatus): 'DRAFT' | 'ACTIVE' | 'DEPRECATED' | 'ARCHIVED' {
    if (!status) return 'DRAFT';
    
    switch (status) {
      case TaxonomyStatus.DRAFT:
        return 'DRAFT';
      case TaxonomyStatus.ACTIVE:
        return 'ACTIVE';
      case TaxonomyStatus.DEPRECATED:
        return 'DEPRECATED';
      case TaxonomyStatus.ARCHIVED:
        return 'ARCHIVED';
      default:
        return 'DRAFT';
    }
  }
}

/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Category Service - Hierarchical category management
 * Service: taxonomy (3201)
 */

import { Injectable, NotFoundException, ConflictException, BadRequestException, Logger } from '@nestjs/common';
import { CategoryRepository } from '../repositories/category.repository';
import { TaxonomyRepository } from '../../taxonomy/repositories/taxonomy.repository';
import { CategoryResponse } from '../dto/category-response.dto';
import { CategoryEntity } from '../../../../../contracts/types/database.types';
import { CategoryDetail } from '../../../../../contracts/types/api.types';

@Injectable()
export class CategoryService {
  private readonly logger = new Logger(CategoryService.name);

  constructor(
    private readonly categoryRepository: CategoryRepository,
    private readonly taxonomyRepository: TaxonomyRepository,
  ) {}

  async getCategories(
    tenantId: string,
    namespace: string,
    entityType: string,
    options: {
      parent_id?: string;
      level?: number;
      include_counts?: boolean;
    } = {}
  ): Promise<CategoryResponse[]> {
    // Get taxonomy for the namespace + entity type
    const taxonomy = await this.taxonomyRepository.findByNamespaceAndEntity(
      tenantId,
      namespace,
      entityType
    );

    if (!taxonomy) {
      throw new NotFoundException(`No taxonomy found for ${namespace}.${entityType}`);
    }

    // Get categories with optional filters
    const categories = await this.categoryRepository.findByTaxonomy(
      tenantId,
      taxonomy.id,
      {
        parent_id: options.parent_id,
        level: options.level,
        include_deleted: false,
      }
    );

    // Include usage counts if requested
    let categoriesWithCounts = categories;
    if (options.include_counts) {
      categoriesWithCounts = await this.categoryRepository.addUsageCounts(
        tenantId,
        categories
      );
    }

    return categoriesWithCounts.map(category => this.toCategoryResponse(category));
  }

  async createCategory(
    tenantId: string,
    taxonomyId: string,
    createData: any,
    userId: string,
  ): Promise<CategoryResponse> {
    // Validate taxonomy exists
    const taxonomy = await this.taxonomyRepository.findById(tenantId, taxonomyId);
    if (!taxonomy) {
      throw new NotFoundException(`Taxonomy not found: ${taxonomyId}`);
    }

    // Validate parent category if specified
    let parentCategory = null;
    if (createData.parent_id) {
      parentCategory = await this.categoryRepository.findById(tenantId, createData.parent_id);
      if (!parentCategory) {
        throw new NotFoundException(`Parent category not found: ${createData.parent_id}`);
      }
      if (parentCategory.taxonomy_id !== taxonomyId) {
        throw new BadRequestException('Parent category must belong to the same taxonomy');
      }
    }

    // Generate slug from name
    const slug = await this.generateUniqueSlug(tenantId, createData.name, taxonomyId);

    // Calculate hierarchy level and path
    const level = parentCategory ? parentCategory.level + 1 : 0;
    const path = parentCategory 
      ? `${parentCategory.path}.${slug}`
      : slug;

    // Create category entity
    const categoryData: Partial<CategoryEntity> = {
      tenantId: tenantId,
      taxonomyId: taxonomyId,
      parentId: createData.parent_id,
      name: createData.name,
      slug,
      description: createData.description,
      level,
      path,
      sortOrder: createData.sortOrder || 0,
      isLeaf: true, // Will be updated if children are added
      metadata: createData.metadata || {},
      iconUrl: createData.iconUrl,
      color: createData.color,
      synonyms: createData.synonyms || [],
      aiGenerated: createData.aiGenerated || false,
      confidenceScore: createData.confidenceScore,
      createdBy: userId,
      updatedBy: userId,
    };

    const createdCategory = await this.categoryRepository.create(categoryData);

    // Update parent category isLeaf status if this is a child
    if (parentCategory && parentCategory.isLeaf) {
      await this.categoryRepository.update(
        tenantId,
        parentCategory.id,
        { isLeaf: false, updatedBy: userId }
      );
    }

    return this.toCategoryResponse(createdCategory);
  }

  async updateCategory(
    tenantId: string,
    categoryId: string,
    updateData: any,
    userId: string,
  ): Promise<CategoryResponse> {
    const existingCategory = await this.categoryRepository.findById(tenantId, categoryId);
    
    if (!existingCategory) {
      throw new NotFoundException(`Category not found: ${categoryId}`);
    }

    // Update slug if name changed
    let updatePayload: any = { ...updateData, updatedBy: userId };
    
    if (updateData.name && updateData.name !== existingCategory.name) {
      updatePayload.slug = await this.generateUniqueSlug(
        tenantId,
        updateData.name,
        existingCategory.taxonomyId,
        categoryId
      );
    }

    const updatedCategory = await this.categoryRepository.update(
      tenantId,
      categoryId,
      updatePayload
    );

    return this.toCategoryResponse(updatedCategory);
  }

  async deleteCategory(
    tenantId: string,
    categoryId: string,
    userId: string,
  ): Promise<void> {
    const category = await this.categoryRepository.findById(tenantId, categoryId);
    
    if (!category) {
      throw new NotFoundException(`Category not found: ${categoryId}`);
    }

    // Check if category has children
    const childCount = await this.categoryRepository.countChildren(tenantId, categoryId);
    if (childCount > 0) {
      throw new ConflictException('Cannot delete category with child categories');
    }

    // Check if category is in use
    const usageCount = await this.categoryRepository.getUsageCount(tenantId, categoryId);
    if (usageCount > 0) {
      throw new ConflictException(`Category is in use (${usageCount} classifications)`);
    }

    // Soft delete category
    await this.categoryRepository.delete(tenantId, categoryId, userId);

    // Update parent isLeaf status if needed
    if (category.parentId) {
      const siblingCount = await this.categoryRepository.countChildren(tenantId, category.parentId);
      if (siblingCount === 0) {
        await this.categoryRepository.update(
          tenantId,
          category.parentId,
          { isLeaf: true, updatedBy: userId }
        );
      }
    }
  }

  private async generateUniqueSlug(
    tenantId: string,
    name: string,
    taxonomyId: string,
    excludeId?: string,
  ): Promise<string> {
    let baseSlug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    let slug = baseSlug;
    let counter = 1;

    while (await this.categoryRepository.slugExists(tenantId, taxonomyId, slug, excludeId)) {
      slug = `${baseSlug}-${counter}`;
      counter++;
    }

    return slug;
  }

  private toCategoryResponse(category: CategoryEntity): CategoryResponse {
    return {
      id: category.id,
      tenant_id: category.tenantId,
      taxonomy_id: category.taxonomyId,
      parent_id: category.parentId,
      name: category.name,
      slug: category.slug,
      description: category.description,
      level: category.level,
      path: category.path,
      sort_order: category.sortOrder,
      is_leaf: category.isLeaf,
      metadata: category.metadata as Record<string, any>,
      icon_url: category.iconUrl,
      color: category.color,
      synonyms: category.synonyms,
      ai_generated: category.aiGenerated,
      confidence_score: category.confidenceScore ? parseFloat(category.confidenceScore.toString()) : undefined,
      created_at: category.createdAt.toISOString(),
      updated_at: category.updatedAt.toISOString(),
    };
  }
}

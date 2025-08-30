/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Category Repository - Hierarchical category data operations
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { CategoryEntity } from '../../../../../contracts/types/database.types';
import { Prisma } from '@prisma/client';

@Injectable()
export class CategoryRepository {
  private readonly logger = new Logger(CategoryRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(data: Partial<CategoryEntity>): Promise<CategoryEntity> {
    return this.prisma.category.create({
      data: {
        id: data.id || undefined,
        tenantId: data.tenantId!,
        taxonomyId: data.taxonomyId!,
        parentId: data.parentId,
        name: data.name!,
        slug: data.slug!,
        description: data.description,
        level: data.level!,
        path: data.path!,
        sortOrder: data.sortOrder!,
        isLeaf: data.isLeaf!,
        metadata: data.metadata || {},
        iconUrl: data.iconUrl,
        color: data.color,
        synonyms: data.synonyms || [],
        aiGenerated: data.aiGenerated || false,
        confidenceScore: data.confidenceScore,
        createdBy: data.createdBy,
        updatedBy: data.updatedBy,
      },
    }) as Promise<CategoryEntity>;
  }

  async findById(tenantId: string, id: string): Promise<CategoryEntity | null> {
    return this.prisma.category.findFirst({
      where: {
        id,
        tenantId: tenantId,
        deletedAt: null,
      },
    }) as Promise<CategoryEntity | null>;
  }

  async findByTaxonomy(
    tenantId: string,
    taxonomyId: string,
    options: {
      parent_id?: string;
      level?: number;
      include_deleted?: boolean;
    } = {},
  ): Promise<CategoryEntity[]> {
    const whereConditions: Prisma.CategoryWhereInput = {
      tenantId: tenantId,
      taxonomyId: taxonomyId,
    };

    if (!options.include_deleted) {
      whereConditions.deletedAt = null;
    }

    if (options.parent_id !== undefined) {
      whereConditions.parentId = options.parent_id;
    }

    if (options.level !== undefined) {
      whereConditions.level = options.level;
    }

    return this.prisma.category.findMany({
      where: whereConditions,
      orderBy: [
        { level: 'asc' },
        { sortOrder: 'asc' },
        { name: 'asc' },
      ],
    }) as Promise<CategoryEntity[]>;
  }

  async getCategoryTree(
    tenantId: string,
    taxonomyId: string,
    maxDepth: number,
  ): Promise<any[]> {
    // Use recursive CTE to build tree structure
    const treeQuery = `
      WITH RECURSIVE category_tree AS (
        -- Base case: root categories
        SELECT 
          id, name, slug, level, path, sort_order, metadata, 
          icon_url, color, parent_id, 0 as depth
        FROM categories 
        WHERE tenant_id = $1 
          AND taxonomy_id = $2 
          AND parent_id IS NULL 
          AND deleted_at IS NULL
        
        UNION ALL
        
        -- Recursive case: child categories
        SELECT 
          c.id, c.name, c.slug, c.level, c.path, c.sort_order, c.metadata,
          c.icon_url, c.color, c.parent_id, ct.depth + 1
        FROM categories c
        INNER JOIN category_tree ct ON c.parent_id = ct.id
        WHERE c.tenant_id = $1 
          AND c.deleted_at IS NULL 
          AND ct.depth < $3
      )
      SELECT * FROM category_tree 
      ORDER BY level, sort_order, name;
    `;

    const flatTree = await this.prisma.$queryRaw`${treeQuery}` as any[];

    // Convert flat tree to nested structure
    return this.buildNestedTree(flatTree);
  }

  private buildNestedTree(flatTree: any[]): any[] {
    const nodeMap = new Map();
    const roots: any[] = [];

    // First pass: create all nodes
    for (const item of flatTree) {
      const node = {
        ...item,
        children: [],
      };
      nodeMap.set(item.id, node);
    }

    // Second pass: build parent-child relationships
    for (const item of flatTree) {
      const node = nodeMap.get(item.id);
      if (item.parent_id) {
        const parent = nodeMap.get(item.parent_id);
        if (parent) {
          parent.children.push(node);
        }
      } else {
        roots.push(node);
      }
    }

    return roots;
  }

  async update(
    tenantId: string,
    id: string,
    data: Partial<CategoryEntity>,
  ): Promise<CategoryEntity> {
    return this.prisma.category.update({
      where: {
        id,
        tenantId: tenantId,
        deletedAt: null,
      },
      data: {
        ...data,
        updatedAt: new Date(),
        version: {
          increment: 1,
        },
      },
    }) as Promise<CategoryEntity>;
  }

  async delete(tenantId: string, id: string, userId: string): Promise<void> {
    await this.prisma.category.update({
      where: {
        id,
        tenantId: tenantId,
      },
      data: {
        deletedAt: new Date(),
        updatedAt: new Date(),
        updatedBy: userId,
        version: {
          increment: 1,
        },
      },
    });
  }

  async slugExists(
    tenantId: string,
    taxonomyId: string,
    slug: string,
    excludeId?: string,
  ): Promise<boolean> {
    const whereConditions: Prisma.CategoryWhereInput = {
      tenantId: tenantId,
      taxonomyId: taxonomyId,
      slug,
      deletedAt: null,
    };

    if (excludeId) {
      whereConditions.id = { not: excludeId };
    }

    const count = await this.prisma.category.count({
      where: whereConditions,
    });

    return count > 0;
  }

  async countChildren(tenantId: string, parentId: string): Promise<number> {
    return this.prisma.category.count({
      where: {
        tenantId: tenantId,
        parentId: parentId,
        deletedAt: null,
      },
    });
  }

  async getUsageCount(tenantId: string, categoryId: string): Promise<number> {
    return this.prisma.classification.count({
      where: {
        tenantId: tenantId,
        categoryId: categoryId,
        deletedAt: null,
        status: 'CONFIRMED',
      },
    });
  }

  async addUsageCounts(
    tenantId: string,
    categories: CategoryEntity[],
  ): Promise<CategoryEntity[]> {
    const categoryIds = categories.map(cat => cat.id);
    
    const usageCounts = await this.prisma.classification.groupBy({
      by: ['categoryId'],
      where: {
        tenantId: tenantId,
        categoryId: { in: categoryIds },
        deletedAt: null,
        status: 'CONFIRMED',
      },
      _count: {
        id: true,
      },
    });

    const countMap = new Map(
      usageCounts.map(item => [item.categoryId, item._count.id])
    );

    // Add usage counts to categories
    return categories.map(category => ({
      ...category,
      usage_count: countMap.get(category.id) || 0,
    }));
  }

  async deleteBulk(tenantId: string, categoryIds: string[], userId: string): Promise<void> {
    await this.prisma.category.updateMany({
      where: {
        id: { in: categoryIds },
        tenantId: tenantId,
      },
      data: {
        deletedAt: new Date(),
        updatedAt: new Date(),
        updatedBy: userId,
      },
    });
  }
}

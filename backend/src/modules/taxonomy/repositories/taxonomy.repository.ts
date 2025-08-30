/**
 * Copyright (c) 2025 Eventful    return this.prisma.taxonomy.findUnique({
      where: {
        id,
        tenantId: tenantId,
        deletedAt: null,
      }, Marketing Services, India
 * Taxonomy Repository - Database operations
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { TaxonomyEntity } from '../../../../../contracts/types/database.types';
import { Prisma } from '@prisma/client';

@Injectable()
export class TaxonomyRepository {
  private readonly logger = new Logger(TaxonomyRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(data: Partial<TaxonomyEntity>): Promise<TaxonomyEntity> {
    return this.prisma.taxonomy.create({
      data: {
        id: data.id || undefined,
        tenantId: data.tenantId!,
        namespace: data.namespace!,
        entityType: data.entityType!,
        name: data.name!,
        description: data.description,
        status: data.status!,
        metadata: data.metadata || {},
        createdBy: data.createdBy,
        updatedBy: data.updatedBy,
      },
    }) as Promise<TaxonomyEntity>;
  }

  async findById(tenantId: string, id: string): Promise<TaxonomyEntity | null> {
    return this.prisma.taxonomy.findFirst({
      where: {
        id,
        tenantId: tenantId,
        deletedAt: null,
      },
    }) as Promise<TaxonomyEntity | null>;
  }

  async findByNamespaceAndEntity(
    tenantId: string,
    namespace: string,
    entityType: string,
  ): Promise<TaxonomyEntity | null> {
    return this.prisma.taxonomy.findFirst({
      where: {
        tenantId: tenantId,
        namespace,
        entityType: entityType,
        deletedAt: null,
      },
    }) as Promise<TaxonomyEntity | null>;
  }

  async update(
    tenantId: string,
    id: string,
    data: Partial<TaxonomyEntity>,
  ): Promise<TaxonomyEntity> {
    return this.prisma.taxonomy.update({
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
    }) as Promise<TaxonomyEntity>;
  }

  async delete(tenantId: string, id: string, userId: string): Promise<void> {
    await this.prisma.taxonomy.update({
      where: {
        id,
        tenantId: tenantId,
      },
      data: {
        deletedAt: new Date(),
        updatedAt: new Date(),
        version: {
          increment: 1,
        },
      },
    });
  }

  async searchTaxonomies(
    tenantId: string,
    query: string,
    options: {
      namespace?: string;
      entity_type?: string;
      limit: number;
      offset: number;
    },
  ): Promise<{ taxonomies: TaxonomyEntity[]; total: number }> {
    const whereConditions: Prisma.TaxonomyWhereInput = {
      tenantId: tenantId,
      deletedAt: null,
      AND: [
        {
          OR: [
            { name: { contains: query, mode: 'insensitive' } },
            { description: { contains: query, mode: 'insensitive' } },
          ],
        },
      ],
    };

    if (options.namespace) {
      whereConditions.namespace = options.namespace;
    }

    if (options.entity_type) {
      whereConditions.entityType = options.entity_type;
    }

    const [taxonomies, total] = await Promise.all([
      this.prisma.taxonomy.findMany({
        where: whereConditions,
        orderBy: [
          { name: 'asc' },
        ],
        skip: options.offset,
        take: options.limit,
      }),
      this.prisma.taxonomy.count({
        where: whereConditions,
      }),
    ]);

    return {
      taxonomies: taxonomies as TaxonomyEntity[],
      total,
    };
  }

  async findAll(tenantId: string): Promise<TaxonomyEntity[]> {
    return this.prisma.taxonomy.findMany({
      where: {
        tenantId: tenantId,
        deletedAt: null,
      },
      orderBy: [
        { namespace: 'asc' },
        { entityType: 'asc' },
        { name: 'asc' },
      ],
    }) as Promise<TaxonomyEntity[]>;
  }
}

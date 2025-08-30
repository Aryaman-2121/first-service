/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Namespace Repository - Namespace data operations
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { NamespaceEntity } from '../../../../../contracts/types/database.types';

@Injectable()
export class NamespaceRepository {
  private readonly logger = new Logger(NamespaceRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<NamespaceEntity[]> {
    const namespaces = await this.prisma.namespace.findMany({
      orderBy: {
        name: 'asc',
      },
    });
    
    return namespaces.map(ns => ({
      ...ns,
      type: ns.type.toLowerCase() as "core" | "app" | "system" | "tenant" | "marketplace",
      metadata: ns.metadata as Record<string, any>
    }));
  }

  async findByName(name: string): Promise<NamespaceEntity | null> {
    const namespace = await this.prisma.namespace.findUnique({
      where: { name },
    });
    
    if (!namespace) return null;
    
    return {
      ...namespace,
      type: namespace.type.toLowerCase() as "core" | "app" | "system" | "tenant" | "marketplace",
      metadata: namespace.metadata as Record<string, any>
    };
  }

  async countTaxonomies(namespaceName: string): Promise<number> {
    return this.prisma.taxonomy.count({
      where: {
        namespace: namespaceName,
        deletedAt: null,
      },
    });
  }

  async countCategories(namespaceName: string): Promise<number> {
    return this.prisma.$queryRaw`
      SELECT COUNT(c.id)::int as count
      FROM categories c
      INNER JOIN taxonomies t ON c.taxonomy_id = t.id
      WHERE t.namespace = ${namespaceName}
        AND c.deleted_at IS NULL
        AND t.deleted_at IS NULL;
    ` as Promise<number>;
  }

  async countClassifications(namespaceName: string): Promise<number> {
    return this.prisma.$queryRaw`
      SELECT COUNT(cl.id)::int as count
      FROM classifications cl
      INNER JOIN categories c ON cl.category_id = c.id
      INNER JOIN taxonomies t ON c.taxonomy_id = t.id
      WHERE t.namespace = ${namespaceName}
        AND cl.deleted_at IS NULL
        AND c.deleted_at IS NULL
        AND t.deleted_at IS NULL;
    ` as Promise<number>;
  }

  async getLastActivity(namespaceName: string): Promise<Date | null> {
    const result = await this.prisma.$queryRaw`
      SELECT MAX(updated_at) as last_activity
      FROM (
        SELECT updated_at FROM taxonomies WHERE namespace = ${namespaceName} AND deleted_at IS NULL
        UNION ALL
        SELECT c.updated_at FROM categories c
        INNER JOIN taxonomies t ON c.taxonomy_id = t.id
        WHERE t.namespace = ${namespaceName} AND c.deleted_at IS NULL AND t.deleted_at IS NULL
        UNION ALL
        SELECT cl.updated_at FROM classifications cl
        INNER JOIN categories c ON cl.category_id = c.id
        INNER JOIN taxonomies t ON c.taxonomy_id = t.id
        WHERE t.namespace = ${namespaceName} AND cl.deleted_at IS NULL AND c.deleted_at IS NULL AND t.deleted_at IS NULL
      ) activities;
    ` as any[];

    return result[0]?.last_activity || null;
  }
}

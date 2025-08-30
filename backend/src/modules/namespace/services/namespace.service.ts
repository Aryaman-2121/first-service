/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Namespace Service - Namespace management and validation
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { NamespaceRepository } from '../repositories/namespace.repository';
import { NamespaceEntity } from '../../../database/entities/namespace.entity';
import { NamespaceType } from '../../../common/enums/taxonomy.enum';

@Injectable()
export class NamespaceService {
  private readonly logger = new Logger(NamespaceService.name);

  constructor(private readonly namespaceRepository: NamespaceRepository) {}

  async getNamespaces(includeStatistics: boolean = false): Promise<any[]> {
    const namespaces = await this.namespaceRepository.findAll();

    if (includeStatistics) {
      // Add taxonomy and category counts
      return Promise.all(
        namespaces.map(async (namespace) => ({
          ...namespace,
          statistics: await this.getNamespaceStatistics(namespace.name),
        }))
      );
    }

    return namespaces;
  }

  async validateNamespace(name: string): Promise<boolean> {
    const namespace = await this.namespaceRepository.findByName(name);
    return namespace !== null && namespace.editable;
  }

  async getNamespaceStatistics(namespaceName: string): Promise<any> {
    return {
      taxonomy_count: await this.namespaceRepository.countTaxonomies(namespaceName),
      category_count: await this.namespaceRepository.countCategories(namespaceName),
      classification_count: await this.namespaceRepository.countClassifications(namespaceName),
      last_updated: await this.namespaceRepository.getLastActivity(namespaceName),
    };
  }

  private toNamespaceResponse(namespace: NamespaceEntity): any {
    return {
      name: namespace.name,
      description: namespace.description,
      type: namespace.type,
      editable: namespace.editable,
      metadata: namespace.metadata,
      created_at: namespace.created_at.toISOString(),
      updated_at: namespace.updated_at.toISOString(),
    };
  }
}

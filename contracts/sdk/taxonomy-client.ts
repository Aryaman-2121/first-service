/**
 * Taxonomy Service SDK Client
 * Type-safe client for consuming taxonomy APIs
 */

import { AxiosInstance, AxiosResponse } from 'axios';
import {
  ITaxonomy, ICategory, IClassification, INamespace,
  StandardResponse, ClassificationResult, ClassificationSuggestion,
  TaxonomyTree, BulkClassificationResult
} from '../types/taxonomy-interfaces';
import {
  CreateTaxonomyDto, CreateCategoryDto, UpdateCategoryDto,
  ClassifyEntityDto, BulkClassifyDto, UpdateClassificationsDto,
  SearchCategoriesDto, GetTaxonomyTreeDto
} from '../validation/taxonomy-validation';

export class TaxonomyClient {
  private readonly baseUrl: string;
  private readonly httpClient: AxiosInstance;

  constructor(
    baseUrl: string = 'https://api.eventzr.com/v1/taxonomy',
    httpClient: AxiosInstance
  ) {
    this.baseUrl = baseUrl;
    this.httpClient = httpClient;
  }

  // Health Check
  async getHealth(): Promise<AxiosResponse<any>> {
    return this.httpClient.get(`${this.baseUrl}/health`);
  }

  // Namespace Operations
  async listNamespaces(includeeCounts: boolean = false): Promise<StandardResponse<INamespace[]>> {
    const response = await this.httpClient.get(`${this.baseUrl}/namespaces`, {
      params: { include_counts: includeeCounts }
    });
    return response.data;
  }

  // Taxonomy Operations
  async getTaxonomy(namespace: string, entityType: string): Promise<StandardResponse<ITaxonomy>> {
    const response = await this.httpClient.get(`${this.baseUrl}/namespaces/${namespace}/taxonomies`, {
      params: { entity_type: entityType }
    });
    return response.data;
  }

  async listTaxonomies(namespace: string, status: string = 'active'): Promise<StandardResponse<ITaxonomy[]>> {
    const response = await this.httpClient.get(`${this.baseUrl}/namespaces/${namespace}/taxonomies`, {
      params: { status }
    });
    return response.data;
  }

  async createTaxonomy(data: CreateTaxonomyDto): Promise<StandardResponse<ITaxonomy>> {
    const response = await this.httpClient.post(`${this.baseUrl}/admin/taxonomies`, data);
    return response.data;
  }

  // Category Operations  
  async getCategory(id: string, options?: { include_children?: boolean; include_breadcrumb?: boolean }): Promise<StandardResponse<ICategory>> {
    const response = await this.httpClient.get(`${this.baseUrl}/categories/${id}`, {
      params: options
    });
    return response.data;
  }

  async searchCategories(query: SearchCategoriesDto): Promise<StandardResponse<ICategory[]>> {
    const response = await this.httpClient.get(`${this.baseUrl}/categories`, {
      params: query
    });
    return response.data;
  }

  async createCategory(data: CreateCategoryDto): Promise<StandardResponse<ICategory>> {
    const response = await this.httpClient.post(`${this.baseUrl}/categories`, data);
    return response.data;
  }

  async updateCategory(id: string, data: UpdateCategoryDto): Promise<StandardResponse<ICategory>> {
    const response = await this.httpClient.put(`${this.baseUrl}/categories/${id}`, data);
    return response.data;
  }

  async deleteCategory(id: string): Promise<StandardResponse<void>> {
    const response = await this.httpClient.delete(`${this.baseUrl}/categories/${id}`);
    return response.data;
  }

  // Tree Operations
  async getTaxonomyTree(params: GetTaxonomyTreeDto): Promise<StandardResponse<TaxonomyTree>> {
    const response = await this.httpClient.get(
      `${this.baseUrl}/${params.namespace}/${params.entity_type}/tree`,
      {
        params: {
          max_depth: params.max_depth,
          include_counts: params.include_counts
        }
      }
    );
    return response.data;
  }

  // Classification Operations
  async classifyEntity(data: ClassifyEntityDto): Promise<StandardResponse<ClassificationResult>> {
    const response = await this.httpClient.post(`${this.baseUrl}/classify`, data);
    return response.data;
  }

  async classifyBulk(data: BulkClassifyDto): Promise<StandardResponse<BulkClassificationResult>> {
    const response = await this.httpClient.post(`${this.baseUrl}/classify/bulk`, data);
    return response.data;
  }

  async getEntityClassifications(
    entityType: string, 
    entityId: string,
    includeSuggestions: boolean = false
  ): Promise<StandardResponse<IClassification[]>> {
    const response = await this.httpClient.get(
      `${this.baseUrl}/classifications/${entityType}/${entityId}`,
      {
        params: { include_suggestions: includeSuggestions }
      }
    );
    return response.data;
  }

  async updateEntityClassifications(
    entityType: string,
    entityId: string, 
    data: UpdateClassificationsDto
  ): Promise<StandardResponse<IClassification[]>> {
    const response = await this.httpClient.put(
      `${this.baseUrl}/classifications/${entityType}/${entityId}`,
      data
    );
    return response.data;
  }

  async getClassificationSuggestions(
    entityType: string,
    entityId: string,
    limit: number = 5,
    confidenceThreshold: number = 0.7
  ): Promise<StandardResponse<ClassificationSuggestion[]>> {
    const response = await this.httpClient.get(
      `${this.baseUrl}/classifications/suggestions/${entityType}/${entityId}`,
      {
        params: { limit, confidence_threshold: confidenceThreshold }
      }
    );
    return response.data;
  }

  // Admin Operations
  async importTaxonomy(
    namespace: string,
    file: File,
    format: 'csv' | 'json' | 'xml',
    mapping?: Record<string, any>
  ): Promise<StandardResponse<any>> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('format', format);
    if (mapping) {
      formData.append('mapping', JSON.stringify(mapping));
    }

    const response = await this.httpClient.post(
      `${this.baseUrl}/admin/import/${namespace}`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }
    );
    return response.data;
  }

  async exportTaxonomy(namespace: string): Promise<AxiosResponse<Blob>> {
    return this.httpClient.get(`${this.baseUrl}/admin/export/${namespace}`, {
      responseType: 'blob'
    });
  }
}

// Factory function for creating client instances
export function createTaxonomyClient(
  config: {
    baseUrl?: string;
    apiKey?: string;
    timeout?: number;
  } = {}
): TaxonomyClient {
  const axios = require('axios').create({
    timeout: config.timeout || 30000,
    headers: {
      'Content-Type': 'application/json',
      ...(config.apiKey && { Authorization: `Bearer ${config.apiKey}` })
    }
  });

  return new TaxonomyClient(config.baseUrl, axios);
}

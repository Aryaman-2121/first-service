/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * AI Labs Service Adapter - Golden Rule #5
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class AILabsAdapter {
  private readonly logger = new Logger(AILabsAdapter.name);
  private readonly client: AxiosInstance;
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    // Golden Rule #5: AI queries via api-gateway:3000 -> ailabs:3400
    const gatewayUrl = this.configService.get('API_GATEWAY_URL', 'http://localhost:3000');
    this.baseUrl = `${gatewayUrl}/v1/ailabs`;
    
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 15000, // AI operations need more time
      headers: {
        'Content-Type': 'application/json',
        'X-Service-Name': 'taxonomy',
        'X-Service-Port': '3201',
        'X-Target-Service': 'ailabs',
        'X-Target-Port': '3400',
      },
    });
  }

  async classifyEntity(request: {
    entity_type: string;
    entity_data: Record<string, any>;
    tenant_id: string;
    max_suggestions?: number;
    confidence_threshold?: number;
  }): Promise<{
    suggestions: Array<{
      category_id: string;
      confidence: number;
      model: string;
      features: string[];
      version: string;
    }>;
  }> {
    try {
      const response = await this.client.post('/classify/entity', {
        entity_type: request.entity_type,
        entity_data: request.entity_data,
        tenant_id: request.tenant_id,
        namespace: 'eventzr.taxonomy',
        max_suggestions: request.max_suggestions || 5,
        confidence_threshold: request.confidence_threshold || 0.7,
        context: {
          service: 'taxonomy',
          operation: 'auto_classify',
        },
      });

      return response.data.success ? response.data.data : { suggestions: [] };
    } catch (error) {
      this.logger.error('AI classification failed:', error.message);
      return { suggestions: [] };
    }
  }

  async generateCategories(request: {
    taxonomy_id: string;
    tenant_id: string;
    entity_samples: Record<string, any>[];
    max_categories?: number;
  }): Promise<{
    categories: Array<{
      name: string;
      description: string;
      suggested_synonyms: string[];
      confidence: number;
      parent_suggestion?: string;
    }>;
  }> {
    try {
      const response = await this.client.post('/generate/categories', {
        taxonomy_id: request.taxonomy_id,
        tenant_id: request.tenant_id,
        entity_samples: request.entity_samples,
        max_categories: request.max_categories || 20,
        context: {
          service: 'taxonomy',
          operation: 'generate_categories',
        },
      });

      return response.data.success ? response.data.data : { categories: [] };
    } catch (error) {
      this.logger.error('AI category generation failed:', error.message);
      return { categories: [] };
    }
  }
}

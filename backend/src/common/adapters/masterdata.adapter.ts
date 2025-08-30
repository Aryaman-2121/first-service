/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Masterdata Service Adapter - Golden Rule #3
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class MasterdataAdapter {
  private readonly logger = new Logger(MasterdataAdapter.name);
  private readonly client: AxiosInstance;
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    // Golden Rule #3: Internal APIs via api-gateway:3000
    const gatewayUrl = this.configService.get('API_GATEWAY_URL', 'http://localhost:3000');
    this.baseUrl = `${gatewayUrl}/v1/masterdata`;
    
    this.client = axios.create({
      baseURL: this.baseUrl,
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json',
        'X-Service-Name': 'taxonomy',
        'X-Service-Port': '3201',
        'X-Target-Service': 'masterdata',
        'X-Target-Port': '3200',
      },
    });
  }

  async validateNamespace(namespace: string): Promise<boolean> {
    try {
      const response = await this.client.get(`/namespaces/${namespace}/validate`);
      return response.data.success && response.data.data.valid;
    } catch (error) {
      this.logger.warn(`Namespace validation failed for ${namespace}:`, error.message);
      return false;
    }
  }

  async getLocationData(locationIds: string[]): Promise<any[]> {
    try {
      const response = await this.client.post('/locations/batch', {
        location_ids: locationIds,
      });

      return response.data.success ? response.data.data : [];
    } catch (error) {
      this.logger.error('Location data fetch failed:', error.message);
      return [];
    }
  }
}

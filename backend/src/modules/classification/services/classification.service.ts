/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Classification Service - Entity classification and AI integration
 * Service: taxonomy (3201)
 */

import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { ClassificationRepository } from '../repositories/classification.repository';
import { CategoryRepository } from '../../category/repositories/category.repository';
import { AILabsAdapter } from '../../../common/adapters/ailabs.adapter';
import { ClassifyEntityDto } from '../dto/classify-entity.dto';
import { ClassificationResponse } from '../dto/classification-response.dto';
import { ClassificationEntity, CategoryEntity } from '../../../../../contracts/types/database.types';
import { ClassificationSource, ClassificationStatus } from '../../../common/enums/classification.enum';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class ClassificationService {
  private readonly logger = new Logger(ClassificationService.name);

  constructor(
    private readonly classificationRepository: ClassificationRepository,
    private readonly categoryRepository: CategoryRepository,
    private readonly aiLabsAdapter: AILabsAdapter,
  ) {}

  async classifyEntity(
    tenantId: string,
    classifyDto: ClassifyEntityDto,
    userId: string,
  ): Promise<ClassificationResponse[]> {
    this.logger.log(
      `Classifying ${classifyDto.entity_type}:${classifyDto.entity_id} for tenant: ${tenantId}`
    );

    let classifications: ClassificationResponse[] = [];

    // Manual classification if category IDs provided
    if (classifyDto.category_ids && classifyDto.category_ids.length > 0) {
      classifications = await this.createManualClassifications(
        tenantId,
        classifyDto,
        userId
      );
    }

    // AI-powered classification if requested
    if (classifyDto.use_ai) {
      const aiClassifications = await this.createAIClassifications(
        tenantId,
        classifyDto,
        userId
      );
      classifications = [...classifications, ...aiClassifications];
    }

    return classifications;
  }

  async createClassification(
    tenantId: string,
    classifyDto: ClassifyEntityDto,
    userId: string,
  ): Promise<ClassificationResponse> {
    // For single classification (used by createTag endpoint)
    const classifications = await this.classifyEntity(tenantId, classifyDto, userId);
    
    if (classifications.length === 0) {
      throw new NotFoundException('No classifications created');
    }

    return classifications[0];
  }

  private async createManualClassifications(
    tenantId: string,
    classifyDto: ClassifyEntityDto,
    userId: string,
  ): Promise<ClassificationResponse[]> {
    const classifications: ClassificationResponse[] = [];

    for (const categoryId of classifyDto.category_ids || []) {
      // Validate category exists
      const category = await this.categoryRepository.findById(tenantId, categoryId);
      if (!category) {
        this.logger.warn(`Category not found: ${categoryId}, skipping classification`);
        continue;
      }

      // Check if classification already exists
      const existing = await this.classificationRepository.findByEntityAndCategory(
        tenantId,
        classifyDto.entity_type,
        classifyDto.entity_id,
        categoryId
      );

      if (existing && existing.status !== 'REJECTED') {
        this.logger.warn(`Classification already exists for ${classifyDto.entity_type}:${classifyDto.entity_id} -> ${categoryId}`);
        classifications.push(this.toClassificationResponse(existing, category));
        continue;
      }

      // Create new classification
      const classificationData: Partial<ClassificationEntity> = {
        tenantId: tenantId,
        entityType: classifyDto.entity_type,
        entityId: classifyDto.entity_id,
        categoryId: categoryId,
        confidenceScore: new Decimal(1.0), // Manual classification has 100% confidence
        assignedBy: 'USER',
        assignmentContext: classifyDto.context || {},
        status: 'CONFIRMED',
        createdBy: userId,
        updatedBy: userId,
      };

      const classification = await this.classificationRepository.create(classificationData);
      classifications.push(this.toClassificationResponse(classification, category));
    }

    return classifications;
  }

  private async createAIClassifications(
    tenantId: string,
    classifyDto: ClassifyEntityDto,
    userId: string,
  ): Promise<ClassificationResponse[]> {
    try {
      // Golden Rule #5: AI queries via api-gateway:3000 -> ailabs:3400
      const aiSuggestions = await this.aiLabsAdapter.classifyEntity({
        entity_type: classifyDto.entity_type,
        entity_data: classifyDto.context || {},
        tenant_id: tenantId,
        max_suggestions: 5,
        confidence_threshold: 0.7,
      });

      const classifications: ClassificationResponse[] = [];

      for (const suggestion of aiSuggestions.suggestions || []) {
        // Validate suggested category exists
        const category = await this.categoryRepository.findById(tenantId, suggestion.category_id);
        if (!category) {
          this.logger.warn(`AI suggested non-existent category: ${suggestion.category_id}`);
          continue;
        }

        // Create AI classification
        const classificationData: Partial<ClassificationEntity> = {
          tenantId: tenantId,
          entityType: classifyDto.entity_type,
          entityId: classifyDto.entity_id,
          categoryId: suggestion.category_id,
          confidenceScore: new Decimal(suggestion.confidence),
          assignedBy: 'AI',
          assignmentContext: {
            ai_model: suggestion.model,
            features_used: suggestion.features,
            algorithm_version: suggestion.version,
            ...classifyDto.context,
          },
          status: 'PENDING', // AI classifications start as pending
          createdBy: userId,
          updatedBy: userId,
        };

        const classification = await this.classificationRepository.create(classificationData);
        classifications.push(this.toClassificationResponse(classification, category));
      }

      return classifications;
    } catch (error) {
      this.logger.error('AI classification failed:', error);
      return []; // Return empty array if AI fails
    }
  }

  private toClassificationResponse(
    classification: ClassificationEntity,
    category: CategoryEntity,
  ): ClassificationResponse {
    return {
      id: classification.id,
      entity_type: classification.entityType,
      entity_id: classification.entityId,
      category: {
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
      },
      confidence_score: parseFloat(classification.confidenceScore.toString()),
      assigned_by: classification.assignedBy as ClassificationSource,
      assignment_context: classification.assignmentContext as Record<string, any>,
      status: classification.status as ClassificationStatus,
      expires_at: classification.expiresAt?.toISOString(),
      created_at: classification.createdAt.toISOString(),
      updated_at: classification.updatedAt.toISOString(),
      created_by: classification.createdBy,
    };
  }
}

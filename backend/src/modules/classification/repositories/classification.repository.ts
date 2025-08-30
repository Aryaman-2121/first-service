/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Classification Repository - Entity-category relationships
 * Service: taxonomy (3201)
 */

import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service';
import { ClassificationEntity } from '../../../../../contracts/types/database.types';
import { Prisma } from '@prisma/client';

@Injectable()
export class ClassificationRepository {
  private readonly logger = new Logger(ClassificationRepository.name);

  constructor(private readonly prisma: PrismaService) {}

  async create(data: Partial<ClassificationEntity>): Promise<ClassificationEntity> {
    return this.prisma.classification.create({
      data: {
        id: data.id || undefined,
        tenantId: data.tenantId!,
        entityType: data.entityType!,
        entityId: data.entityId!,
        categoryId: data.categoryId!,
        confidenceScore: data.confidenceScore!,
        assignedBy: data.assignedBy!,
        assignmentContext: data.assignmentContext || {},
        status: data.status!,
        expiresAt: data.expiresAt,
        createdBy: data.createdBy,
        updatedBy: data.updatedBy,
      },
    }) as Promise<ClassificationEntity>;
  }

  async findById(tenantId: string, id: string): Promise<ClassificationEntity | null> {
    return this.prisma.classification.findFirst({
      where: {
        id,
        tenantId: tenantId,
        deletedAt: null,
      },
    }) as Promise<ClassificationEntity | null>;
  }

  async findByEntityAndCategory(
    tenantId: string,
    entityType: string,
    entityId: string,
    categoryId: string,
  ): Promise<ClassificationEntity | null> {
    return this.prisma.classification.findFirst({
      where: {
        tenantId: tenantId,
        entityType: entityType,
        entityId: entityId,
        categoryId: categoryId,
        deletedAt: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    }) as Promise<ClassificationEntity | null>;
  }

  async findByEntity(
    tenantId: string,
    entityType: string,
    entityId: string,
  ): Promise<ClassificationEntity[]> {
    return this.prisma.classification.findMany({
      where: {
        tenantId: tenantId,
        entityType: entityType,
        entityId: entityId,
        deletedAt: null,
      },
      include: {
        category: true,
      },
      orderBy: [
        { confidenceScore: 'desc' },
        { createdAt: 'desc' },
      ],
    }) as Promise<ClassificationEntity[]>;
  }

  async update(
    tenantId: string,
    id: string,
    data: Partial<ClassificationEntity>,
  ): Promise<ClassificationEntity> {
    return this.prisma.classification.update({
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
    }) as Promise<ClassificationEntity>;
  }

  async delete(tenantId: string, id: string, userId: string): Promise<void> {
    await this.prisma.classification.update({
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

  async getClassificationsByCategory(
    tenantId: string,
    categoryId: string,
    options: {
      limit?: number;
      offset?: number;
      status?: string[];
    } = {},
  ): Promise<{ classifications: ClassificationEntity[]; total: number }> {
    const whereConditions: Prisma.ClassificationWhereInput = {
      tenantId: tenantId,
      categoryId: categoryId,
      deletedAt: null,
    };

    if (options.status && options.status.length > 0) {
      whereConditions.status = { in: options.status as any };
    }

    const [classifications, total] = await Promise.all([
      this.prisma.classification.findMany({
        where: whereConditions,
        orderBy: {
          createdAt: 'desc',
        },
        skip: options.offset || 0,
        take: options.limit || 50,
      }),
      this.prisma.classification.count({
        where: whereConditions,
      }),
    ]);

    return {
      classifications: classifications as ClassificationEntity[],
      total,
    };
  }
}

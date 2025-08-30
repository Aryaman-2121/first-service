/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Taxonomy Tree Response DTO
 * Service: taxonomy (3201)
 */

import { ApiProperty } from '@nestjs/swagger';
import { TaxonomyResponse } from './taxonomy-response.dto';
import { CategoryTreeNode } from '../../category/dto/category-tree-node.dto';

export class TaxonomyTreeResponse extends TaxonomyResponse {
  @ApiProperty({
    description: 'Hierarchical category tree',
    type: [CategoryTreeNode],
  })
  tree: CategoryTreeNode[];

  @ApiProperty({
    description: 'Maximum depth of the tree',
    example: 4,
  })
  max_depth: number;

  @ApiProperty({
    description: 'Tree statistics',
    example: {
      total_nodes: 25,
      leaf_nodes: 18,
      max_depth: 4,
      avg_depth: 2.3
    },
  })
  tree_stats: {
    total_nodes: number;
    leaf_nodes: number;
    max_depth: number;
    avg_depth: number;
  };
}

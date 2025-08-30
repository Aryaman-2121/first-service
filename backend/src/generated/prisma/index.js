
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  NotFoundError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/library.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.NotFoundError = NotFoundError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}




  const path = require('path')

/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.NamespaceScalarFieldEnum = {
  id: 'id',
  name: 'name',
  description: 'description',
  type: 'type',
  editable: 'editable',
  metadata: 'metadata',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt',
  version: 'version',
  createdBy: 'createdBy',
  updatedBy: 'updatedBy'
};

exports.Prisma.TaxonomyScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  namespace: 'namespace',
  entityType: 'entityType',
  name: 'name',
  description: 'description',
  status: 'status',
  metadata: 'metadata',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt',
  version: 'version',
  createdBy: 'createdBy',
  updatedBy: 'updatedBy'
};

exports.Prisma.CategoryScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  taxonomyId: 'taxonomyId',
  parentId: 'parentId',
  name: 'name',
  slug: 'slug',
  description: 'description',
  level: 'level',
  path: 'path',
  sortOrder: 'sortOrder',
  isLeaf: 'isLeaf',
  metadata: 'metadata',
  iconUrl: 'iconUrl',
  color: 'color',
  synonyms: 'synonyms',
  aiGenerated: 'aiGenerated',
  confidenceScore: 'confidenceScore',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt',
  version: 'version',
  createdBy: 'createdBy',
  updatedBy: 'updatedBy'
};

exports.Prisma.ClassificationScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  entityType: 'entityType',
  entityId: 'entityId',
  categoryId: 'categoryId',
  confidenceScore: 'confidenceScore',
  assignedBy: 'assignedBy',
  assignmentContext: 'assignmentContext',
  status: 'status',
  expiresAt: 'expiresAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  deletedAt: 'deletedAt',
  version: 'version',
  createdBy: 'createdBy',
  updatedBy: 'updatedBy'
};

exports.Prisma.ClassificationHistoryScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  classificationId: 'classificationId',
  changeType: 'changeType',
  previousValues: 'previousValues',
  newValues: 'newValues',
  changedBy: 'changedBy',
  changeReason: 'changeReason',
  confidenceDelta: 'confidenceDelta',
  createdAt: 'createdAt'
};

exports.Prisma.CategoryUsageStatScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  categoryId: 'categoryId',
  totalClassifications: 'totalClassifications',
  activeClassifications: 'activeClassifications',
  last30Days: 'last30Days',
  trendingScore: 'trendingScore',
  entityTypeCounts: 'entityTypeCounts',
  avgConfidenceScore: 'avgConfidenceScore',
  aiClassificationRate: 'aiClassificationRate',
  calculatedAt: 'calculatedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.TaxonomyHealthMetricScalarFieldEnum = {
  id: 'id',
  tenantId: 'tenantId',
  taxonomyId: 'taxonomyId',
  totalCategories: 'totalCategories',
  activeCategories: 'activeCategories',
  deprecatedCategories: 'deprecatedCategories',
  maxDepth: 'maxDepth',
  avgCategoriesPerLevel: 'avgCategoriesPerLevel',
  totalClassifications: 'totalClassifications',
  aiClassificationsPct: 'aiClassificationsPct',
  avgConfidenceScore: 'avgConfidenceScore',
  pendingClassifications: 'pendingClassifications',
  orphanedCategories: 'orphanedCategories',
  duplicateNames: 'duplicateNames',
  emptyCategories: 'emptyCategories',
  calculatedAt: 'calculatedAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.JsonNullValueInput = {
  JsonNull: Prisma.JsonNull
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};
exports.NamespaceType = exports.$Enums.NamespaceType = {
  CORE: 'CORE',
  APP: 'APP',
  SYSTEM: 'SYSTEM',
  TENANT: 'TENANT',
  MARKETPLACE: 'MARKETPLACE'
};

exports.TaxonomyStatus = exports.$Enums.TaxonomyStatus = {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  DEPRECATED: 'DEPRECATED',
  ARCHIVED: 'ARCHIVED'
};

exports.ClassificationSource = exports.$Enums.ClassificationSource = {
  SYSTEM: 'SYSTEM',
  USER: 'USER',
  AI: 'AI'
};

exports.ClassificationStatus = exports.$Enums.ClassificationStatus = {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  REJECTED: 'REJECTED'
};

exports.Prisma.ModelName = {
  Namespace: 'Namespace',
  Taxonomy: 'Taxonomy',
  Category: 'Category',
  Classification: 'Classification',
  ClassificationHistory: 'ClassificationHistory',
  CategoryUsageStat: 'CategoryUsageStat',
  TaxonomyHealthMetric: 'TaxonomyHealthMetric'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "d:\\service-event\\backend\\src\\generated\\prisma",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "windows",
        "native": true
      }
    ],
    "previewFeatures": [],
    "sourceFilePath": "d:\\service-event\\backend\\prisma\\schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../../.env"
  },
  "relativePath": "../../../prisma",
  "clientVersion": "5.22.0",
  "engineVersion": "605197351a3c8bdd595af2d2a9bc3025bca48ea2",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "postgresql",
  "postinstall": false,
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "// Taxonomy Service Prisma Schema\n// Service: taxonomy (3201)\n// Generated: 2025-08-27T12:00:00Z  \n// Database: PostgreSQL 15.x (Cluster 2)\n\ngenerator client {\n  provider = \"prisma-client-js\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL\")\n}\n\n// Namespace model\nmodel Namespace {\n  id          String        @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  name        String        @unique @db.VarChar(50)\n  description String?\n  type        NamespaceType\n  editable    Boolean       @default(false)\n  metadata    Json          @default(\"{}\")\n  createdAt   DateTime      @default(now()) @map(\"created_at\") @db.Timestamptz\n  updatedAt   DateTime      @updatedAt @map(\"updated_at\") @db.Timestamptz\n  deletedAt   DateTime?     @map(\"deleted_at\") @db.Timestamptz\n  version     Int           @default(1)\n  createdBy   String?       @map(\"created_by\") @db.Uuid\n  updatedBy   String?       @map(\"updated_by\") @db.Uuid\n\n  // Relations\n  taxonomies Taxonomy[]\n\n  @@map(\"namespaces\")\n}\n\n// Taxonomy model\nmodel Taxonomy {\n  id          String         @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  tenantId    String         @map(\"tenant_id\") @db.Uuid\n  namespace   String         @db.VarChar(50)\n  entityType  String         @map(\"entity_type\") @db.VarChar(100)\n  name        String         @db.VarChar(100)\n  description String?\n  status      TaxonomyStatus @default(DRAFT)\n  metadata    Json           @default(\"{}\")\n  createdAt   DateTime       @default(now()) @map(\"created_at\") @db.Timestamptz\n  updatedAt   DateTime       @updatedAt @map(\"updated_at\") @db.Timestamptz\n  deletedAt   DateTime?      @map(\"deleted_at\") @db.Timestamptz\n  version     Int            @default(1)\n  createdBy   String?        @map(\"created_by\") @db.Uuid\n  updatedBy   String?        @map(\"updated_by\") @db.Uuid\n\n  // Relations\n  namespaceRef  Namespace              @relation(fields: [namespace], references: [name])\n  categories    Category[]\n  healthMetrics TaxonomyHealthMetric[]\n\n  // Indexes and constraints\n  @@unique([tenantId, namespace, entityType], name: \"uk_taxonomies_namespace_entity_type\")\n  @@index([tenantId], name: \"idx_taxonomies_tenant_id\")\n  @@index([namespace], name: \"idx_taxonomies_namespace\")\n  @@index([entityType], name: \"idx_taxonomies_entity_type\")\n  @@index([status], name: \"idx_taxonomies_status\")\n  @@index([createdAt], name: \"idx_taxonomies_created_at\")\n  @@index([tenantId, namespace, entityType], name: \"idx_taxonomies_active\")\n  @@map(\"taxonomies\")\n}\n\n// Category model with hierarchical support\nmodel Category {\n  id              String    @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  tenantId        String    @map(\"tenant_id\") @db.Uuid\n  taxonomyId      String    @map(\"taxonomy_id\") @db.Uuid\n  parentId        String?   @map(\"parent_id\") @db.Uuid\n  name            String    @db.VarChar(100)\n  slug            String    @db.VarChar(120)\n  description     String?\n  level           Int       @default(0) @db.SmallInt\n  path            String\n  sortOrder       Int       @default(0) @map(\"sort_order\")\n  isLeaf          Boolean   @default(true) @map(\"is_leaf\")\n  metadata        Json      @default(\"{}\")\n  iconUrl         String?   @map(\"icon_url\")\n  color           String?   @db.VarChar(7)\n  synonyms        String[]  @default([])\n  aiGenerated     Boolean   @default(false) @map(\"ai_generated\")\n  confidenceScore Decimal?  @map(\"confidence_score\") @db.Decimal(3, 2)\n  createdAt       DateTime  @default(now()) @map(\"created_at\") @db.Timestamptz\n  updatedAt       DateTime  @updatedAt @map(\"updated_at\") @db.Timestamptz\n  deletedAt       DateTime? @map(\"deleted_at\") @db.Timestamptz\n  version         Int       @default(1)\n  createdBy       String?   @map(\"created_by\") @db.Uuid\n  updatedBy       String?   @map(\"updated_by\") @db.Uuid\n\n  // Relations\n  taxonomy        Taxonomy            @relation(fields: [taxonomyId], references: [id], onDelete: Cascade)\n  parent          Category?           @relation(\"CategoryHierarchy\", fields: [parentId], references: [id])\n  children        Category[]          @relation(\"CategoryHierarchy\")\n  classifications Classification[]\n  usageStats      CategoryUsageStat[]\n\n  // Indexes and constraints\n  @@unique([tenantId, taxonomyId, name], name: \"uk_categories_taxonomy_name\")\n  @@unique([tenantId, taxonomyId, slug], name: \"uk_categories_taxonomy_slug\")\n  @@index([tenantId], name: \"idx_categories_tenant_id\")\n  @@index([taxonomyId], name: \"idx_categories_taxonomy_id\")\n  @@index([parentId], name: \"idx_categories_parent_id\")\n  @@index([level], name: \"idx_categories_level\")\n  @@index([path], name: \"idx_categories_path\")\n  @@index([sortOrder], name: \"idx_categories_sort_order\")\n  @@index([aiGenerated, confidenceScore], name: \"idx_categories_ai_generated\")\n  @@index([createdAt], name: \"idx_categories_created_at\")\n  @@index([tenantId, taxonomyId], name: \"idx_categories_active\")\n  @@map(\"categories\")\n}\n\n// Classification model for entity-category assignments\nmodel Classification {\n  id                String               @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  tenantId          String               @map(\"tenant_id\") @db.Uuid\n  entityType        String               @map(\"entity_type\") @db.VarChar(50)\n  entityId          String               @map(\"entity_id\") @db.Uuid\n  categoryId        String               @map(\"category_id\") @db.Uuid\n  confidenceScore   Decimal              @default(1.0) @map(\"confidence_score\") @db.Decimal(3, 2)\n  assignedBy        ClassificationSource @default(SYSTEM) @map(\"assigned_by\")\n  assignmentContext Json                 @default(\"{}\") @map(\"assignment_context\")\n  status            ClassificationStatus @default(CONFIRMED)\n  expiresAt         DateTime?            @map(\"expires_at\") @db.Timestamptz\n  createdAt         DateTime             @default(now()) @map(\"created_at\") @db.Timestamptz\n  updatedAt         DateTime             @updatedAt @map(\"updated_at\") @db.Timestamptz\n  deletedAt         DateTime?            @map(\"deleted_at\") @db.Timestamptz\n  version           Int                  @default(1)\n  createdBy         String?              @map(\"created_by\") @db.Uuid\n  updatedBy         String?              @map(\"updated_by\") @db.Uuid\n\n  // Relations\n  category Category                @relation(fields: [categoryId], references: [id], onDelete: Cascade)\n  history  ClassificationHistory[]\n\n  // Indexes and constraints\n  @@unique([tenantId, entityType, entityId, categoryId], name: \"uk_classifications_entity_category\")\n  @@index([tenantId], name: \"idx_classifications_tenant_id\")\n  @@index([entityType, entityId], name: \"idx_classifications_entity\")\n  @@index([categoryId], name: \"idx_classifications_category_id\")\n  @@index([assignedBy], name: \"idx_classifications_assigned_by\")\n  @@index([status], name: \"idx_classifications_status\")\n  @@index([confidenceScore], name: \"idx_classifications_confidence\")\n  @@index([expiresAt], name: \"idx_classifications_expires_at\")\n  @@index([createdAt], name: \"idx_classifications_created_at\")\n  @@index([tenantId, entityType, entityId], name: \"idx_classifications_active\")\n  @@map(\"classifications\")\n}\n\n// Classification history for audit trail\nmodel ClassificationHistory {\n  id               String   @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  tenantId         String   @map(\"tenant_id\") @db.Uuid\n  classificationId String   @map(\"classification_id\") @db.Uuid\n  changeType       String   @map(\"change_type\") @db.VarChar(20)\n  previousValues   Json?    @map(\"previous_values\")\n  newValues        Json?    @map(\"new_values\")\n  changedBy        String?  @map(\"changed_by\") @db.Uuid\n  changeReason     String?  @map(\"change_reason\") @db.VarChar(200)\n  confidenceDelta  Decimal? @map(\"confidence_delta\") @db.Decimal(3, 2)\n  createdAt        DateTime @default(now()) @map(\"created_at\") @db.Timestamptz\n\n  // Relations\n  classification Classification @relation(fields: [classificationId], references: [id], onDelete: Cascade)\n\n  // Indexes\n  @@index([tenantId], name: \"idx_class_hist_tenant_id\")\n  @@index([classificationId], name: \"idx_class_hist_classification_id\")\n  @@index([changeType], name: \"idx_class_hist_change_type\")\n  @@index([createdAt], name: \"idx_class_hist_created_at\")\n  @@index([changedBy], name: \"idx_class_hist_changed_by\")\n  @@map(\"classification_history\")\n}\n\n// Category usage analytics\nmodel CategoryUsageStat {\n  id                    String   @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  tenantId              String   @map(\"tenant_id\") @db.Uuid\n  categoryId            String   @map(\"category_id\") @db.Uuid\n  totalClassifications  Int      @default(0) @map(\"total_classifications\")\n  activeClassifications Int      @default(0) @map(\"active_classifications\")\n  last30Days            Int      @default(0) @map(\"last_30_days\")\n  trendingScore         Decimal  @default(0) @map(\"trending_score\") @db.Decimal(5, 2)\n  entityTypeCounts      Json     @default(\"{}\") @map(\"entity_type_counts\")\n  avgConfidenceScore    Decimal? @map(\"avg_confidence_score\") @db.Decimal(3, 2)\n  aiClassificationRate  Decimal? @map(\"ai_classification_rate\") @db.Decimal(3, 2)\n  calculatedAt          DateTime @default(now()) @map(\"calculated_at\") @db.Timestamptz\n  createdAt             DateTime @default(now()) @map(\"created_at\") @db.Timestamptz\n  updatedAt             DateTime @updatedAt @map(\"updated_at\") @db.Timestamptz\n\n  // Relations\n  category Category @relation(fields: [categoryId], references: [id], onDelete: Cascade)\n\n  // Indexes and constraints\n  @@unique([tenantId, categoryId], name: \"uk_category_usage\")\n  @@index([tenantId], name: \"idx_category_usage_tenant_id\")\n  @@index([categoryId], name: \"idx_category_usage_category_id\")\n  @@index([trendingScore], name: \"idx_category_usage_trending\")\n  @@index([totalClassifications], name: \"idx_category_usage_total_class\")\n  @@index([calculatedAt], name: \"idx_category_usage_calculated_at\")\n  @@map(\"category_usage_stats\")\n}\n\n// Taxonomy health metrics\nmodel TaxonomyHealthMetric {\n  id                     String   @id @default(dbgenerated(\"gen_random_uuid()\")) @db.Uuid\n  tenantId               String   @map(\"tenant_id\") @db.Uuid\n  taxonomyId             String   @map(\"taxonomy_id\") @db.Uuid\n  totalCategories        Int      @default(0) @map(\"total_categories\")\n  activeCategories       Int      @default(0) @map(\"active_categories\")\n  deprecatedCategories   Int      @default(0) @map(\"deprecated_categories\")\n  maxDepth               Int      @default(0) @map(\"max_depth\")\n  avgCategoriesPerLevel  Decimal  @default(0) @map(\"avg_categories_per_level\") @db.Decimal(5, 2)\n  totalClassifications   Int      @default(0) @map(\"total_classifications\")\n  aiClassificationsPct   Decimal  @default(0) @map(\"ai_classifications_pct\") @db.Decimal(5, 2)\n  avgConfidenceScore     Decimal  @default(0) @map(\"avg_confidence_score\") @db.Decimal(3, 2)\n  pendingClassifications Int      @default(0) @map(\"pending_classifications\")\n  orphanedCategories     Int      @default(0) @map(\"orphaned_categories\")\n  duplicateNames         Int      @default(0) @map(\"duplicate_names\")\n  emptyCategories        Int      @default(0) @map(\"empty_categories\")\n  calculatedAt           DateTime @default(now()) @map(\"calculated_at\") @db.Timestamptz\n  createdAt              DateTime @default(now()) @map(\"created_at\") @db.Timestamptz\n  updatedAt              DateTime @updatedAt @map(\"updated_at\") @db.Timestamptz\n\n  // Relations\n  taxonomy Taxonomy @relation(fields: [taxonomyId], references: [id], onDelete: Cascade)\n\n  // Indexes and constraints\n  @@unique([tenantId, taxonomyId], name: \"uk_taxonomy_health\")\n  @@index([tenantId], name: \"idx_taxonomy_health_tenant_id\")\n  @@index([taxonomyId], name: \"idx_taxonomy_health_taxonomy_id\")\n  @@index([calculatedAt], name: \"idx_taxonomy_health_calculated_at\")\n  @@index([orphanedCategories, duplicateNames, emptyCategories], name: \"idx_taxonomy_health_quality\")\n  @@map(\"taxonomy_health_metrics\")\n}\n\n// Enums\nenum NamespaceType {\n  CORE        @map(\"core\")\n  APP         @map(\"app\")\n  SYSTEM      @map(\"system\")\n  TENANT      @map(\"tenant\")\n  MARKETPLACE @map(\"marketplace\")\n}\n\nenum TaxonomyStatus {\n  DRAFT      @map(\"draft\")\n  ACTIVE     @map(\"active\")\n  DEPRECATED @map(\"deprecated\")\n  ARCHIVED   @map(\"archived\")\n}\n\nenum ClassificationSource {\n  SYSTEM @map(\"system\")\n  USER   @map(\"user\")\n  AI     @map(\"ai\")\n}\n\nenum ClassificationStatus {\n  PENDING   @map(\"pending\")\n  CONFIRMED @map(\"confirmed\")\n  REJECTED  @map(\"rejected\")\n}\n",
  "inlineSchemaHash": "b053ed2edbcbbf33676b13b0fe598a69b1e398032f6bafedf9ca21cf4b2fb2ca",
  "copyEngine": true
}

const fs = require('fs')

config.dirname = __dirname
if (!fs.existsSync(path.join(__dirname, 'schema.prisma'))) {
  const alternativePaths = [
    "src/generated/prisma",
    "generated/prisma",
  ]
  
  const alternativePath = alternativePaths.find((altPath) => {
    return fs.existsSync(path.join(process.cwd(), altPath, 'schema.prisma'))
  }) ?? alternativePaths[0]

  config.dirname = path.join(process.cwd(), alternativePath)
  config.isBundled = true
}

config.runtimeDataModel = JSON.parse("{\"models\":{\"Namespace\":{\"dbName\":\"namespaces\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"name\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":true,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"description\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"type\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"NamespaceType\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"editable\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"metadata\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Json\",\"default\":\"{}\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"deletedAt\",\"dbName\":\"deleted_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"version\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":1,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdBy\",\"dbName\":\"created_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedBy\",\"dbName\":\"updated_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"taxonomies\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Taxonomy\",\"relationName\":\"NamespaceToTaxonomy\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"Taxonomy\":{\"dbName\":\"taxonomies\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tenantId\",\"dbName\":\"tenant_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"namespace\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"entityType\",\"dbName\":\"entity_type\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"name\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"description\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"TaxonomyStatus\",\"default\":\"DRAFT\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"metadata\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Json\",\"default\":\"{}\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"deletedAt\",\"dbName\":\"deleted_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"version\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":1,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdBy\",\"dbName\":\"created_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedBy\",\"dbName\":\"updated_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"namespaceRef\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Namespace\",\"relationName\":\"NamespaceToTaxonomy\",\"relationFromFields\":[\"namespace\"],\"relationToFields\":[\"name\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"categories\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Category\",\"relationName\":\"CategoryToTaxonomy\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"healthMetrics\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"TaxonomyHealthMetric\",\"relationName\":\"TaxonomyToTaxonomyHealthMetric\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"tenantId\",\"namespace\",\"entityType\"]],\"uniqueIndexes\":[{\"name\":\"uk_taxonomies_namespace_entity_type\",\"fields\":[\"tenantId\",\"namespace\",\"entityType\"]}],\"isGenerated\":false},\"Category\":{\"dbName\":\"categories\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tenantId\",\"dbName\":\"tenant_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"taxonomyId\",\"dbName\":\"taxonomy_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"parentId\",\"dbName\":\"parent_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"name\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"slug\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"description\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"level\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"path\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"sortOrder\",\"dbName\":\"sort_order\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"isLeaf\",\"dbName\":\"is_leaf\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":true,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"metadata\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Json\",\"default\":\"{}\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"iconUrl\",\"dbName\":\"icon_url\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"color\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"synonyms\",\"kind\":\"scalar\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"aiGenerated\",\"dbName\":\"ai_generated\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Boolean\",\"default\":false,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"confidenceScore\",\"dbName\":\"confidence_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"deletedAt\",\"dbName\":\"deleted_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"version\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":1,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdBy\",\"dbName\":\"created_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedBy\",\"dbName\":\"updated_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"taxonomy\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Taxonomy\",\"relationName\":\"CategoryToTaxonomy\",\"relationFromFields\":[\"taxonomyId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"parent\",\"kind\":\"object\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Category\",\"relationName\":\"CategoryHierarchy\",\"relationFromFields\":[\"parentId\"],\"relationToFields\":[\"id\"],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"children\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Category\",\"relationName\":\"CategoryHierarchy\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"classifications\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Classification\",\"relationName\":\"CategoryToClassification\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"usageStats\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"CategoryUsageStat\",\"relationName\":\"CategoryToCategoryUsageStat\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"tenantId\",\"taxonomyId\",\"name\"],[\"tenantId\",\"taxonomyId\",\"slug\"]],\"uniqueIndexes\":[{\"name\":\"uk_categories_taxonomy_name\",\"fields\":[\"tenantId\",\"taxonomyId\",\"name\"]},{\"name\":\"uk_categories_taxonomy_slug\",\"fields\":[\"tenantId\",\"taxonomyId\",\"slug\"]}],\"isGenerated\":false},\"Classification\":{\"dbName\":\"classifications\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tenantId\",\"dbName\":\"tenant_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"entityType\",\"dbName\":\"entity_type\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"entityId\",\"dbName\":\"entity_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"categoryId\",\"dbName\":\"category_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"confidenceScore\",\"dbName\":\"confidence_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":1,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"assignedBy\",\"dbName\":\"assigned_by\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"ClassificationSource\",\"default\":\"SYSTEM\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"assignmentContext\",\"dbName\":\"assignment_context\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Json\",\"default\":\"{}\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"status\",\"kind\":\"enum\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"ClassificationStatus\",\"default\":\"CONFIRMED\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"expiresAt\",\"dbName\":\"expires_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"deletedAt\",\"dbName\":\"deleted_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"version\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":1,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdBy\",\"dbName\":\"created_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedBy\",\"dbName\":\"updated_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"category\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Category\",\"relationName\":\"CategoryToClassification\",\"relationFromFields\":[\"categoryId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"history\",\"kind\":\"object\",\"isList\":true,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"ClassificationHistory\",\"relationName\":\"ClassificationToClassificationHistory\",\"relationFromFields\":[],\"relationToFields\":[],\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"tenantId\",\"entityType\",\"entityId\",\"categoryId\"]],\"uniqueIndexes\":[{\"name\":\"uk_classifications_entity_category\",\"fields\":[\"tenantId\",\"entityType\",\"entityId\",\"categoryId\"]}],\"isGenerated\":false},\"ClassificationHistory\":{\"dbName\":\"classification_history\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tenantId\",\"dbName\":\"tenant_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"classificationId\",\"dbName\":\"classification_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"changeType\",\"dbName\":\"change_type\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"previousValues\",\"dbName\":\"previous_values\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Json\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"newValues\",\"dbName\":\"new_values\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Json\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"changedBy\",\"dbName\":\"changed_by\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"changeReason\",\"dbName\":\"change_reason\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"confidenceDelta\",\"dbName\":\"confidence_delta\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"classification\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Classification\",\"relationName\":\"ClassificationToClassificationHistory\",\"relationFromFields\":[\"classificationId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[],\"uniqueIndexes\":[],\"isGenerated\":false},\"CategoryUsageStat\":{\"dbName\":\"category_usage_stats\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tenantId\",\"dbName\":\"tenant_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"categoryId\",\"dbName\":\"category_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"totalClassifications\",\"dbName\":\"total_classifications\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"activeClassifications\",\"dbName\":\"active_classifications\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"last30Days\",\"dbName\":\"last_30_days\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"trendingScore\",\"dbName\":\"trending_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"entityTypeCounts\",\"dbName\":\"entity_type_counts\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Json\",\"default\":\"{}\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"avgConfidenceScore\",\"dbName\":\"avg_confidence_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"aiClassificationRate\",\"dbName\":\"ai_classification_rate\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":false,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Decimal\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"calculatedAt\",\"dbName\":\"calculated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"category\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Category\",\"relationName\":\"CategoryToCategoryUsageStat\",\"relationFromFields\":[\"categoryId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"tenantId\",\"categoryId\"]],\"uniqueIndexes\":[{\"name\":\"uk_category_usage\",\"fields\":[\"tenantId\",\"categoryId\"]}],\"isGenerated\":false},\"TaxonomyHealthMetric\":{\"dbName\":\"taxonomy_health_metrics\",\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":true,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"String\",\"default\":{\"name\":\"dbgenerated\",\"args\":[\"gen_random_uuid()\"]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"tenantId\",\"dbName\":\"tenant_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"taxonomyId\",\"dbName\":\"taxonomy_id\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":true,\"hasDefaultValue\":false,\"type\":\"String\",\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"totalCategories\",\"dbName\":\"total_categories\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"activeCategories\",\"dbName\":\"active_categories\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"deprecatedCategories\",\"dbName\":\"deprecated_categories\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"maxDepth\",\"dbName\":\"max_depth\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"avgCategoriesPerLevel\",\"dbName\":\"avg_categories_per_level\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"totalClassifications\",\"dbName\":\"total_classifications\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"aiClassificationsPct\",\"dbName\":\"ai_classifications_pct\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"avgConfidenceScore\",\"dbName\":\"avg_confidence_score\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Decimal\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"pendingClassifications\",\"dbName\":\"pending_classifications\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"orphanedCategories\",\"dbName\":\"orphaned_categories\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"duplicateNames\",\"dbName\":\"duplicate_names\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"emptyCategories\",\"dbName\":\"empty_categories\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"Int\",\"default\":0,\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"calculatedAt\",\"dbName\":\"calculated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"createdAt\",\"dbName\":\"created_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":true,\"type\":\"DateTime\",\"default\":{\"name\":\"now\",\"args\":[]},\"isGenerated\":false,\"isUpdatedAt\":false},{\"name\":\"updatedAt\",\"dbName\":\"updated_at\",\"kind\":\"scalar\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"DateTime\",\"isGenerated\":false,\"isUpdatedAt\":true},{\"name\":\"taxonomy\",\"kind\":\"object\",\"isList\":false,\"isRequired\":true,\"isUnique\":false,\"isId\":false,\"isReadOnly\":false,\"hasDefaultValue\":false,\"type\":\"Taxonomy\",\"relationName\":\"TaxonomyToTaxonomyHealthMetric\",\"relationFromFields\":[\"taxonomyId\"],\"relationToFields\":[\"id\"],\"relationOnDelete\":\"Cascade\",\"isGenerated\":false,\"isUpdatedAt\":false}],\"primaryKey\":null,\"uniqueFields\":[[\"tenantId\",\"taxonomyId\"]],\"uniqueIndexes\":[{\"name\":\"uk_taxonomy_health\",\"fields\":[\"tenantId\",\"taxonomyId\"]}],\"isGenerated\":false}},\"enums\":{\"NamespaceType\":{\"values\":[{\"name\":\"CORE\",\"dbName\":\"core\"},{\"name\":\"APP\",\"dbName\":\"app\"},{\"name\":\"SYSTEM\",\"dbName\":\"system\"},{\"name\":\"TENANT\",\"dbName\":\"tenant\"},{\"name\":\"MARKETPLACE\",\"dbName\":\"marketplace\"}],\"dbName\":null},\"TaxonomyStatus\":{\"values\":[{\"name\":\"DRAFT\",\"dbName\":\"draft\"},{\"name\":\"ACTIVE\",\"dbName\":\"active\"},{\"name\":\"DEPRECATED\",\"dbName\":\"deprecated\"},{\"name\":\"ARCHIVED\",\"dbName\":\"archived\"}],\"dbName\":null},\"ClassificationSource\":{\"values\":[{\"name\":\"SYSTEM\",\"dbName\":\"system\"},{\"name\":\"USER\",\"dbName\":\"user\"},{\"name\":\"AI\",\"dbName\":\"ai\"}],\"dbName\":null},\"ClassificationStatus\":{\"values\":[{\"name\":\"PENDING\",\"dbName\":\"pending\"},{\"name\":\"CONFIRMED\",\"dbName\":\"confirmed\"},{\"name\":\"REJECTED\",\"dbName\":\"rejected\"}],\"dbName\":null}},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = undefined


const { warnEnvConflicts } = require('./runtime/library.js')

warnEnvConflicts({
    rootEnvPath: config.relativeEnvPaths.rootEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.rootEnvPath),
    schemaEnvPath: config.relativeEnvPaths.schemaEnvPath && path.resolve(config.dirname, config.relativeEnvPaths.schemaEnvPath)
})

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

// file annotations for bundling tools to include these files
path.join(__dirname, "query_engine-windows.dll.node");
path.join(process.cwd(), "src/generated/prisma/query_engine-windows.dll.node")
// file annotations for bundling tools to include these files
path.join(__dirname, "schema.prisma");
path.join(process.cwd(), "src/generated/prisma/schema.prisma")

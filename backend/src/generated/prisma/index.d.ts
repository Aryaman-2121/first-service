
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Namespace
 * 
 */
export type Namespace = $Result.DefaultSelection<Prisma.$NamespacePayload>
/**
 * Model Taxonomy
 * 
 */
export type Taxonomy = $Result.DefaultSelection<Prisma.$TaxonomyPayload>
/**
 * Model Category
 * 
 */
export type Category = $Result.DefaultSelection<Prisma.$CategoryPayload>
/**
 * Model Classification
 * 
 */
export type Classification = $Result.DefaultSelection<Prisma.$ClassificationPayload>
/**
 * Model ClassificationHistory
 * 
 */
export type ClassificationHistory = $Result.DefaultSelection<Prisma.$ClassificationHistoryPayload>
/**
 * Model CategoryUsageStat
 * 
 */
export type CategoryUsageStat = $Result.DefaultSelection<Prisma.$CategoryUsageStatPayload>
/**
 * Model TaxonomyHealthMetric
 * 
 */
export type TaxonomyHealthMetric = $Result.DefaultSelection<Prisma.$TaxonomyHealthMetricPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const NamespaceType: {
  CORE: 'CORE',
  APP: 'APP',
  SYSTEM: 'SYSTEM',
  TENANT: 'TENANT',
  MARKETPLACE: 'MARKETPLACE'
};

export type NamespaceType = (typeof NamespaceType)[keyof typeof NamespaceType]


export const TaxonomyStatus: {
  DRAFT: 'DRAFT',
  ACTIVE: 'ACTIVE',
  DEPRECATED: 'DEPRECATED',
  ARCHIVED: 'ARCHIVED'
};

export type TaxonomyStatus = (typeof TaxonomyStatus)[keyof typeof TaxonomyStatus]


export const ClassificationSource: {
  SYSTEM: 'SYSTEM',
  USER: 'USER',
  AI: 'AI'
};

export type ClassificationSource = (typeof ClassificationSource)[keyof typeof ClassificationSource]


export const ClassificationStatus: {
  PENDING: 'PENDING',
  CONFIRMED: 'CONFIRMED',
  REJECTED: 'REJECTED'
};

export type ClassificationStatus = (typeof ClassificationStatus)[keyof typeof ClassificationStatus]

}

export type NamespaceType = $Enums.NamespaceType

export const NamespaceType: typeof $Enums.NamespaceType

export type TaxonomyStatus = $Enums.TaxonomyStatus

export const TaxonomyStatus: typeof $Enums.TaxonomyStatus

export type ClassificationSource = $Enums.ClassificationSource

export const ClassificationSource: typeof $Enums.ClassificationSource

export type ClassificationStatus = $Enums.ClassificationStatus

export const ClassificationStatus: typeof $Enums.ClassificationStatus

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Namespaces
 * const namespaces = await prisma.namespace.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Namespaces
   * const namespaces = await prisma.namespace.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.namespace`: Exposes CRUD operations for the **Namespace** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Namespaces
    * const namespaces = await prisma.namespace.findMany()
    * ```
    */
  get namespace(): Prisma.NamespaceDelegate<ExtArgs>;

  /**
   * `prisma.taxonomy`: Exposes CRUD operations for the **Taxonomy** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Taxonomies
    * const taxonomies = await prisma.taxonomy.findMany()
    * ```
    */
  get taxonomy(): Prisma.TaxonomyDelegate<ExtArgs>;

  /**
   * `prisma.category`: Exposes CRUD operations for the **Category** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Categories
    * const categories = await prisma.category.findMany()
    * ```
    */
  get category(): Prisma.CategoryDelegate<ExtArgs>;

  /**
   * `prisma.classification`: Exposes CRUD operations for the **Classification** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Classifications
    * const classifications = await prisma.classification.findMany()
    * ```
    */
  get classification(): Prisma.ClassificationDelegate<ExtArgs>;

  /**
   * `prisma.classificationHistory`: Exposes CRUD operations for the **ClassificationHistory** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ClassificationHistories
    * const classificationHistories = await prisma.classificationHistory.findMany()
    * ```
    */
  get classificationHistory(): Prisma.ClassificationHistoryDelegate<ExtArgs>;

  /**
   * `prisma.categoryUsageStat`: Exposes CRUD operations for the **CategoryUsageStat** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CategoryUsageStats
    * const categoryUsageStats = await prisma.categoryUsageStat.findMany()
    * ```
    */
  get categoryUsageStat(): Prisma.CategoryUsageStatDelegate<ExtArgs>;

  /**
   * `prisma.taxonomyHealthMetric`: Exposes CRUD operations for the **TaxonomyHealthMetric** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TaxonomyHealthMetrics
    * const taxonomyHealthMetrics = await prisma.taxonomyHealthMetric.findMany()
    * ```
    */
  get taxonomyHealthMetric(): Prisma.TaxonomyHealthMetricDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Namespace: 'Namespace',
    Taxonomy: 'Taxonomy',
    Category: 'Category',
    Classification: 'Classification',
    ClassificationHistory: 'ClassificationHistory',
    CategoryUsageStat: 'CategoryUsageStat',
    TaxonomyHealthMetric: 'TaxonomyHealthMetric'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "namespace" | "taxonomy" | "category" | "classification" | "classificationHistory" | "categoryUsageStat" | "taxonomyHealthMetric"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Namespace: {
        payload: Prisma.$NamespacePayload<ExtArgs>
        fields: Prisma.NamespaceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NamespaceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NamespaceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>
          }
          findFirst: {
            args: Prisma.NamespaceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NamespaceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>
          }
          findMany: {
            args: Prisma.NamespaceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>[]
          }
          create: {
            args: Prisma.NamespaceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>
          }
          createMany: {
            args: Prisma.NamespaceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.NamespaceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>[]
          }
          delete: {
            args: Prisma.NamespaceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>
          }
          update: {
            args: Prisma.NamespaceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>
          }
          deleteMany: {
            args: Prisma.NamespaceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NamespaceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NamespaceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NamespacePayload>
          }
          aggregate: {
            args: Prisma.NamespaceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNamespace>
          }
          groupBy: {
            args: Prisma.NamespaceGroupByArgs<ExtArgs>
            result: $Utils.Optional<NamespaceGroupByOutputType>[]
          }
          count: {
            args: Prisma.NamespaceCountArgs<ExtArgs>
            result: $Utils.Optional<NamespaceCountAggregateOutputType> | number
          }
        }
      }
      Taxonomy: {
        payload: Prisma.$TaxonomyPayload<ExtArgs>
        fields: Prisma.TaxonomyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TaxonomyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TaxonomyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>
          }
          findFirst: {
            args: Prisma.TaxonomyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TaxonomyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>
          }
          findMany: {
            args: Prisma.TaxonomyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>[]
          }
          create: {
            args: Prisma.TaxonomyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>
          }
          createMany: {
            args: Prisma.TaxonomyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TaxonomyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>[]
          }
          delete: {
            args: Prisma.TaxonomyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>
          }
          update: {
            args: Prisma.TaxonomyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>
          }
          deleteMany: {
            args: Prisma.TaxonomyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TaxonomyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TaxonomyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyPayload>
          }
          aggregate: {
            args: Prisma.TaxonomyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTaxonomy>
          }
          groupBy: {
            args: Prisma.TaxonomyGroupByArgs<ExtArgs>
            result: $Utils.Optional<TaxonomyGroupByOutputType>[]
          }
          count: {
            args: Prisma.TaxonomyCountArgs<ExtArgs>
            result: $Utils.Optional<TaxonomyCountAggregateOutputType> | number
          }
        }
      }
      Category: {
        payload: Prisma.$CategoryPayload<ExtArgs>
        fields: Prisma.CategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findFirst: {
            args: Prisma.CategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findMany: {
            args: Prisma.CategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          create: {
            args: Prisma.CategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          createMany: {
            args: Prisma.CategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          delete: {
            args: Prisma.CategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          update: {
            args: Prisma.CategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          deleteMany: {
            args: Prisma.CategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          aggregate: {
            args: Prisma.CategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategory>
          }
          groupBy: {
            args: Prisma.CategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.CategoryCountArgs<ExtArgs>
            result: $Utils.Optional<CategoryCountAggregateOutputType> | number
          }
        }
      }
      Classification: {
        payload: Prisma.$ClassificationPayload<ExtArgs>
        fields: Prisma.ClassificationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ClassificationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ClassificationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>
          }
          findFirst: {
            args: Prisma.ClassificationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ClassificationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>
          }
          findMany: {
            args: Prisma.ClassificationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>[]
          }
          create: {
            args: Prisma.ClassificationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>
          }
          createMany: {
            args: Prisma.ClassificationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ClassificationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>[]
          }
          delete: {
            args: Prisma.ClassificationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>
          }
          update: {
            args: Prisma.ClassificationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>
          }
          deleteMany: {
            args: Prisma.ClassificationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ClassificationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ClassificationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationPayload>
          }
          aggregate: {
            args: Prisma.ClassificationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateClassification>
          }
          groupBy: {
            args: Prisma.ClassificationGroupByArgs<ExtArgs>
            result: $Utils.Optional<ClassificationGroupByOutputType>[]
          }
          count: {
            args: Prisma.ClassificationCountArgs<ExtArgs>
            result: $Utils.Optional<ClassificationCountAggregateOutputType> | number
          }
        }
      }
      ClassificationHistory: {
        payload: Prisma.$ClassificationHistoryPayload<ExtArgs>
        fields: Prisma.ClassificationHistoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ClassificationHistoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ClassificationHistoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>
          }
          findFirst: {
            args: Prisma.ClassificationHistoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ClassificationHistoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>
          }
          findMany: {
            args: Prisma.ClassificationHistoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>[]
          }
          create: {
            args: Prisma.ClassificationHistoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>
          }
          createMany: {
            args: Prisma.ClassificationHistoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ClassificationHistoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>[]
          }
          delete: {
            args: Prisma.ClassificationHistoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>
          }
          update: {
            args: Prisma.ClassificationHistoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>
          }
          deleteMany: {
            args: Prisma.ClassificationHistoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ClassificationHistoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ClassificationHistoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ClassificationHistoryPayload>
          }
          aggregate: {
            args: Prisma.ClassificationHistoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateClassificationHistory>
          }
          groupBy: {
            args: Prisma.ClassificationHistoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<ClassificationHistoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.ClassificationHistoryCountArgs<ExtArgs>
            result: $Utils.Optional<ClassificationHistoryCountAggregateOutputType> | number
          }
        }
      }
      CategoryUsageStat: {
        payload: Prisma.$CategoryUsageStatPayload<ExtArgs>
        fields: Prisma.CategoryUsageStatFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CategoryUsageStatFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CategoryUsageStatFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>
          }
          findFirst: {
            args: Prisma.CategoryUsageStatFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CategoryUsageStatFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>
          }
          findMany: {
            args: Prisma.CategoryUsageStatFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>[]
          }
          create: {
            args: Prisma.CategoryUsageStatCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>
          }
          createMany: {
            args: Prisma.CategoryUsageStatCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CategoryUsageStatCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>[]
          }
          delete: {
            args: Prisma.CategoryUsageStatDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>
          }
          update: {
            args: Prisma.CategoryUsageStatUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>
          }
          deleteMany: {
            args: Prisma.CategoryUsageStatDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CategoryUsageStatUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CategoryUsageStatUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryUsageStatPayload>
          }
          aggregate: {
            args: Prisma.CategoryUsageStatAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategoryUsageStat>
          }
          groupBy: {
            args: Prisma.CategoryUsageStatGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategoryUsageStatGroupByOutputType>[]
          }
          count: {
            args: Prisma.CategoryUsageStatCountArgs<ExtArgs>
            result: $Utils.Optional<CategoryUsageStatCountAggregateOutputType> | number
          }
        }
      }
      TaxonomyHealthMetric: {
        payload: Prisma.$TaxonomyHealthMetricPayload<ExtArgs>
        fields: Prisma.TaxonomyHealthMetricFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TaxonomyHealthMetricFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TaxonomyHealthMetricFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>
          }
          findFirst: {
            args: Prisma.TaxonomyHealthMetricFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TaxonomyHealthMetricFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>
          }
          findMany: {
            args: Prisma.TaxonomyHealthMetricFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>[]
          }
          create: {
            args: Prisma.TaxonomyHealthMetricCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>
          }
          createMany: {
            args: Prisma.TaxonomyHealthMetricCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TaxonomyHealthMetricCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>[]
          }
          delete: {
            args: Prisma.TaxonomyHealthMetricDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>
          }
          update: {
            args: Prisma.TaxonomyHealthMetricUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>
          }
          deleteMany: {
            args: Prisma.TaxonomyHealthMetricDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TaxonomyHealthMetricUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TaxonomyHealthMetricUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TaxonomyHealthMetricPayload>
          }
          aggregate: {
            args: Prisma.TaxonomyHealthMetricAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTaxonomyHealthMetric>
          }
          groupBy: {
            args: Prisma.TaxonomyHealthMetricGroupByArgs<ExtArgs>
            result: $Utils.Optional<TaxonomyHealthMetricGroupByOutputType>[]
          }
          count: {
            args: Prisma.TaxonomyHealthMetricCountArgs<ExtArgs>
            result: $Utils.Optional<TaxonomyHealthMetricCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type NamespaceCountOutputType
   */

  export type NamespaceCountOutputType = {
    taxonomies: number
  }

  export type NamespaceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomies?: boolean | NamespaceCountOutputTypeCountTaxonomiesArgs
  }

  // Custom InputTypes
  /**
   * NamespaceCountOutputType without action
   */
  export type NamespaceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NamespaceCountOutputType
     */
    select?: NamespaceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NamespaceCountOutputType without action
   */
  export type NamespaceCountOutputTypeCountTaxonomiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaxonomyWhereInput
  }


  /**
   * Count Type TaxonomyCountOutputType
   */

  export type TaxonomyCountOutputType = {
    categories: number
    healthMetrics: number
  }

  export type TaxonomyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    categories?: boolean | TaxonomyCountOutputTypeCountCategoriesArgs
    healthMetrics?: boolean | TaxonomyCountOutputTypeCountHealthMetricsArgs
  }

  // Custom InputTypes
  /**
   * TaxonomyCountOutputType without action
   */
  export type TaxonomyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyCountOutputType
     */
    select?: TaxonomyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TaxonomyCountOutputType without action
   */
  export type TaxonomyCountOutputTypeCountCategoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryWhereInput
  }

  /**
   * TaxonomyCountOutputType without action
   */
  export type TaxonomyCountOutputTypeCountHealthMetricsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaxonomyHealthMetricWhereInput
  }


  /**
   * Count Type CategoryCountOutputType
   */

  export type CategoryCountOutputType = {
    children: number
    classifications: number
    usageStats: number
  }

  export type CategoryCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    children?: boolean | CategoryCountOutputTypeCountChildrenArgs
    classifications?: boolean | CategoryCountOutputTypeCountClassificationsArgs
    usageStats?: boolean | CategoryCountOutputTypeCountUsageStatsArgs
  }

  // Custom InputTypes
  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryCountOutputType
     */
    select?: CategoryCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeCountChildrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryWhereInput
  }

  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeCountClassificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClassificationWhereInput
  }

  /**
   * CategoryCountOutputType without action
   */
  export type CategoryCountOutputTypeCountUsageStatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryUsageStatWhereInput
  }


  /**
   * Count Type ClassificationCountOutputType
   */

  export type ClassificationCountOutputType = {
    history: number
  }

  export type ClassificationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    history?: boolean | ClassificationCountOutputTypeCountHistoryArgs
  }

  // Custom InputTypes
  /**
   * ClassificationCountOutputType without action
   */
  export type ClassificationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationCountOutputType
     */
    select?: ClassificationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ClassificationCountOutputType without action
   */
  export type ClassificationCountOutputTypeCountHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClassificationHistoryWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Namespace
   */

  export type AggregateNamespace = {
    _count: NamespaceCountAggregateOutputType | null
    _avg: NamespaceAvgAggregateOutputType | null
    _sum: NamespaceSumAggregateOutputType | null
    _min: NamespaceMinAggregateOutputType | null
    _max: NamespaceMaxAggregateOutputType | null
  }

  export type NamespaceAvgAggregateOutputType = {
    version: number | null
  }

  export type NamespaceSumAggregateOutputType = {
    version: number | null
  }

  export type NamespaceMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    type: $Enums.NamespaceType | null
    editable: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type NamespaceMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    type: $Enums.NamespaceType | null
    editable: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type NamespaceCountAggregateOutputType = {
    id: number
    name: number
    description: number
    type: number
    editable: number
    metadata: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    version: number
    createdBy: number
    updatedBy: number
    _all: number
  }


  export type NamespaceAvgAggregateInputType = {
    version?: true
  }

  export type NamespaceSumAggregateInputType = {
    version?: true
  }

  export type NamespaceMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    type?: true
    editable?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type NamespaceMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    type?: true
    editable?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type NamespaceCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    type?: true
    editable?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
    _all?: true
  }

  export type NamespaceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Namespace to aggregate.
     */
    where?: NamespaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Namespaces to fetch.
     */
    orderBy?: NamespaceOrderByWithRelationInput | NamespaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NamespaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Namespaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Namespaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Namespaces
    **/
    _count?: true | NamespaceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NamespaceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NamespaceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NamespaceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NamespaceMaxAggregateInputType
  }

  export type GetNamespaceAggregateType<T extends NamespaceAggregateArgs> = {
        [P in keyof T & keyof AggregateNamespace]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNamespace[P]>
      : GetScalarType<T[P], AggregateNamespace[P]>
  }




  export type NamespaceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NamespaceWhereInput
    orderBy?: NamespaceOrderByWithAggregationInput | NamespaceOrderByWithAggregationInput[]
    by: NamespaceScalarFieldEnum[] | NamespaceScalarFieldEnum
    having?: NamespaceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NamespaceCountAggregateInputType | true
    _avg?: NamespaceAvgAggregateInputType
    _sum?: NamespaceSumAggregateInputType
    _min?: NamespaceMinAggregateInputType
    _max?: NamespaceMaxAggregateInputType
  }

  export type NamespaceGroupByOutputType = {
    id: string
    name: string
    description: string | null
    type: $Enums.NamespaceType
    editable: boolean
    metadata: JsonValue
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    version: number
    createdBy: string | null
    updatedBy: string | null
    _count: NamespaceCountAggregateOutputType | null
    _avg: NamespaceAvgAggregateOutputType | null
    _sum: NamespaceSumAggregateOutputType | null
    _min: NamespaceMinAggregateOutputType | null
    _max: NamespaceMaxAggregateOutputType | null
  }

  type GetNamespaceGroupByPayload<T extends NamespaceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NamespaceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NamespaceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NamespaceGroupByOutputType[P]>
            : GetScalarType<T[P], NamespaceGroupByOutputType[P]>
        }
      >
    >


  export type NamespaceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    editable?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    taxonomies?: boolean | Namespace$taxonomiesArgs<ExtArgs>
    _count?: boolean | NamespaceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["namespace"]>

  export type NamespaceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    editable?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }, ExtArgs["result"]["namespace"]>

  export type NamespaceSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    type?: boolean
    editable?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }

  export type NamespaceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomies?: boolean | Namespace$taxonomiesArgs<ExtArgs>
    _count?: boolean | NamespaceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type NamespaceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $NamespacePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Namespace"
    objects: {
      taxonomies: Prisma.$TaxonomyPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      type: $Enums.NamespaceType
      editable: boolean
      metadata: Prisma.JsonValue
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      version: number
      createdBy: string | null
      updatedBy: string | null
    }, ExtArgs["result"]["namespace"]>
    composites: {}
  }

  type NamespaceGetPayload<S extends boolean | null | undefined | NamespaceDefaultArgs> = $Result.GetResult<Prisma.$NamespacePayload, S>

  type NamespaceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<NamespaceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: NamespaceCountAggregateInputType | true
    }

  export interface NamespaceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Namespace'], meta: { name: 'Namespace' } }
    /**
     * Find zero or one Namespace that matches the filter.
     * @param {NamespaceFindUniqueArgs} args - Arguments to find a Namespace
     * @example
     * // Get one Namespace
     * const namespace = await prisma.namespace.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NamespaceFindUniqueArgs>(args: SelectSubset<T, NamespaceFindUniqueArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Namespace that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {NamespaceFindUniqueOrThrowArgs} args - Arguments to find a Namespace
     * @example
     * // Get one Namespace
     * const namespace = await prisma.namespace.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NamespaceFindUniqueOrThrowArgs>(args: SelectSubset<T, NamespaceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Namespace that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceFindFirstArgs} args - Arguments to find a Namespace
     * @example
     * // Get one Namespace
     * const namespace = await prisma.namespace.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NamespaceFindFirstArgs>(args?: SelectSubset<T, NamespaceFindFirstArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Namespace that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceFindFirstOrThrowArgs} args - Arguments to find a Namespace
     * @example
     * // Get one Namespace
     * const namespace = await prisma.namespace.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NamespaceFindFirstOrThrowArgs>(args?: SelectSubset<T, NamespaceFindFirstOrThrowArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Namespaces that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Namespaces
     * const namespaces = await prisma.namespace.findMany()
     * 
     * // Get first 10 Namespaces
     * const namespaces = await prisma.namespace.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const namespaceWithIdOnly = await prisma.namespace.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NamespaceFindManyArgs>(args?: SelectSubset<T, NamespaceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Namespace.
     * @param {NamespaceCreateArgs} args - Arguments to create a Namespace.
     * @example
     * // Create one Namespace
     * const Namespace = await prisma.namespace.create({
     *   data: {
     *     // ... data to create a Namespace
     *   }
     * })
     * 
     */
    create<T extends NamespaceCreateArgs>(args: SelectSubset<T, NamespaceCreateArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Namespaces.
     * @param {NamespaceCreateManyArgs} args - Arguments to create many Namespaces.
     * @example
     * // Create many Namespaces
     * const namespace = await prisma.namespace.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NamespaceCreateManyArgs>(args?: SelectSubset<T, NamespaceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Namespaces and returns the data saved in the database.
     * @param {NamespaceCreateManyAndReturnArgs} args - Arguments to create many Namespaces.
     * @example
     * // Create many Namespaces
     * const namespace = await prisma.namespace.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Namespaces and only return the `id`
     * const namespaceWithIdOnly = await prisma.namespace.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends NamespaceCreateManyAndReturnArgs>(args?: SelectSubset<T, NamespaceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Namespace.
     * @param {NamespaceDeleteArgs} args - Arguments to delete one Namespace.
     * @example
     * // Delete one Namespace
     * const Namespace = await prisma.namespace.delete({
     *   where: {
     *     // ... filter to delete one Namespace
     *   }
     * })
     * 
     */
    delete<T extends NamespaceDeleteArgs>(args: SelectSubset<T, NamespaceDeleteArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Namespace.
     * @param {NamespaceUpdateArgs} args - Arguments to update one Namespace.
     * @example
     * // Update one Namespace
     * const namespace = await prisma.namespace.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NamespaceUpdateArgs>(args: SelectSubset<T, NamespaceUpdateArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Namespaces.
     * @param {NamespaceDeleteManyArgs} args - Arguments to filter Namespaces to delete.
     * @example
     * // Delete a few Namespaces
     * const { count } = await prisma.namespace.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NamespaceDeleteManyArgs>(args?: SelectSubset<T, NamespaceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Namespaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Namespaces
     * const namespace = await prisma.namespace.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NamespaceUpdateManyArgs>(args: SelectSubset<T, NamespaceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Namespace.
     * @param {NamespaceUpsertArgs} args - Arguments to update or create a Namespace.
     * @example
     * // Update or create a Namespace
     * const namespace = await prisma.namespace.upsert({
     *   create: {
     *     // ... data to create a Namespace
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Namespace we want to update
     *   }
     * })
     */
    upsert<T extends NamespaceUpsertArgs>(args: SelectSubset<T, NamespaceUpsertArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Namespaces.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceCountArgs} args - Arguments to filter Namespaces to count.
     * @example
     * // Count the number of Namespaces
     * const count = await prisma.namespace.count({
     *   where: {
     *     // ... the filter for the Namespaces we want to count
     *   }
     * })
    **/
    count<T extends NamespaceCountArgs>(
      args?: Subset<T, NamespaceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NamespaceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Namespace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NamespaceAggregateArgs>(args: Subset<T, NamespaceAggregateArgs>): Prisma.PrismaPromise<GetNamespaceAggregateType<T>>

    /**
     * Group by Namespace.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NamespaceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NamespaceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NamespaceGroupByArgs['orderBy'] }
        : { orderBy?: NamespaceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NamespaceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNamespaceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Namespace model
   */
  readonly fields: NamespaceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Namespace.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NamespaceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    taxonomies<T extends Namespace$taxonomiesArgs<ExtArgs> = {}>(args?: Subset<T, Namespace$taxonomiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Namespace model
   */ 
  interface NamespaceFieldRefs {
    readonly id: FieldRef<"Namespace", 'String'>
    readonly name: FieldRef<"Namespace", 'String'>
    readonly description: FieldRef<"Namespace", 'String'>
    readonly type: FieldRef<"Namespace", 'NamespaceType'>
    readonly editable: FieldRef<"Namespace", 'Boolean'>
    readonly metadata: FieldRef<"Namespace", 'Json'>
    readonly createdAt: FieldRef<"Namespace", 'DateTime'>
    readonly updatedAt: FieldRef<"Namespace", 'DateTime'>
    readonly deletedAt: FieldRef<"Namespace", 'DateTime'>
    readonly version: FieldRef<"Namespace", 'Int'>
    readonly createdBy: FieldRef<"Namespace", 'String'>
    readonly updatedBy: FieldRef<"Namespace", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Namespace findUnique
   */
  export type NamespaceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * Filter, which Namespace to fetch.
     */
    where: NamespaceWhereUniqueInput
  }

  /**
   * Namespace findUniqueOrThrow
   */
  export type NamespaceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * Filter, which Namespace to fetch.
     */
    where: NamespaceWhereUniqueInput
  }

  /**
   * Namespace findFirst
   */
  export type NamespaceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * Filter, which Namespace to fetch.
     */
    where?: NamespaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Namespaces to fetch.
     */
    orderBy?: NamespaceOrderByWithRelationInput | NamespaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Namespaces.
     */
    cursor?: NamespaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Namespaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Namespaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Namespaces.
     */
    distinct?: NamespaceScalarFieldEnum | NamespaceScalarFieldEnum[]
  }

  /**
   * Namespace findFirstOrThrow
   */
  export type NamespaceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * Filter, which Namespace to fetch.
     */
    where?: NamespaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Namespaces to fetch.
     */
    orderBy?: NamespaceOrderByWithRelationInput | NamespaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Namespaces.
     */
    cursor?: NamespaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Namespaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Namespaces.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Namespaces.
     */
    distinct?: NamespaceScalarFieldEnum | NamespaceScalarFieldEnum[]
  }

  /**
   * Namespace findMany
   */
  export type NamespaceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * Filter, which Namespaces to fetch.
     */
    where?: NamespaceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Namespaces to fetch.
     */
    orderBy?: NamespaceOrderByWithRelationInput | NamespaceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Namespaces.
     */
    cursor?: NamespaceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Namespaces from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Namespaces.
     */
    skip?: number
    distinct?: NamespaceScalarFieldEnum | NamespaceScalarFieldEnum[]
  }

  /**
   * Namespace create
   */
  export type NamespaceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * The data needed to create a Namespace.
     */
    data: XOR<NamespaceCreateInput, NamespaceUncheckedCreateInput>
  }

  /**
   * Namespace createMany
   */
  export type NamespaceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Namespaces.
     */
    data: NamespaceCreateManyInput | NamespaceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Namespace createManyAndReturn
   */
  export type NamespaceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Namespaces.
     */
    data: NamespaceCreateManyInput | NamespaceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Namespace update
   */
  export type NamespaceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * The data needed to update a Namespace.
     */
    data: XOR<NamespaceUpdateInput, NamespaceUncheckedUpdateInput>
    /**
     * Choose, which Namespace to update.
     */
    where: NamespaceWhereUniqueInput
  }

  /**
   * Namespace updateMany
   */
  export type NamespaceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Namespaces.
     */
    data: XOR<NamespaceUpdateManyMutationInput, NamespaceUncheckedUpdateManyInput>
    /**
     * Filter which Namespaces to update
     */
    where?: NamespaceWhereInput
  }

  /**
   * Namespace upsert
   */
  export type NamespaceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * The filter to search for the Namespace to update in case it exists.
     */
    where: NamespaceWhereUniqueInput
    /**
     * In case the Namespace found by the `where` argument doesn't exist, create a new Namespace with this data.
     */
    create: XOR<NamespaceCreateInput, NamespaceUncheckedCreateInput>
    /**
     * In case the Namespace was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NamespaceUpdateInput, NamespaceUncheckedUpdateInput>
  }

  /**
   * Namespace delete
   */
  export type NamespaceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
    /**
     * Filter which Namespace to delete.
     */
    where: NamespaceWhereUniqueInput
  }

  /**
   * Namespace deleteMany
   */
  export type NamespaceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Namespaces to delete
     */
    where?: NamespaceWhereInput
  }

  /**
   * Namespace.taxonomies
   */
  export type Namespace$taxonomiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    where?: TaxonomyWhereInput
    orderBy?: TaxonomyOrderByWithRelationInput | TaxonomyOrderByWithRelationInput[]
    cursor?: TaxonomyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TaxonomyScalarFieldEnum | TaxonomyScalarFieldEnum[]
  }

  /**
   * Namespace without action
   */
  export type NamespaceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Namespace
     */
    select?: NamespaceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NamespaceInclude<ExtArgs> | null
  }


  /**
   * Model Taxonomy
   */

  export type AggregateTaxonomy = {
    _count: TaxonomyCountAggregateOutputType | null
    _avg: TaxonomyAvgAggregateOutputType | null
    _sum: TaxonomySumAggregateOutputType | null
    _min: TaxonomyMinAggregateOutputType | null
    _max: TaxonomyMaxAggregateOutputType | null
  }

  export type TaxonomyAvgAggregateOutputType = {
    version: number | null
  }

  export type TaxonomySumAggregateOutputType = {
    version: number | null
  }

  export type TaxonomyMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    namespace: string | null
    entityType: string | null
    name: string | null
    description: string | null
    status: $Enums.TaxonomyStatus | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type TaxonomyMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    namespace: string | null
    entityType: string | null
    name: string | null
    description: string | null
    status: $Enums.TaxonomyStatus | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type TaxonomyCountAggregateOutputType = {
    id: number
    tenantId: number
    namespace: number
    entityType: number
    name: number
    description: number
    status: number
    metadata: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    version: number
    createdBy: number
    updatedBy: number
    _all: number
  }


  export type TaxonomyAvgAggregateInputType = {
    version?: true
  }

  export type TaxonomySumAggregateInputType = {
    version?: true
  }

  export type TaxonomyMinAggregateInputType = {
    id?: true
    tenantId?: true
    namespace?: true
    entityType?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type TaxonomyMaxAggregateInputType = {
    id?: true
    tenantId?: true
    namespace?: true
    entityType?: true
    name?: true
    description?: true
    status?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type TaxonomyCountAggregateInputType = {
    id?: true
    tenantId?: true
    namespace?: true
    entityType?: true
    name?: true
    description?: true
    status?: true
    metadata?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
    _all?: true
  }

  export type TaxonomyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Taxonomy to aggregate.
     */
    where?: TaxonomyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Taxonomies to fetch.
     */
    orderBy?: TaxonomyOrderByWithRelationInput | TaxonomyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TaxonomyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Taxonomies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Taxonomies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Taxonomies
    **/
    _count?: true | TaxonomyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TaxonomyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TaxonomySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TaxonomyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TaxonomyMaxAggregateInputType
  }

  export type GetTaxonomyAggregateType<T extends TaxonomyAggregateArgs> = {
        [P in keyof T & keyof AggregateTaxonomy]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTaxonomy[P]>
      : GetScalarType<T[P], AggregateTaxonomy[P]>
  }




  export type TaxonomyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaxonomyWhereInput
    orderBy?: TaxonomyOrderByWithAggregationInput | TaxonomyOrderByWithAggregationInput[]
    by: TaxonomyScalarFieldEnum[] | TaxonomyScalarFieldEnum
    having?: TaxonomyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TaxonomyCountAggregateInputType | true
    _avg?: TaxonomyAvgAggregateInputType
    _sum?: TaxonomySumAggregateInputType
    _min?: TaxonomyMinAggregateInputType
    _max?: TaxonomyMaxAggregateInputType
  }

  export type TaxonomyGroupByOutputType = {
    id: string
    tenantId: string
    namespace: string
    entityType: string
    name: string
    description: string | null
    status: $Enums.TaxonomyStatus
    metadata: JsonValue
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    version: number
    createdBy: string | null
    updatedBy: string | null
    _count: TaxonomyCountAggregateOutputType | null
    _avg: TaxonomyAvgAggregateOutputType | null
    _sum: TaxonomySumAggregateOutputType | null
    _min: TaxonomyMinAggregateOutputType | null
    _max: TaxonomyMaxAggregateOutputType | null
  }

  type GetTaxonomyGroupByPayload<T extends TaxonomyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TaxonomyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TaxonomyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TaxonomyGroupByOutputType[P]>
            : GetScalarType<T[P], TaxonomyGroupByOutputType[P]>
        }
      >
    >


  export type TaxonomySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    namespace?: boolean
    entityType?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    namespaceRef?: boolean | NamespaceDefaultArgs<ExtArgs>
    categories?: boolean | Taxonomy$categoriesArgs<ExtArgs>
    healthMetrics?: boolean | Taxonomy$healthMetricsArgs<ExtArgs>
    _count?: boolean | TaxonomyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomy"]>

  export type TaxonomySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    namespace?: boolean
    entityType?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    namespaceRef?: boolean | NamespaceDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomy"]>

  export type TaxonomySelectScalar = {
    id?: boolean
    tenantId?: boolean
    namespace?: boolean
    entityType?: boolean
    name?: boolean
    description?: boolean
    status?: boolean
    metadata?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }

  export type TaxonomyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    namespaceRef?: boolean | NamespaceDefaultArgs<ExtArgs>
    categories?: boolean | Taxonomy$categoriesArgs<ExtArgs>
    healthMetrics?: boolean | Taxonomy$healthMetricsArgs<ExtArgs>
    _count?: boolean | TaxonomyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TaxonomyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    namespaceRef?: boolean | NamespaceDefaultArgs<ExtArgs>
  }

  export type $TaxonomyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Taxonomy"
    objects: {
      namespaceRef: Prisma.$NamespacePayload<ExtArgs>
      categories: Prisma.$CategoryPayload<ExtArgs>[]
      healthMetrics: Prisma.$TaxonomyHealthMetricPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      namespace: string
      entityType: string
      name: string
      description: string | null
      status: $Enums.TaxonomyStatus
      metadata: Prisma.JsonValue
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      version: number
      createdBy: string | null
      updatedBy: string | null
    }, ExtArgs["result"]["taxonomy"]>
    composites: {}
  }

  type TaxonomyGetPayload<S extends boolean | null | undefined | TaxonomyDefaultArgs> = $Result.GetResult<Prisma.$TaxonomyPayload, S>

  type TaxonomyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TaxonomyFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TaxonomyCountAggregateInputType | true
    }

  export interface TaxonomyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Taxonomy'], meta: { name: 'Taxonomy' } }
    /**
     * Find zero or one Taxonomy that matches the filter.
     * @param {TaxonomyFindUniqueArgs} args - Arguments to find a Taxonomy
     * @example
     * // Get one Taxonomy
     * const taxonomy = await prisma.taxonomy.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TaxonomyFindUniqueArgs>(args: SelectSubset<T, TaxonomyFindUniqueArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Taxonomy that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TaxonomyFindUniqueOrThrowArgs} args - Arguments to find a Taxonomy
     * @example
     * // Get one Taxonomy
     * const taxonomy = await prisma.taxonomy.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TaxonomyFindUniqueOrThrowArgs>(args: SelectSubset<T, TaxonomyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Taxonomy that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyFindFirstArgs} args - Arguments to find a Taxonomy
     * @example
     * // Get one Taxonomy
     * const taxonomy = await prisma.taxonomy.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TaxonomyFindFirstArgs>(args?: SelectSubset<T, TaxonomyFindFirstArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Taxonomy that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyFindFirstOrThrowArgs} args - Arguments to find a Taxonomy
     * @example
     * // Get one Taxonomy
     * const taxonomy = await prisma.taxonomy.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TaxonomyFindFirstOrThrowArgs>(args?: SelectSubset<T, TaxonomyFindFirstOrThrowArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Taxonomies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Taxonomies
     * const taxonomies = await prisma.taxonomy.findMany()
     * 
     * // Get first 10 Taxonomies
     * const taxonomies = await prisma.taxonomy.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const taxonomyWithIdOnly = await prisma.taxonomy.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TaxonomyFindManyArgs>(args?: SelectSubset<T, TaxonomyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Taxonomy.
     * @param {TaxonomyCreateArgs} args - Arguments to create a Taxonomy.
     * @example
     * // Create one Taxonomy
     * const Taxonomy = await prisma.taxonomy.create({
     *   data: {
     *     // ... data to create a Taxonomy
     *   }
     * })
     * 
     */
    create<T extends TaxonomyCreateArgs>(args: SelectSubset<T, TaxonomyCreateArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Taxonomies.
     * @param {TaxonomyCreateManyArgs} args - Arguments to create many Taxonomies.
     * @example
     * // Create many Taxonomies
     * const taxonomy = await prisma.taxonomy.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TaxonomyCreateManyArgs>(args?: SelectSubset<T, TaxonomyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Taxonomies and returns the data saved in the database.
     * @param {TaxonomyCreateManyAndReturnArgs} args - Arguments to create many Taxonomies.
     * @example
     * // Create many Taxonomies
     * const taxonomy = await prisma.taxonomy.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Taxonomies and only return the `id`
     * const taxonomyWithIdOnly = await prisma.taxonomy.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TaxonomyCreateManyAndReturnArgs>(args?: SelectSubset<T, TaxonomyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Taxonomy.
     * @param {TaxonomyDeleteArgs} args - Arguments to delete one Taxonomy.
     * @example
     * // Delete one Taxonomy
     * const Taxonomy = await prisma.taxonomy.delete({
     *   where: {
     *     // ... filter to delete one Taxonomy
     *   }
     * })
     * 
     */
    delete<T extends TaxonomyDeleteArgs>(args: SelectSubset<T, TaxonomyDeleteArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Taxonomy.
     * @param {TaxonomyUpdateArgs} args - Arguments to update one Taxonomy.
     * @example
     * // Update one Taxonomy
     * const taxonomy = await prisma.taxonomy.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TaxonomyUpdateArgs>(args: SelectSubset<T, TaxonomyUpdateArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Taxonomies.
     * @param {TaxonomyDeleteManyArgs} args - Arguments to filter Taxonomies to delete.
     * @example
     * // Delete a few Taxonomies
     * const { count } = await prisma.taxonomy.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TaxonomyDeleteManyArgs>(args?: SelectSubset<T, TaxonomyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Taxonomies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Taxonomies
     * const taxonomy = await prisma.taxonomy.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TaxonomyUpdateManyArgs>(args: SelectSubset<T, TaxonomyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Taxonomy.
     * @param {TaxonomyUpsertArgs} args - Arguments to update or create a Taxonomy.
     * @example
     * // Update or create a Taxonomy
     * const taxonomy = await prisma.taxonomy.upsert({
     *   create: {
     *     // ... data to create a Taxonomy
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Taxonomy we want to update
     *   }
     * })
     */
    upsert<T extends TaxonomyUpsertArgs>(args: SelectSubset<T, TaxonomyUpsertArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Taxonomies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyCountArgs} args - Arguments to filter Taxonomies to count.
     * @example
     * // Count the number of Taxonomies
     * const count = await prisma.taxonomy.count({
     *   where: {
     *     // ... the filter for the Taxonomies we want to count
     *   }
     * })
    **/
    count<T extends TaxonomyCountArgs>(
      args?: Subset<T, TaxonomyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TaxonomyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Taxonomy.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TaxonomyAggregateArgs>(args: Subset<T, TaxonomyAggregateArgs>): Prisma.PrismaPromise<GetTaxonomyAggregateType<T>>

    /**
     * Group by Taxonomy.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TaxonomyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TaxonomyGroupByArgs['orderBy'] }
        : { orderBy?: TaxonomyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TaxonomyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaxonomyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Taxonomy model
   */
  readonly fields: TaxonomyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Taxonomy.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TaxonomyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    namespaceRef<T extends NamespaceDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NamespaceDefaultArgs<ExtArgs>>): Prisma__NamespaceClient<$Result.GetResult<Prisma.$NamespacePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    categories<T extends Taxonomy$categoriesArgs<ExtArgs> = {}>(args?: Subset<T, Taxonomy$categoriesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findMany"> | Null>
    healthMetrics<T extends Taxonomy$healthMetricsArgs<ExtArgs> = {}>(args?: Subset<T, Taxonomy$healthMetricsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Taxonomy model
   */ 
  interface TaxonomyFieldRefs {
    readonly id: FieldRef<"Taxonomy", 'String'>
    readonly tenantId: FieldRef<"Taxonomy", 'String'>
    readonly namespace: FieldRef<"Taxonomy", 'String'>
    readonly entityType: FieldRef<"Taxonomy", 'String'>
    readonly name: FieldRef<"Taxonomy", 'String'>
    readonly description: FieldRef<"Taxonomy", 'String'>
    readonly status: FieldRef<"Taxonomy", 'TaxonomyStatus'>
    readonly metadata: FieldRef<"Taxonomy", 'Json'>
    readonly createdAt: FieldRef<"Taxonomy", 'DateTime'>
    readonly updatedAt: FieldRef<"Taxonomy", 'DateTime'>
    readonly deletedAt: FieldRef<"Taxonomy", 'DateTime'>
    readonly version: FieldRef<"Taxonomy", 'Int'>
    readonly createdBy: FieldRef<"Taxonomy", 'String'>
    readonly updatedBy: FieldRef<"Taxonomy", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Taxonomy findUnique
   */
  export type TaxonomyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * Filter, which Taxonomy to fetch.
     */
    where: TaxonomyWhereUniqueInput
  }

  /**
   * Taxonomy findUniqueOrThrow
   */
  export type TaxonomyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * Filter, which Taxonomy to fetch.
     */
    where: TaxonomyWhereUniqueInput
  }

  /**
   * Taxonomy findFirst
   */
  export type TaxonomyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * Filter, which Taxonomy to fetch.
     */
    where?: TaxonomyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Taxonomies to fetch.
     */
    orderBy?: TaxonomyOrderByWithRelationInput | TaxonomyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Taxonomies.
     */
    cursor?: TaxonomyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Taxonomies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Taxonomies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Taxonomies.
     */
    distinct?: TaxonomyScalarFieldEnum | TaxonomyScalarFieldEnum[]
  }

  /**
   * Taxonomy findFirstOrThrow
   */
  export type TaxonomyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * Filter, which Taxonomy to fetch.
     */
    where?: TaxonomyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Taxonomies to fetch.
     */
    orderBy?: TaxonomyOrderByWithRelationInput | TaxonomyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Taxonomies.
     */
    cursor?: TaxonomyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Taxonomies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Taxonomies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Taxonomies.
     */
    distinct?: TaxonomyScalarFieldEnum | TaxonomyScalarFieldEnum[]
  }

  /**
   * Taxonomy findMany
   */
  export type TaxonomyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * Filter, which Taxonomies to fetch.
     */
    where?: TaxonomyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Taxonomies to fetch.
     */
    orderBy?: TaxonomyOrderByWithRelationInput | TaxonomyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Taxonomies.
     */
    cursor?: TaxonomyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Taxonomies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Taxonomies.
     */
    skip?: number
    distinct?: TaxonomyScalarFieldEnum | TaxonomyScalarFieldEnum[]
  }

  /**
   * Taxonomy create
   */
  export type TaxonomyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * The data needed to create a Taxonomy.
     */
    data: XOR<TaxonomyCreateInput, TaxonomyUncheckedCreateInput>
  }

  /**
   * Taxonomy createMany
   */
  export type TaxonomyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Taxonomies.
     */
    data: TaxonomyCreateManyInput | TaxonomyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Taxonomy createManyAndReturn
   */
  export type TaxonomyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Taxonomies.
     */
    data: TaxonomyCreateManyInput | TaxonomyCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Taxonomy update
   */
  export type TaxonomyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * The data needed to update a Taxonomy.
     */
    data: XOR<TaxonomyUpdateInput, TaxonomyUncheckedUpdateInput>
    /**
     * Choose, which Taxonomy to update.
     */
    where: TaxonomyWhereUniqueInput
  }

  /**
   * Taxonomy updateMany
   */
  export type TaxonomyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Taxonomies.
     */
    data: XOR<TaxonomyUpdateManyMutationInput, TaxonomyUncheckedUpdateManyInput>
    /**
     * Filter which Taxonomies to update
     */
    where?: TaxonomyWhereInput
  }

  /**
   * Taxonomy upsert
   */
  export type TaxonomyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * The filter to search for the Taxonomy to update in case it exists.
     */
    where: TaxonomyWhereUniqueInput
    /**
     * In case the Taxonomy found by the `where` argument doesn't exist, create a new Taxonomy with this data.
     */
    create: XOR<TaxonomyCreateInput, TaxonomyUncheckedCreateInput>
    /**
     * In case the Taxonomy was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TaxonomyUpdateInput, TaxonomyUncheckedUpdateInput>
  }

  /**
   * Taxonomy delete
   */
  export type TaxonomyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
    /**
     * Filter which Taxonomy to delete.
     */
    where: TaxonomyWhereUniqueInput
  }

  /**
   * Taxonomy deleteMany
   */
  export type TaxonomyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Taxonomies to delete
     */
    where?: TaxonomyWhereInput
  }

  /**
   * Taxonomy.categories
   */
  export type Taxonomy$categoriesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    where?: CategoryWhereInput
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    cursor?: CategoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Taxonomy.healthMetrics
   */
  export type Taxonomy$healthMetricsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    where?: TaxonomyHealthMetricWhereInput
    orderBy?: TaxonomyHealthMetricOrderByWithRelationInput | TaxonomyHealthMetricOrderByWithRelationInput[]
    cursor?: TaxonomyHealthMetricWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TaxonomyHealthMetricScalarFieldEnum | TaxonomyHealthMetricScalarFieldEnum[]
  }

  /**
   * Taxonomy without action
   */
  export type TaxonomyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Taxonomy
     */
    select?: TaxonomySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyInclude<ExtArgs> | null
  }


  /**
   * Model Category
   */

  export type AggregateCategory = {
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  export type CategoryAvgAggregateOutputType = {
    level: number | null
    sortOrder: number | null
    confidenceScore: Decimal | null
    version: number | null
  }

  export type CategorySumAggregateOutputType = {
    level: number | null
    sortOrder: number | null
    confidenceScore: Decimal | null
    version: number | null
  }

  export type CategoryMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    taxonomyId: string | null
    parentId: string | null
    name: string | null
    slug: string | null
    description: string | null
    level: number | null
    path: string | null
    sortOrder: number | null
    isLeaf: boolean | null
    iconUrl: string | null
    color: string | null
    aiGenerated: boolean | null
    confidenceScore: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type CategoryMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    taxonomyId: string | null
    parentId: string | null
    name: string | null
    slug: string | null
    description: string | null
    level: number | null
    path: string | null
    sortOrder: number | null
    isLeaf: boolean | null
    iconUrl: string | null
    color: string | null
    aiGenerated: boolean | null
    confidenceScore: Decimal | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type CategoryCountAggregateOutputType = {
    id: number
    tenantId: number
    taxonomyId: number
    parentId: number
    name: number
    slug: number
    description: number
    level: number
    path: number
    sortOrder: number
    isLeaf: number
    metadata: number
    iconUrl: number
    color: number
    synonyms: number
    aiGenerated: number
    confidenceScore: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    version: number
    createdBy: number
    updatedBy: number
    _all: number
  }


  export type CategoryAvgAggregateInputType = {
    level?: true
    sortOrder?: true
    confidenceScore?: true
    version?: true
  }

  export type CategorySumAggregateInputType = {
    level?: true
    sortOrder?: true
    confidenceScore?: true
    version?: true
  }

  export type CategoryMinAggregateInputType = {
    id?: true
    tenantId?: true
    taxonomyId?: true
    parentId?: true
    name?: true
    slug?: true
    description?: true
    level?: true
    path?: true
    sortOrder?: true
    isLeaf?: true
    iconUrl?: true
    color?: true
    aiGenerated?: true
    confidenceScore?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type CategoryMaxAggregateInputType = {
    id?: true
    tenantId?: true
    taxonomyId?: true
    parentId?: true
    name?: true
    slug?: true
    description?: true
    level?: true
    path?: true
    sortOrder?: true
    isLeaf?: true
    iconUrl?: true
    color?: true
    aiGenerated?: true
    confidenceScore?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type CategoryCountAggregateInputType = {
    id?: true
    tenantId?: true
    taxonomyId?: true
    parentId?: true
    name?: true
    slug?: true
    description?: true
    level?: true
    path?: true
    sortOrder?: true
    isLeaf?: true
    metadata?: true
    iconUrl?: true
    color?: true
    synonyms?: true
    aiGenerated?: true
    confidenceScore?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
    _all?: true
  }

  export type CategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Category to aggregate.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Categories
    **/
    _count?: true | CategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategoryMaxAggregateInputType
  }

  export type GetCategoryAggregateType<T extends CategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategory[P]>
      : GetScalarType<T[P], AggregateCategory[P]>
  }




  export type CategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryWhereInput
    orderBy?: CategoryOrderByWithAggregationInput | CategoryOrderByWithAggregationInput[]
    by: CategoryScalarFieldEnum[] | CategoryScalarFieldEnum
    having?: CategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategoryCountAggregateInputType | true
    _avg?: CategoryAvgAggregateInputType
    _sum?: CategorySumAggregateInputType
    _min?: CategoryMinAggregateInputType
    _max?: CategoryMaxAggregateInputType
  }

  export type CategoryGroupByOutputType = {
    id: string
    tenantId: string
    taxonomyId: string
    parentId: string | null
    name: string
    slug: string
    description: string | null
    level: number
    path: string
    sortOrder: number
    isLeaf: boolean
    metadata: JsonValue
    iconUrl: string | null
    color: string | null
    synonyms: string[]
    aiGenerated: boolean
    confidenceScore: Decimal | null
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    version: number
    createdBy: string | null
    updatedBy: string | null
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  type GetCategoryGroupByPayload<T extends CategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategoryGroupByOutputType[P]>
            : GetScalarType<T[P], CategoryGroupByOutputType[P]>
        }
      >
    >


  export type CategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    taxonomyId?: boolean
    parentId?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    level?: boolean
    path?: boolean
    sortOrder?: boolean
    isLeaf?: boolean
    metadata?: boolean
    iconUrl?: boolean
    color?: boolean
    synonyms?: boolean
    aiGenerated?: boolean
    confidenceScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
    parent?: boolean | Category$parentArgs<ExtArgs>
    children?: boolean | Category$childrenArgs<ExtArgs>
    classifications?: boolean | Category$classificationsArgs<ExtArgs>
    usageStats?: boolean | Category$usageStatsArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["category"]>

  export type CategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    taxonomyId?: boolean
    parentId?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    level?: boolean
    path?: boolean
    sortOrder?: boolean
    isLeaf?: boolean
    metadata?: boolean
    iconUrl?: boolean
    color?: boolean
    synonyms?: boolean
    aiGenerated?: boolean
    confidenceScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
    parent?: boolean | Category$parentArgs<ExtArgs>
  }, ExtArgs["result"]["category"]>

  export type CategorySelectScalar = {
    id?: boolean
    tenantId?: boolean
    taxonomyId?: boolean
    parentId?: boolean
    name?: boolean
    slug?: boolean
    description?: boolean
    level?: boolean
    path?: boolean
    sortOrder?: boolean
    isLeaf?: boolean
    metadata?: boolean
    iconUrl?: boolean
    color?: boolean
    synonyms?: boolean
    aiGenerated?: boolean
    confidenceScore?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }

  export type CategoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
    parent?: boolean | Category$parentArgs<ExtArgs>
    children?: boolean | Category$childrenArgs<ExtArgs>
    classifications?: boolean | Category$classificationsArgs<ExtArgs>
    usageStats?: boolean | Category$usageStatsArgs<ExtArgs>
    _count?: boolean | CategoryCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CategoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
    parent?: boolean | Category$parentArgs<ExtArgs>
  }

  export type $CategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Category"
    objects: {
      taxonomy: Prisma.$TaxonomyPayload<ExtArgs>
      parent: Prisma.$CategoryPayload<ExtArgs> | null
      children: Prisma.$CategoryPayload<ExtArgs>[]
      classifications: Prisma.$ClassificationPayload<ExtArgs>[]
      usageStats: Prisma.$CategoryUsageStatPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      taxonomyId: string
      parentId: string | null
      name: string
      slug: string
      description: string | null
      level: number
      path: string
      sortOrder: number
      isLeaf: boolean
      metadata: Prisma.JsonValue
      iconUrl: string | null
      color: string | null
      synonyms: string[]
      aiGenerated: boolean
      confidenceScore: Prisma.Decimal | null
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      version: number
      createdBy: string | null
      updatedBy: string | null
    }, ExtArgs["result"]["category"]>
    composites: {}
  }

  type CategoryGetPayload<S extends boolean | null | undefined | CategoryDefaultArgs> = $Result.GetResult<Prisma.$CategoryPayload, S>

  type CategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CategoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CategoryCountAggregateInputType | true
    }

  export interface CategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Category'], meta: { name: 'Category' } }
    /**
     * Find zero or one Category that matches the filter.
     * @param {CategoryFindUniqueArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CategoryFindUniqueArgs>(args: SelectSubset<T, CategoryFindUniqueArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Category that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CategoryFindUniqueOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, CategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Category that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CategoryFindFirstArgs>(args?: SelectSubset<T, CategoryFindFirstArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Category that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, CategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Categories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Categories
     * const categories = await prisma.category.findMany()
     * 
     * // Get first 10 Categories
     * const categories = await prisma.category.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const categoryWithIdOnly = await prisma.category.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CategoryFindManyArgs>(args?: SelectSubset<T, CategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Category.
     * @param {CategoryCreateArgs} args - Arguments to create a Category.
     * @example
     * // Create one Category
     * const Category = await prisma.category.create({
     *   data: {
     *     // ... data to create a Category
     *   }
     * })
     * 
     */
    create<T extends CategoryCreateArgs>(args: SelectSubset<T, CategoryCreateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Categories.
     * @param {CategoryCreateManyArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CategoryCreateManyArgs>(args?: SelectSubset<T, CategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Categories and returns the data saved in the database.
     * @param {CategoryCreateManyAndReturnArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Categories and only return the `id`
     * const categoryWithIdOnly = await prisma.category.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, CategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Category.
     * @param {CategoryDeleteArgs} args - Arguments to delete one Category.
     * @example
     * // Delete one Category
     * const Category = await prisma.category.delete({
     *   where: {
     *     // ... filter to delete one Category
     *   }
     * })
     * 
     */
    delete<T extends CategoryDeleteArgs>(args: SelectSubset<T, CategoryDeleteArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Category.
     * @param {CategoryUpdateArgs} args - Arguments to update one Category.
     * @example
     * // Update one Category
     * const category = await prisma.category.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CategoryUpdateArgs>(args: SelectSubset<T, CategoryUpdateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Categories.
     * @param {CategoryDeleteManyArgs} args - Arguments to filter Categories to delete.
     * @example
     * // Delete a few Categories
     * const { count } = await prisma.category.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CategoryDeleteManyArgs>(args?: SelectSubset<T, CategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Categories
     * const category = await prisma.category.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CategoryUpdateManyArgs>(args: SelectSubset<T, CategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Category.
     * @param {CategoryUpsertArgs} args - Arguments to update or create a Category.
     * @example
     * // Update or create a Category
     * const category = await prisma.category.upsert({
     *   create: {
     *     // ... data to create a Category
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Category we want to update
     *   }
     * })
     */
    upsert<T extends CategoryUpsertArgs>(args: SelectSubset<T, CategoryUpsertArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryCountArgs} args - Arguments to filter Categories to count.
     * @example
     * // Count the number of Categories
     * const count = await prisma.category.count({
     *   where: {
     *     // ... the filter for the Categories we want to count
     *   }
     * })
    **/
    count<T extends CategoryCountArgs>(
      args?: Subset<T, CategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CategoryAggregateArgs>(args: Subset<T, CategoryAggregateArgs>): Prisma.PrismaPromise<GetCategoryAggregateType<T>>

    /**
     * Group by Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CategoryGroupByArgs['orderBy'] }
        : { orderBy?: CategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Category model
   */
  readonly fields: CategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Category.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    taxonomy<T extends TaxonomyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TaxonomyDefaultArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    parent<T extends Category$parentArgs<ExtArgs> = {}>(args?: Subset<T, Category$parentArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    children<T extends Category$childrenArgs<ExtArgs> = {}>(args?: Subset<T, Category$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findMany"> | Null>
    classifications<T extends Category$classificationsArgs<ExtArgs> = {}>(args?: Subset<T, Category$classificationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findMany"> | Null>
    usageStats<T extends Category$usageStatsArgs<ExtArgs> = {}>(args?: Subset<T, Category$usageStatsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Category model
   */ 
  interface CategoryFieldRefs {
    readonly id: FieldRef<"Category", 'String'>
    readonly tenantId: FieldRef<"Category", 'String'>
    readonly taxonomyId: FieldRef<"Category", 'String'>
    readonly parentId: FieldRef<"Category", 'String'>
    readonly name: FieldRef<"Category", 'String'>
    readonly slug: FieldRef<"Category", 'String'>
    readonly description: FieldRef<"Category", 'String'>
    readonly level: FieldRef<"Category", 'Int'>
    readonly path: FieldRef<"Category", 'String'>
    readonly sortOrder: FieldRef<"Category", 'Int'>
    readonly isLeaf: FieldRef<"Category", 'Boolean'>
    readonly metadata: FieldRef<"Category", 'Json'>
    readonly iconUrl: FieldRef<"Category", 'String'>
    readonly color: FieldRef<"Category", 'String'>
    readonly synonyms: FieldRef<"Category", 'String[]'>
    readonly aiGenerated: FieldRef<"Category", 'Boolean'>
    readonly confidenceScore: FieldRef<"Category", 'Decimal'>
    readonly createdAt: FieldRef<"Category", 'DateTime'>
    readonly updatedAt: FieldRef<"Category", 'DateTime'>
    readonly deletedAt: FieldRef<"Category", 'DateTime'>
    readonly version: FieldRef<"Category", 'Int'>
    readonly createdBy: FieldRef<"Category", 'String'>
    readonly updatedBy: FieldRef<"Category", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Category findUnique
   */
  export type CategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findUniqueOrThrow
   */
  export type CategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findFirst
   */
  export type CategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findFirstOrThrow
   */
  export type CategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findMany
   */
  export type CategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter, which Categories to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category create
   */
  export type CategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The data needed to create a Category.
     */
    data: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
  }

  /**
   * Category createMany
   */
  export type CategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Category createManyAndReturn
   */
  export type CategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Category update
   */
  export type CategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The data needed to update a Category.
     */
    data: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
    /**
     * Choose, which Category to update.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category updateMany
   */
  export type CategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Categories.
     */
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyInput>
    /**
     * Filter which Categories to update
     */
    where?: CategoryWhereInput
  }

  /**
   * Category upsert
   */
  export type CategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * The filter to search for the Category to update in case it exists.
     */
    where: CategoryWhereUniqueInput
    /**
     * In case the Category found by the `where` argument doesn't exist, create a new Category with this data.
     */
    create: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
    /**
     * In case the Category was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
  }

  /**
   * Category delete
   */
  export type CategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    /**
     * Filter which Category to delete.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category deleteMany
   */
  export type CategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Categories to delete
     */
    where?: CategoryWhereInput
  }

  /**
   * Category.parent
   */
  export type Category$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    where?: CategoryWhereInput
  }

  /**
   * Category.children
   */
  export type Category$childrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
    where?: CategoryWhereInput
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    cursor?: CategoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category.classifications
   */
  export type Category$classificationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    where?: ClassificationWhereInput
    orderBy?: ClassificationOrderByWithRelationInput | ClassificationOrderByWithRelationInput[]
    cursor?: ClassificationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ClassificationScalarFieldEnum | ClassificationScalarFieldEnum[]
  }

  /**
   * Category.usageStats
   */
  export type Category$usageStatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    where?: CategoryUsageStatWhereInput
    orderBy?: CategoryUsageStatOrderByWithRelationInput | CategoryUsageStatOrderByWithRelationInput[]
    cursor?: CategoryUsageStatWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CategoryUsageStatScalarFieldEnum | CategoryUsageStatScalarFieldEnum[]
  }

  /**
   * Category without action
   */
  export type CategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryInclude<ExtArgs> | null
  }


  /**
   * Model Classification
   */

  export type AggregateClassification = {
    _count: ClassificationCountAggregateOutputType | null
    _avg: ClassificationAvgAggregateOutputType | null
    _sum: ClassificationSumAggregateOutputType | null
    _min: ClassificationMinAggregateOutputType | null
    _max: ClassificationMaxAggregateOutputType | null
  }

  export type ClassificationAvgAggregateOutputType = {
    confidenceScore: Decimal | null
    version: number | null
  }

  export type ClassificationSumAggregateOutputType = {
    confidenceScore: Decimal | null
    version: number | null
  }

  export type ClassificationMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    entityType: string | null
    entityId: string | null
    categoryId: string | null
    confidenceScore: Decimal | null
    assignedBy: $Enums.ClassificationSource | null
    status: $Enums.ClassificationStatus | null
    expiresAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type ClassificationMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    entityType: string | null
    entityId: string | null
    categoryId: string | null
    confidenceScore: Decimal | null
    assignedBy: $Enums.ClassificationSource | null
    status: $Enums.ClassificationStatus | null
    expiresAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
    deletedAt: Date | null
    version: number | null
    createdBy: string | null
    updatedBy: string | null
  }

  export type ClassificationCountAggregateOutputType = {
    id: number
    tenantId: number
    entityType: number
    entityId: number
    categoryId: number
    confidenceScore: number
    assignedBy: number
    assignmentContext: number
    status: number
    expiresAt: number
    createdAt: number
    updatedAt: number
    deletedAt: number
    version: number
    createdBy: number
    updatedBy: number
    _all: number
  }


  export type ClassificationAvgAggregateInputType = {
    confidenceScore?: true
    version?: true
  }

  export type ClassificationSumAggregateInputType = {
    confidenceScore?: true
    version?: true
  }

  export type ClassificationMinAggregateInputType = {
    id?: true
    tenantId?: true
    entityType?: true
    entityId?: true
    categoryId?: true
    confidenceScore?: true
    assignedBy?: true
    status?: true
    expiresAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ClassificationMaxAggregateInputType = {
    id?: true
    tenantId?: true
    entityType?: true
    entityId?: true
    categoryId?: true
    confidenceScore?: true
    assignedBy?: true
    status?: true
    expiresAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
  }

  export type ClassificationCountAggregateInputType = {
    id?: true
    tenantId?: true
    entityType?: true
    entityId?: true
    categoryId?: true
    confidenceScore?: true
    assignedBy?: true
    assignmentContext?: true
    status?: true
    expiresAt?: true
    createdAt?: true
    updatedAt?: true
    deletedAt?: true
    version?: true
    createdBy?: true
    updatedBy?: true
    _all?: true
  }

  export type ClassificationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Classification to aggregate.
     */
    where?: ClassificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Classifications to fetch.
     */
    orderBy?: ClassificationOrderByWithRelationInput | ClassificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ClassificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Classifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Classifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Classifications
    **/
    _count?: true | ClassificationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ClassificationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ClassificationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ClassificationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ClassificationMaxAggregateInputType
  }

  export type GetClassificationAggregateType<T extends ClassificationAggregateArgs> = {
        [P in keyof T & keyof AggregateClassification]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateClassification[P]>
      : GetScalarType<T[P], AggregateClassification[P]>
  }




  export type ClassificationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClassificationWhereInput
    orderBy?: ClassificationOrderByWithAggregationInput | ClassificationOrderByWithAggregationInput[]
    by: ClassificationScalarFieldEnum[] | ClassificationScalarFieldEnum
    having?: ClassificationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ClassificationCountAggregateInputType | true
    _avg?: ClassificationAvgAggregateInputType
    _sum?: ClassificationSumAggregateInputType
    _min?: ClassificationMinAggregateInputType
    _max?: ClassificationMaxAggregateInputType
  }

  export type ClassificationGroupByOutputType = {
    id: string
    tenantId: string
    entityType: string
    entityId: string
    categoryId: string
    confidenceScore: Decimal
    assignedBy: $Enums.ClassificationSource
    assignmentContext: JsonValue
    status: $Enums.ClassificationStatus
    expiresAt: Date | null
    createdAt: Date
    updatedAt: Date
    deletedAt: Date | null
    version: number
    createdBy: string | null
    updatedBy: string | null
    _count: ClassificationCountAggregateOutputType | null
    _avg: ClassificationAvgAggregateOutputType | null
    _sum: ClassificationSumAggregateOutputType | null
    _min: ClassificationMinAggregateOutputType | null
    _max: ClassificationMaxAggregateOutputType | null
  }

  type GetClassificationGroupByPayload<T extends ClassificationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ClassificationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ClassificationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ClassificationGroupByOutputType[P]>
            : GetScalarType<T[P], ClassificationGroupByOutputType[P]>
        }
      >
    >


  export type ClassificationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    entityType?: boolean
    entityId?: boolean
    categoryId?: boolean
    confidenceScore?: boolean
    assignedBy?: boolean
    assignmentContext?: boolean
    status?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    history?: boolean | Classification$historyArgs<ExtArgs>
    _count?: boolean | ClassificationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["classification"]>

  export type ClassificationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    entityType?: boolean
    entityId?: boolean
    categoryId?: boolean
    confidenceScore?: boolean
    assignedBy?: boolean
    assignmentContext?: boolean
    status?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["classification"]>

  export type ClassificationSelectScalar = {
    id?: boolean
    tenantId?: boolean
    entityType?: boolean
    entityId?: boolean
    categoryId?: boolean
    confidenceScore?: boolean
    assignedBy?: boolean
    assignmentContext?: boolean
    status?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    deletedAt?: boolean
    version?: boolean
    createdBy?: boolean
    updatedBy?: boolean
  }

  export type ClassificationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
    history?: boolean | Classification$historyArgs<ExtArgs>
    _count?: boolean | ClassificationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ClassificationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
  }

  export type $ClassificationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Classification"
    objects: {
      category: Prisma.$CategoryPayload<ExtArgs>
      history: Prisma.$ClassificationHistoryPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      entityType: string
      entityId: string
      categoryId: string
      confidenceScore: Prisma.Decimal
      assignedBy: $Enums.ClassificationSource
      assignmentContext: Prisma.JsonValue
      status: $Enums.ClassificationStatus
      expiresAt: Date | null
      createdAt: Date
      updatedAt: Date
      deletedAt: Date | null
      version: number
      createdBy: string | null
      updatedBy: string | null
    }, ExtArgs["result"]["classification"]>
    composites: {}
  }

  type ClassificationGetPayload<S extends boolean | null | undefined | ClassificationDefaultArgs> = $Result.GetResult<Prisma.$ClassificationPayload, S>

  type ClassificationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ClassificationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ClassificationCountAggregateInputType | true
    }

  export interface ClassificationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Classification'], meta: { name: 'Classification' } }
    /**
     * Find zero or one Classification that matches the filter.
     * @param {ClassificationFindUniqueArgs} args - Arguments to find a Classification
     * @example
     * // Get one Classification
     * const classification = await prisma.classification.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ClassificationFindUniqueArgs>(args: SelectSubset<T, ClassificationFindUniqueArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Classification that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ClassificationFindUniqueOrThrowArgs} args - Arguments to find a Classification
     * @example
     * // Get one Classification
     * const classification = await prisma.classification.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ClassificationFindUniqueOrThrowArgs>(args: SelectSubset<T, ClassificationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Classification that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationFindFirstArgs} args - Arguments to find a Classification
     * @example
     * // Get one Classification
     * const classification = await prisma.classification.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ClassificationFindFirstArgs>(args?: SelectSubset<T, ClassificationFindFirstArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Classification that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationFindFirstOrThrowArgs} args - Arguments to find a Classification
     * @example
     * // Get one Classification
     * const classification = await prisma.classification.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ClassificationFindFirstOrThrowArgs>(args?: SelectSubset<T, ClassificationFindFirstOrThrowArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Classifications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Classifications
     * const classifications = await prisma.classification.findMany()
     * 
     * // Get first 10 Classifications
     * const classifications = await prisma.classification.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const classificationWithIdOnly = await prisma.classification.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ClassificationFindManyArgs>(args?: SelectSubset<T, ClassificationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Classification.
     * @param {ClassificationCreateArgs} args - Arguments to create a Classification.
     * @example
     * // Create one Classification
     * const Classification = await prisma.classification.create({
     *   data: {
     *     // ... data to create a Classification
     *   }
     * })
     * 
     */
    create<T extends ClassificationCreateArgs>(args: SelectSubset<T, ClassificationCreateArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Classifications.
     * @param {ClassificationCreateManyArgs} args - Arguments to create many Classifications.
     * @example
     * // Create many Classifications
     * const classification = await prisma.classification.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ClassificationCreateManyArgs>(args?: SelectSubset<T, ClassificationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Classifications and returns the data saved in the database.
     * @param {ClassificationCreateManyAndReturnArgs} args - Arguments to create many Classifications.
     * @example
     * // Create many Classifications
     * const classification = await prisma.classification.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Classifications and only return the `id`
     * const classificationWithIdOnly = await prisma.classification.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ClassificationCreateManyAndReturnArgs>(args?: SelectSubset<T, ClassificationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Classification.
     * @param {ClassificationDeleteArgs} args - Arguments to delete one Classification.
     * @example
     * // Delete one Classification
     * const Classification = await prisma.classification.delete({
     *   where: {
     *     // ... filter to delete one Classification
     *   }
     * })
     * 
     */
    delete<T extends ClassificationDeleteArgs>(args: SelectSubset<T, ClassificationDeleteArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Classification.
     * @param {ClassificationUpdateArgs} args - Arguments to update one Classification.
     * @example
     * // Update one Classification
     * const classification = await prisma.classification.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ClassificationUpdateArgs>(args: SelectSubset<T, ClassificationUpdateArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Classifications.
     * @param {ClassificationDeleteManyArgs} args - Arguments to filter Classifications to delete.
     * @example
     * // Delete a few Classifications
     * const { count } = await prisma.classification.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ClassificationDeleteManyArgs>(args?: SelectSubset<T, ClassificationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Classifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Classifications
     * const classification = await prisma.classification.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ClassificationUpdateManyArgs>(args: SelectSubset<T, ClassificationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Classification.
     * @param {ClassificationUpsertArgs} args - Arguments to update or create a Classification.
     * @example
     * // Update or create a Classification
     * const classification = await prisma.classification.upsert({
     *   create: {
     *     // ... data to create a Classification
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Classification we want to update
     *   }
     * })
     */
    upsert<T extends ClassificationUpsertArgs>(args: SelectSubset<T, ClassificationUpsertArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Classifications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationCountArgs} args - Arguments to filter Classifications to count.
     * @example
     * // Count the number of Classifications
     * const count = await prisma.classification.count({
     *   where: {
     *     // ... the filter for the Classifications we want to count
     *   }
     * })
    **/
    count<T extends ClassificationCountArgs>(
      args?: Subset<T, ClassificationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ClassificationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Classification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ClassificationAggregateArgs>(args: Subset<T, ClassificationAggregateArgs>): Prisma.PrismaPromise<GetClassificationAggregateType<T>>

    /**
     * Group by Classification.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ClassificationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ClassificationGroupByArgs['orderBy'] }
        : { orderBy?: ClassificationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ClassificationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClassificationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Classification model
   */
  readonly fields: ClassificationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Classification.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ClassificationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends CategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CategoryDefaultArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    history<T extends Classification$historyArgs<ExtArgs> = {}>(args?: Subset<T, Classification$historyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Classification model
   */ 
  interface ClassificationFieldRefs {
    readonly id: FieldRef<"Classification", 'String'>
    readonly tenantId: FieldRef<"Classification", 'String'>
    readonly entityType: FieldRef<"Classification", 'String'>
    readonly entityId: FieldRef<"Classification", 'String'>
    readonly categoryId: FieldRef<"Classification", 'String'>
    readonly confidenceScore: FieldRef<"Classification", 'Decimal'>
    readonly assignedBy: FieldRef<"Classification", 'ClassificationSource'>
    readonly assignmentContext: FieldRef<"Classification", 'Json'>
    readonly status: FieldRef<"Classification", 'ClassificationStatus'>
    readonly expiresAt: FieldRef<"Classification", 'DateTime'>
    readonly createdAt: FieldRef<"Classification", 'DateTime'>
    readonly updatedAt: FieldRef<"Classification", 'DateTime'>
    readonly deletedAt: FieldRef<"Classification", 'DateTime'>
    readonly version: FieldRef<"Classification", 'Int'>
    readonly createdBy: FieldRef<"Classification", 'String'>
    readonly updatedBy: FieldRef<"Classification", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Classification findUnique
   */
  export type ClassificationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * Filter, which Classification to fetch.
     */
    where: ClassificationWhereUniqueInput
  }

  /**
   * Classification findUniqueOrThrow
   */
  export type ClassificationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * Filter, which Classification to fetch.
     */
    where: ClassificationWhereUniqueInput
  }

  /**
   * Classification findFirst
   */
  export type ClassificationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * Filter, which Classification to fetch.
     */
    where?: ClassificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Classifications to fetch.
     */
    orderBy?: ClassificationOrderByWithRelationInput | ClassificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Classifications.
     */
    cursor?: ClassificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Classifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Classifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Classifications.
     */
    distinct?: ClassificationScalarFieldEnum | ClassificationScalarFieldEnum[]
  }

  /**
   * Classification findFirstOrThrow
   */
  export type ClassificationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * Filter, which Classification to fetch.
     */
    where?: ClassificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Classifications to fetch.
     */
    orderBy?: ClassificationOrderByWithRelationInput | ClassificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Classifications.
     */
    cursor?: ClassificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Classifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Classifications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Classifications.
     */
    distinct?: ClassificationScalarFieldEnum | ClassificationScalarFieldEnum[]
  }

  /**
   * Classification findMany
   */
  export type ClassificationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * Filter, which Classifications to fetch.
     */
    where?: ClassificationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Classifications to fetch.
     */
    orderBy?: ClassificationOrderByWithRelationInput | ClassificationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Classifications.
     */
    cursor?: ClassificationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Classifications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Classifications.
     */
    skip?: number
    distinct?: ClassificationScalarFieldEnum | ClassificationScalarFieldEnum[]
  }

  /**
   * Classification create
   */
  export type ClassificationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * The data needed to create a Classification.
     */
    data: XOR<ClassificationCreateInput, ClassificationUncheckedCreateInput>
  }

  /**
   * Classification createMany
   */
  export type ClassificationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Classifications.
     */
    data: ClassificationCreateManyInput | ClassificationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Classification createManyAndReturn
   */
  export type ClassificationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Classifications.
     */
    data: ClassificationCreateManyInput | ClassificationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Classification update
   */
  export type ClassificationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * The data needed to update a Classification.
     */
    data: XOR<ClassificationUpdateInput, ClassificationUncheckedUpdateInput>
    /**
     * Choose, which Classification to update.
     */
    where: ClassificationWhereUniqueInput
  }

  /**
   * Classification updateMany
   */
  export type ClassificationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Classifications.
     */
    data: XOR<ClassificationUpdateManyMutationInput, ClassificationUncheckedUpdateManyInput>
    /**
     * Filter which Classifications to update
     */
    where?: ClassificationWhereInput
  }

  /**
   * Classification upsert
   */
  export type ClassificationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * The filter to search for the Classification to update in case it exists.
     */
    where: ClassificationWhereUniqueInput
    /**
     * In case the Classification found by the `where` argument doesn't exist, create a new Classification with this data.
     */
    create: XOR<ClassificationCreateInput, ClassificationUncheckedCreateInput>
    /**
     * In case the Classification was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ClassificationUpdateInput, ClassificationUncheckedUpdateInput>
  }

  /**
   * Classification delete
   */
  export type ClassificationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
    /**
     * Filter which Classification to delete.
     */
    where: ClassificationWhereUniqueInput
  }

  /**
   * Classification deleteMany
   */
  export type ClassificationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Classifications to delete
     */
    where?: ClassificationWhereInput
  }

  /**
   * Classification.history
   */
  export type Classification$historyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    where?: ClassificationHistoryWhereInput
    orderBy?: ClassificationHistoryOrderByWithRelationInput | ClassificationHistoryOrderByWithRelationInput[]
    cursor?: ClassificationHistoryWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ClassificationHistoryScalarFieldEnum | ClassificationHistoryScalarFieldEnum[]
  }

  /**
   * Classification without action
   */
  export type ClassificationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Classification
     */
    select?: ClassificationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationInclude<ExtArgs> | null
  }


  /**
   * Model ClassificationHistory
   */

  export type AggregateClassificationHistory = {
    _count: ClassificationHistoryCountAggregateOutputType | null
    _avg: ClassificationHistoryAvgAggregateOutputType | null
    _sum: ClassificationHistorySumAggregateOutputType | null
    _min: ClassificationHistoryMinAggregateOutputType | null
    _max: ClassificationHistoryMaxAggregateOutputType | null
  }

  export type ClassificationHistoryAvgAggregateOutputType = {
    confidenceDelta: Decimal | null
  }

  export type ClassificationHistorySumAggregateOutputType = {
    confidenceDelta: Decimal | null
  }

  export type ClassificationHistoryMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    classificationId: string | null
    changeType: string | null
    changedBy: string | null
    changeReason: string | null
    confidenceDelta: Decimal | null
    createdAt: Date | null
  }

  export type ClassificationHistoryMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    classificationId: string | null
    changeType: string | null
    changedBy: string | null
    changeReason: string | null
    confidenceDelta: Decimal | null
    createdAt: Date | null
  }

  export type ClassificationHistoryCountAggregateOutputType = {
    id: number
    tenantId: number
    classificationId: number
    changeType: number
    previousValues: number
    newValues: number
    changedBy: number
    changeReason: number
    confidenceDelta: number
    createdAt: number
    _all: number
  }


  export type ClassificationHistoryAvgAggregateInputType = {
    confidenceDelta?: true
  }

  export type ClassificationHistorySumAggregateInputType = {
    confidenceDelta?: true
  }

  export type ClassificationHistoryMinAggregateInputType = {
    id?: true
    tenantId?: true
    classificationId?: true
    changeType?: true
    changedBy?: true
    changeReason?: true
    confidenceDelta?: true
    createdAt?: true
  }

  export type ClassificationHistoryMaxAggregateInputType = {
    id?: true
    tenantId?: true
    classificationId?: true
    changeType?: true
    changedBy?: true
    changeReason?: true
    confidenceDelta?: true
    createdAt?: true
  }

  export type ClassificationHistoryCountAggregateInputType = {
    id?: true
    tenantId?: true
    classificationId?: true
    changeType?: true
    previousValues?: true
    newValues?: true
    changedBy?: true
    changeReason?: true
    confidenceDelta?: true
    createdAt?: true
    _all?: true
  }

  export type ClassificationHistoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ClassificationHistory to aggregate.
     */
    where?: ClassificationHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ClassificationHistories to fetch.
     */
    orderBy?: ClassificationHistoryOrderByWithRelationInput | ClassificationHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ClassificationHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ClassificationHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ClassificationHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ClassificationHistories
    **/
    _count?: true | ClassificationHistoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ClassificationHistoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ClassificationHistorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ClassificationHistoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ClassificationHistoryMaxAggregateInputType
  }

  export type GetClassificationHistoryAggregateType<T extends ClassificationHistoryAggregateArgs> = {
        [P in keyof T & keyof AggregateClassificationHistory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateClassificationHistory[P]>
      : GetScalarType<T[P], AggregateClassificationHistory[P]>
  }




  export type ClassificationHistoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ClassificationHistoryWhereInput
    orderBy?: ClassificationHistoryOrderByWithAggregationInput | ClassificationHistoryOrderByWithAggregationInput[]
    by: ClassificationHistoryScalarFieldEnum[] | ClassificationHistoryScalarFieldEnum
    having?: ClassificationHistoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ClassificationHistoryCountAggregateInputType | true
    _avg?: ClassificationHistoryAvgAggregateInputType
    _sum?: ClassificationHistorySumAggregateInputType
    _min?: ClassificationHistoryMinAggregateInputType
    _max?: ClassificationHistoryMaxAggregateInputType
  }

  export type ClassificationHistoryGroupByOutputType = {
    id: string
    tenantId: string
    classificationId: string
    changeType: string
    previousValues: JsonValue | null
    newValues: JsonValue | null
    changedBy: string | null
    changeReason: string | null
    confidenceDelta: Decimal | null
    createdAt: Date
    _count: ClassificationHistoryCountAggregateOutputType | null
    _avg: ClassificationHistoryAvgAggregateOutputType | null
    _sum: ClassificationHistorySumAggregateOutputType | null
    _min: ClassificationHistoryMinAggregateOutputType | null
    _max: ClassificationHistoryMaxAggregateOutputType | null
  }

  type GetClassificationHistoryGroupByPayload<T extends ClassificationHistoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ClassificationHistoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ClassificationHistoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ClassificationHistoryGroupByOutputType[P]>
            : GetScalarType<T[P], ClassificationHistoryGroupByOutputType[P]>
        }
      >
    >


  export type ClassificationHistorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    classificationId?: boolean
    changeType?: boolean
    previousValues?: boolean
    newValues?: boolean
    changedBy?: boolean
    changeReason?: boolean
    confidenceDelta?: boolean
    createdAt?: boolean
    classification?: boolean | ClassificationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["classificationHistory"]>

  export type ClassificationHistorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    classificationId?: boolean
    changeType?: boolean
    previousValues?: boolean
    newValues?: boolean
    changedBy?: boolean
    changeReason?: boolean
    confidenceDelta?: boolean
    createdAt?: boolean
    classification?: boolean | ClassificationDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["classificationHistory"]>

  export type ClassificationHistorySelectScalar = {
    id?: boolean
    tenantId?: boolean
    classificationId?: boolean
    changeType?: boolean
    previousValues?: boolean
    newValues?: boolean
    changedBy?: boolean
    changeReason?: boolean
    confidenceDelta?: boolean
    createdAt?: boolean
  }

  export type ClassificationHistoryInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    classification?: boolean | ClassificationDefaultArgs<ExtArgs>
  }
  export type ClassificationHistoryIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    classification?: boolean | ClassificationDefaultArgs<ExtArgs>
  }

  export type $ClassificationHistoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ClassificationHistory"
    objects: {
      classification: Prisma.$ClassificationPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      classificationId: string
      changeType: string
      previousValues: Prisma.JsonValue | null
      newValues: Prisma.JsonValue | null
      changedBy: string | null
      changeReason: string | null
      confidenceDelta: Prisma.Decimal | null
      createdAt: Date
    }, ExtArgs["result"]["classificationHistory"]>
    composites: {}
  }

  type ClassificationHistoryGetPayload<S extends boolean | null | undefined | ClassificationHistoryDefaultArgs> = $Result.GetResult<Prisma.$ClassificationHistoryPayload, S>

  type ClassificationHistoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ClassificationHistoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ClassificationHistoryCountAggregateInputType | true
    }

  export interface ClassificationHistoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ClassificationHistory'], meta: { name: 'ClassificationHistory' } }
    /**
     * Find zero or one ClassificationHistory that matches the filter.
     * @param {ClassificationHistoryFindUniqueArgs} args - Arguments to find a ClassificationHistory
     * @example
     * // Get one ClassificationHistory
     * const classificationHistory = await prisma.classificationHistory.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ClassificationHistoryFindUniqueArgs>(args: SelectSubset<T, ClassificationHistoryFindUniqueArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one ClassificationHistory that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ClassificationHistoryFindUniqueOrThrowArgs} args - Arguments to find a ClassificationHistory
     * @example
     * // Get one ClassificationHistory
     * const classificationHistory = await prisma.classificationHistory.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ClassificationHistoryFindUniqueOrThrowArgs>(args: SelectSubset<T, ClassificationHistoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first ClassificationHistory that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryFindFirstArgs} args - Arguments to find a ClassificationHistory
     * @example
     * // Get one ClassificationHistory
     * const classificationHistory = await prisma.classificationHistory.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ClassificationHistoryFindFirstArgs>(args?: SelectSubset<T, ClassificationHistoryFindFirstArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first ClassificationHistory that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryFindFirstOrThrowArgs} args - Arguments to find a ClassificationHistory
     * @example
     * // Get one ClassificationHistory
     * const classificationHistory = await prisma.classificationHistory.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ClassificationHistoryFindFirstOrThrowArgs>(args?: SelectSubset<T, ClassificationHistoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more ClassificationHistories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ClassificationHistories
     * const classificationHistories = await prisma.classificationHistory.findMany()
     * 
     * // Get first 10 ClassificationHistories
     * const classificationHistories = await prisma.classificationHistory.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const classificationHistoryWithIdOnly = await prisma.classificationHistory.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ClassificationHistoryFindManyArgs>(args?: SelectSubset<T, ClassificationHistoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a ClassificationHistory.
     * @param {ClassificationHistoryCreateArgs} args - Arguments to create a ClassificationHistory.
     * @example
     * // Create one ClassificationHistory
     * const ClassificationHistory = await prisma.classificationHistory.create({
     *   data: {
     *     // ... data to create a ClassificationHistory
     *   }
     * })
     * 
     */
    create<T extends ClassificationHistoryCreateArgs>(args: SelectSubset<T, ClassificationHistoryCreateArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many ClassificationHistories.
     * @param {ClassificationHistoryCreateManyArgs} args - Arguments to create many ClassificationHistories.
     * @example
     * // Create many ClassificationHistories
     * const classificationHistory = await prisma.classificationHistory.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ClassificationHistoryCreateManyArgs>(args?: SelectSubset<T, ClassificationHistoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ClassificationHistories and returns the data saved in the database.
     * @param {ClassificationHistoryCreateManyAndReturnArgs} args - Arguments to create many ClassificationHistories.
     * @example
     * // Create many ClassificationHistories
     * const classificationHistory = await prisma.classificationHistory.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ClassificationHistories and only return the `id`
     * const classificationHistoryWithIdOnly = await prisma.classificationHistory.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ClassificationHistoryCreateManyAndReturnArgs>(args?: SelectSubset<T, ClassificationHistoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a ClassificationHistory.
     * @param {ClassificationHistoryDeleteArgs} args - Arguments to delete one ClassificationHistory.
     * @example
     * // Delete one ClassificationHistory
     * const ClassificationHistory = await prisma.classificationHistory.delete({
     *   where: {
     *     // ... filter to delete one ClassificationHistory
     *   }
     * })
     * 
     */
    delete<T extends ClassificationHistoryDeleteArgs>(args: SelectSubset<T, ClassificationHistoryDeleteArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one ClassificationHistory.
     * @param {ClassificationHistoryUpdateArgs} args - Arguments to update one ClassificationHistory.
     * @example
     * // Update one ClassificationHistory
     * const classificationHistory = await prisma.classificationHistory.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ClassificationHistoryUpdateArgs>(args: SelectSubset<T, ClassificationHistoryUpdateArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more ClassificationHistories.
     * @param {ClassificationHistoryDeleteManyArgs} args - Arguments to filter ClassificationHistories to delete.
     * @example
     * // Delete a few ClassificationHistories
     * const { count } = await prisma.classificationHistory.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ClassificationHistoryDeleteManyArgs>(args?: SelectSubset<T, ClassificationHistoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ClassificationHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ClassificationHistories
     * const classificationHistory = await prisma.classificationHistory.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ClassificationHistoryUpdateManyArgs>(args: SelectSubset<T, ClassificationHistoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one ClassificationHistory.
     * @param {ClassificationHistoryUpsertArgs} args - Arguments to update or create a ClassificationHistory.
     * @example
     * // Update or create a ClassificationHistory
     * const classificationHistory = await prisma.classificationHistory.upsert({
     *   create: {
     *     // ... data to create a ClassificationHistory
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ClassificationHistory we want to update
     *   }
     * })
     */
    upsert<T extends ClassificationHistoryUpsertArgs>(args: SelectSubset<T, ClassificationHistoryUpsertArgs<ExtArgs>>): Prisma__ClassificationHistoryClient<$Result.GetResult<Prisma.$ClassificationHistoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of ClassificationHistories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryCountArgs} args - Arguments to filter ClassificationHistories to count.
     * @example
     * // Count the number of ClassificationHistories
     * const count = await prisma.classificationHistory.count({
     *   where: {
     *     // ... the filter for the ClassificationHistories we want to count
     *   }
     * })
    **/
    count<T extends ClassificationHistoryCountArgs>(
      args?: Subset<T, ClassificationHistoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ClassificationHistoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ClassificationHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ClassificationHistoryAggregateArgs>(args: Subset<T, ClassificationHistoryAggregateArgs>): Prisma.PrismaPromise<GetClassificationHistoryAggregateType<T>>

    /**
     * Group by ClassificationHistory.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ClassificationHistoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ClassificationHistoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ClassificationHistoryGroupByArgs['orderBy'] }
        : { orderBy?: ClassificationHistoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ClassificationHistoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClassificationHistoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ClassificationHistory model
   */
  readonly fields: ClassificationHistoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ClassificationHistory.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ClassificationHistoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    classification<T extends ClassificationDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ClassificationDefaultArgs<ExtArgs>>): Prisma__ClassificationClient<$Result.GetResult<Prisma.$ClassificationPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ClassificationHistory model
   */ 
  interface ClassificationHistoryFieldRefs {
    readonly id: FieldRef<"ClassificationHistory", 'String'>
    readonly tenantId: FieldRef<"ClassificationHistory", 'String'>
    readonly classificationId: FieldRef<"ClassificationHistory", 'String'>
    readonly changeType: FieldRef<"ClassificationHistory", 'String'>
    readonly previousValues: FieldRef<"ClassificationHistory", 'Json'>
    readonly newValues: FieldRef<"ClassificationHistory", 'Json'>
    readonly changedBy: FieldRef<"ClassificationHistory", 'String'>
    readonly changeReason: FieldRef<"ClassificationHistory", 'String'>
    readonly confidenceDelta: FieldRef<"ClassificationHistory", 'Decimal'>
    readonly createdAt: FieldRef<"ClassificationHistory", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ClassificationHistory findUnique
   */
  export type ClassificationHistoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ClassificationHistory to fetch.
     */
    where: ClassificationHistoryWhereUniqueInput
  }

  /**
   * ClassificationHistory findUniqueOrThrow
   */
  export type ClassificationHistoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ClassificationHistory to fetch.
     */
    where: ClassificationHistoryWhereUniqueInput
  }

  /**
   * ClassificationHistory findFirst
   */
  export type ClassificationHistoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ClassificationHistory to fetch.
     */
    where?: ClassificationHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ClassificationHistories to fetch.
     */
    orderBy?: ClassificationHistoryOrderByWithRelationInput | ClassificationHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ClassificationHistories.
     */
    cursor?: ClassificationHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ClassificationHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ClassificationHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ClassificationHistories.
     */
    distinct?: ClassificationHistoryScalarFieldEnum | ClassificationHistoryScalarFieldEnum[]
  }

  /**
   * ClassificationHistory findFirstOrThrow
   */
  export type ClassificationHistoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ClassificationHistory to fetch.
     */
    where?: ClassificationHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ClassificationHistories to fetch.
     */
    orderBy?: ClassificationHistoryOrderByWithRelationInput | ClassificationHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ClassificationHistories.
     */
    cursor?: ClassificationHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ClassificationHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ClassificationHistories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ClassificationHistories.
     */
    distinct?: ClassificationHistoryScalarFieldEnum | ClassificationHistoryScalarFieldEnum[]
  }

  /**
   * ClassificationHistory findMany
   */
  export type ClassificationHistoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * Filter, which ClassificationHistories to fetch.
     */
    where?: ClassificationHistoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ClassificationHistories to fetch.
     */
    orderBy?: ClassificationHistoryOrderByWithRelationInput | ClassificationHistoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ClassificationHistories.
     */
    cursor?: ClassificationHistoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ClassificationHistories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ClassificationHistories.
     */
    skip?: number
    distinct?: ClassificationHistoryScalarFieldEnum | ClassificationHistoryScalarFieldEnum[]
  }

  /**
   * ClassificationHistory create
   */
  export type ClassificationHistoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * The data needed to create a ClassificationHistory.
     */
    data: XOR<ClassificationHistoryCreateInput, ClassificationHistoryUncheckedCreateInput>
  }

  /**
   * ClassificationHistory createMany
   */
  export type ClassificationHistoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ClassificationHistories.
     */
    data: ClassificationHistoryCreateManyInput | ClassificationHistoryCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ClassificationHistory createManyAndReturn
   */
  export type ClassificationHistoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many ClassificationHistories.
     */
    data: ClassificationHistoryCreateManyInput | ClassificationHistoryCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ClassificationHistory update
   */
  export type ClassificationHistoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * The data needed to update a ClassificationHistory.
     */
    data: XOR<ClassificationHistoryUpdateInput, ClassificationHistoryUncheckedUpdateInput>
    /**
     * Choose, which ClassificationHistory to update.
     */
    where: ClassificationHistoryWhereUniqueInput
  }

  /**
   * ClassificationHistory updateMany
   */
  export type ClassificationHistoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ClassificationHistories.
     */
    data: XOR<ClassificationHistoryUpdateManyMutationInput, ClassificationHistoryUncheckedUpdateManyInput>
    /**
     * Filter which ClassificationHistories to update
     */
    where?: ClassificationHistoryWhereInput
  }

  /**
   * ClassificationHistory upsert
   */
  export type ClassificationHistoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * The filter to search for the ClassificationHistory to update in case it exists.
     */
    where: ClassificationHistoryWhereUniqueInput
    /**
     * In case the ClassificationHistory found by the `where` argument doesn't exist, create a new ClassificationHistory with this data.
     */
    create: XOR<ClassificationHistoryCreateInput, ClassificationHistoryUncheckedCreateInput>
    /**
     * In case the ClassificationHistory was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ClassificationHistoryUpdateInput, ClassificationHistoryUncheckedUpdateInput>
  }

  /**
   * ClassificationHistory delete
   */
  export type ClassificationHistoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
    /**
     * Filter which ClassificationHistory to delete.
     */
    where: ClassificationHistoryWhereUniqueInput
  }

  /**
   * ClassificationHistory deleteMany
   */
  export type ClassificationHistoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ClassificationHistories to delete
     */
    where?: ClassificationHistoryWhereInput
  }

  /**
   * ClassificationHistory without action
   */
  export type ClassificationHistoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ClassificationHistory
     */
    select?: ClassificationHistorySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ClassificationHistoryInclude<ExtArgs> | null
  }


  /**
   * Model CategoryUsageStat
   */

  export type AggregateCategoryUsageStat = {
    _count: CategoryUsageStatCountAggregateOutputType | null
    _avg: CategoryUsageStatAvgAggregateOutputType | null
    _sum: CategoryUsageStatSumAggregateOutputType | null
    _min: CategoryUsageStatMinAggregateOutputType | null
    _max: CategoryUsageStatMaxAggregateOutputType | null
  }

  export type CategoryUsageStatAvgAggregateOutputType = {
    totalClassifications: number | null
    activeClassifications: number | null
    last30Days: number | null
    trendingScore: Decimal | null
    avgConfidenceScore: Decimal | null
    aiClassificationRate: Decimal | null
  }

  export type CategoryUsageStatSumAggregateOutputType = {
    totalClassifications: number | null
    activeClassifications: number | null
    last30Days: number | null
    trendingScore: Decimal | null
    avgConfidenceScore: Decimal | null
    aiClassificationRate: Decimal | null
  }

  export type CategoryUsageStatMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    categoryId: string | null
    totalClassifications: number | null
    activeClassifications: number | null
    last30Days: number | null
    trendingScore: Decimal | null
    avgConfidenceScore: Decimal | null
    aiClassificationRate: Decimal | null
    calculatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CategoryUsageStatMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    categoryId: string | null
    totalClassifications: number | null
    activeClassifications: number | null
    last30Days: number | null
    trendingScore: Decimal | null
    avgConfidenceScore: Decimal | null
    aiClassificationRate: Decimal | null
    calculatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type CategoryUsageStatCountAggregateOutputType = {
    id: number
    tenantId: number
    categoryId: number
    totalClassifications: number
    activeClassifications: number
    last30Days: number
    trendingScore: number
    entityTypeCounts: number
    avgConfidenceScore: number
    aiClassificationRate: number
    calculatedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type CategoryUsageStatAvgAggregateInputType = {
    totalClassifications?: true
    activeClassifications?: true
    last30Days?: true
    trendingScore?: true
    avgConfidenceScore?: true
    aiClassificationRate?: true
  }

  export type CategoryUsageStatSumAggregateInputType = {
    totalClassifications?: true
    activeClassifications?: true
    last30Days?: true
    trendingScore?: true
    avgConfidenceScore?: true
    aiClassificationRate?: true
  }

  export type CategoryUsageStatMinAggregateInputType = {
    id?: true
    tenantId?: true
    categoryId?: true
    totalClassifications?: true
    activeClassifications?: true
    last30Days?: true
    trendingScore?: true
    avgConfidenceScore?: true
    aiClassificationRate?: true
    calculatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CategoryUsageStatMaxAggregateInputType = {
    id?: true
    tenantId?: true
    categoryId?: true
    totalClassifications?: true
    activeClassifications?: true
    last30Days?: true
    trendingScore?: true
    avgConfidenceScore?: true
    aiClassificationRate?: true
    calculatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type CategoryUsageStatCountAggregateInputType = {
    id?: true
    tenantId?: true
    categoryId?: true
    totalClassifications?: true
    activeClassifications?: true
    last30Days?: true
    trendingScore?: true
    entityTypeCounts?: true
    avgConfidenceScore?: true
    aiClassificationRate?: true
    calculatedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type CategoryUsageStatAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CategoryUsageStat to aggregate.
     */
    where?: CategoryUsageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategoryUsageStats to fetch.
     */
    orderBy?: CategoryUsageStatOrderByWithRelationInput | CategoryUsageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CategoryUsageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategoryUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategoryUsageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CategoryUsageStats
    **/
    _count?: true | CategoryUsageStatCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CategoryUsageStatAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CategoryUsageStatSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategoryUsageStatMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategoryUsageStatMaxAggregateInputType
  }

  export type GetCategoryUsageStatAggregateType<T extends CategoryUsageStatAggregateArgs> = {
        [P in keyof T & keyof AggregateCategoryUsageStat]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategoryUsageStat[P]>
      : GetScalarType<T[P], AggregateCategoryUsageStat[P]>
  }




  export type CategoryUsageStatGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryUsageStatWhereInput
    orderBy?: CategoryUsageStatOrderByWithAggregationInput | CategoryUsageStatOrderByWithAggregationInput[]
    by: CategoryUsageStatScalarFieldEnum[] | CategoryUsageStatScalarFieldEnum
    having?: CategoryUsageStatScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategoryUsageStatCountAggregateInputType | true
    _avg?: CategoryUsageStatAvgAggregateInputType
    _sum?: CategoryUsageStatSumAggregateInputType
    _min?: CategoryUsageStatMinAggregateInputType
    _max?: CategoryUsageStatMaxAggregateInputType
  }

  export type CategoryUsageStatGroupByOutputType = {
    id: string
    tenantId: string
    categoryId: string
    totalClassifications: number
    activeClassifications: number
    last30Days: number
    trendingScore: Decimal
    entityTypeCounts: JsonValue
    avgConfidenceScore: Decimal | null
    aiClassificationRate: Decimal | null
    calculatedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: CategoryUsageStatCountAggregateOutputType | null
    _avg: CategoryUsageStatAvgAggregateOutputType | null
    _sum: CategoryUsageStatSumAggregateOutputType | null
    _min: CategoryUsageStatMinAggregateOutputType | null
    _max: CategoryUsageStatMaxAggregateOutputType | null
  }

  type GetCategoryUsageStatGroupByPayload<T extends CategoryUsageStatGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategoryUsageStatGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategoryUsageStatGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategoryUsageStatGroupByOutputType[P]>
            : GetScalarType<T[P], CategoryUsageStatGroupByOutputType[P]>
        }
      >
    >


  export type CategoryUsageStatSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    categoryId?: boolean
    totalClassifications?: boolean
    activeClassifications?: boolean
    last30Days?: boolean
    trendingScore?: boolean
    entityTypeCounts?: boolean
    avgConfidenceScore?: boolean
    aiClassificationRate?: boolean
    calculatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["categoryUsageStat"]>

  export type CategoryUsageStatSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    categoryId?: boolean
    totalClassifications?: boolean
    activeClassifications?: boolean
    last30Days?: boolean
    trendingScore?: boolean
    entityTypeCounts?: boolean
    avgConfidenceScore?: boolean
    aiClassificationRate?: boolean
    calculatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    category?: boolean | CategoryDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["categoryUsageStat"]>

  export type CategoryUsageStatSelectScalar = {
    id?: boolean
    tenantId?: boolean
    categoryId?: boolean
    totalClassifications?: boolean
    activeClassifications?: boolean
    last30Days?: boolean
    trendingScore?: boolean
    entityTypeCounts?: boolean
    avgConfidenceScore?: boolean
    aiClassificationRate?: boolean
    calculatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type CategoryUsageStatInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
  }
  export type CategoryUsageStatIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    category?: boolean | CategoryDefaultArgs<ExtArgs>
  }

  export type $CategoryUsageStatPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CategoryUsageStat"
    objects: {
      category: Prisma.$CategoryPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      categoryId: string
      totalClassifications: number
      activeClassifications: number
      last30Days: number
      trendingScore: Prisma.Decimal
      entityTypeCounts: Prisma.JsonValue
      avgConfidenceScore: Prisma.Decimal | null
      aiClassificationRate: Prisma.Decimal | null
      calculatedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["categoryUsageStat"]>
    composites: {}
  }

  type CategoryUsageStatGetPayload<S extends boolean | null | undefined | CategoryUsageStatDefaultArgs> = $Result.GetResult<Prisma.$CategoryUsageStatPayload, S>

  type CategoryUsageStatCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CategoryUsageStatFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CategoryUsageStatCountAggregateInputType | true
    }

  export interface CategoryUsageStatDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CategoryUsageStat'], meta: { name: 'CategoryUsageStat' } }
    /**
     * Find zero or one CategoryUsageStat that matches the filter.
     * @param {CategoryUsageStatFindUniqueArgs} args - Arguments to find a CategoryUsageStat
     * @example
     * // Get one CategoryUsageStat
     * const categoryUsageStat = await prisma.categoryUsageStat.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CategoryUsageStatFindUniqueArgs>(args: SelectSubset<T, CategoryUsageStatFindUniqueArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CategoryUsageStat that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CategoryUsageStatFindUniqueOrThrowArgs} args - Arguments to find a CategoryUsageStat
     * @example
     * // Get one CategoryUsageStat
     * const categoryUsageStat = await prisma.categoryUsageStat.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CategoryUsageStatFindUniqueOrThrowArgs>(args: SelectSubset<T, CategoryUsageStatFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CategoryUsageStat that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatFindFirstArgs} args - Arguments to find a CategoryUsageStat
     * @example
     * // Get one CategoryUsageStat
     * const categoryUsageStat = await prisma.categoryUsageStat.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CategoryUsageStatFindFirstArgs>(args?: SelectSubset<T, CategoryUsageStatFindFirstArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CategoryUsageStat that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatFindFirstOrThrowArgs} args - Arguments to find a CategoryUsageStat
     * @example
     * // Get one CategoryUsageStat
     * const categoryUsageStat = await prisma.categoryUsageStat.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CategoryUsageStatFindFirstOrThrowArgs>(args?: SelectSubset<T, CategoryUsageStatFindFirstOrThrowArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CategoryUsageStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CategoryUsageStats
     * const categoryUsageStats = await prisma.categoryUsageStat.findMany()
     * 
     * // Get first 10 CategoryUsageStats
     * const categoryUsageStats = await prisma.categoryUsageStat.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const categoryUsageStatWithIdOnly = await prisma.categoryUsageStat.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CategoryUsageStatFindManyArgs>(args?: SelectSubset<T, CategoryUsageStatFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CategoryUsageStat.
     * @param {CategoryUsageStatCreateArgs} args - Arguments to create a CategoryUsageStat.
     * @example
     * // Create one CategoryUsageStat
     * const CategoryUsageStat = await prisma.categoryUsageStat.create({
     *   data: {
     *     // ... data to create a CategoryUsageStat
     *   }
     * })
     * 
     */
    create<T extends CategoryUsageStatCreateArgs>(args: SelectSubset<T, CategoryUsageStatCreateArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CategoryUsageStats.
     * @param {CategoryUsageStatCreateManyArgs} args - Arguments to create many CategoryUsageStats.
     * @example
     * // Create many CategoryUsageStats
     * const categoryUsageStat = await prisma.categoryUsageStat.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CategoryUsageStatCreateManyArgs>(args?: SelectSubset<T, CategoryUsageStatCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CategoryUsageStats and returns the data saved in the database.
     * @param {CategoryUsageStatCreateManyAndReturnArgs} args - Arguments to create many CategoryUsageStats.
     * @example
     * // Create many CategoryUsageStats
     * const categoryUsageStat = await prisma.categoryUsageStat.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CategoryUsageStats and only return the `id`
     * const categoryUsageStatWithIdOnly = await prisma.categoryUsageStat.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CategoryUsageStatCreateManyAndReturnArgs>(args?: SelectSubset<T, CategoryUsageStatCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CategoryUsageStat.
     * @param {CategoryUsageStatDeleteArgs} args - Arguments to delete one CategoryUsageStat.
     * @example
     * // Delete one CategoryUsageStat
     * const CategoryUsageStat = await prisma.categoryUsageStat.delete({
     *   where: {
     *     // ... filter to delete one CategoryUsageStat
     *   }
     * })
     * 
     */
    delete<T extends CategoryUsageStatDeleteArgs>(args: SelectSubset<T, CategoryUsageStatDeleteArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CategoryUsageStat.
     * @param {CategoryUsageStatUpdateArgs} args - Arguments to update one CategoryUsageStat.
     * @example
     * // Update one CategoryUsageStat
     * const categoryUsageStat = await prisma.categoryUsageStat.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CategoryUsageStatUpdateArgs>(args: SelectSubset<T, CategoryUsageStatUpdateArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CategoryUsageStats.
     * @param {CategoryUsageStatDeleteManyArgs} args - Arguments to filter CategoryUsageStats to delete.
     * @example
     * // Delete a few CategoryUsageStats
     * const { count } = await prisma.categoryUsageStat.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CategoryUsageStatDeleteManyArgs>(args?: SelectSubset<T, CategoryUsageStatDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CategoryUsageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CategoryUsageStats
     * const categoryUsageStat = await prisma.categoryUsageStat.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CategoryUsageStatUpdateManyArgs>(args: SelectSubset<T, CategoryUsageStatUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CategoryUsageStat.
     * @param {CategoryUsageStatUpsertArgs} args - Arguments to update or create a CategoryUsageStat.
     * @example
     * // Update or create a CategoryUsageStat
     * const categoryUsageStat = await prisma.categoryUsageStat.upsert({
     *   create: {
     *     // ... data to create a CategoryUsageStat
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CategoryUsageStat we want to update
     *   }
     * })
     */
    upsert<T extends CategoryUsageStatUpsertArgs>(args: SelectSubset<T, CategoryUsageStatUpsertArgs<ExtArgs>>): Prisma__CategoryUsageStatClient<$Result.GetResult<Prisma.$CategoryUsageStatPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CategoryUsageStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatCountArgs} args - Arguments to filter CategoryUsageStats to count.
     * @example
     * // Count the number of CategoryUsageStats
     * const count = await prisma.categoryUsageStat.count({
     *   where: {
     *     // ... the filter for the CategoryUsageStats we want to count
     *   }
     * })
    **/
    count<T extends CategoryUsageStatCountArgs>(
      args?: Subset<T, CategoryUsageStatCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategoryUsageStatCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CategoryUsageStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CategoryUsageStatAggregateArgs>(args: Subset<T, CategoryUsageStatAggregateArgs>): Prisma.PrismaPromise<GetCategoryUsageStatAggregateType<T>>

    /**
     * Group by CategoryUsageStat.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUsageStatGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CategoryUsageStatGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CategoryUsageStatGroupByArgs['orderBy'] }
        : { orderBy?: CategoryUsageStatGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CategoryUsageStatGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoryUsageStatGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CategoryUsageStat model
   */
  readonly fields: CategoryUsageStatFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CategoryUsageStat.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CategoryUsageStatClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    category<T extends CategoryDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CategoryDefaultArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CategoryUsageStat model
   */ 
  interface CategoryUsageStatFieldRefs {
    readonly id: FieldRef<"CategoryUsageStat", 'String'>
    readonly tenantId: FieldRef<"CategoryUsageStat", 'String'>
    readonly categoryId: FieldRef<"CategoryUsageStat", 'String'>
    readonly totalClassifications: FieldRef<"CategoryUsageStat", 'Int'>
    readonly activeClassifications: FieldRef<"CategoryUsageStat", 'Int'>
    readonly last30Days: FieldRef<"CategoryUsageStat", 'Int'>
    readonly trendingScore: FieldRef<"CategoryUsageStat", 'Decimal'>
    readonly entityTypeCounts: FieldRef<"CategoryUsageStat", 'Json'>
    readonly avgConfidenceScore: FieldRef<"CategoryUsageStat", 'Decimal'>
    readonly aiClassificationRate: FieldRef<"CategoryUsageStat", 'Decimal'>
    readonly calculatedAt: FieldRef<"CategoryUsageStat", 'DateTime'>
    readonly createdAt: FieldRef<"CategoryUsageStat", 'DateTime'>
    readonly updatedAt: FieldRef<"CategoryUsageStat", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CategoryUsageStat findUnique
   */
  export type CategoryUsageStatFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * Filter, which CategoryUsageStat to fetch.
     */
    where: CategoryUsageStatWhereUniqueInput
  }

  /**
   * CategoryUsageStat findUniqueOrThrow
   */
  export type CategoryUsageStatFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * Filter, which CategoryUsageStat to fetch.
     */
    where: CategoryUsageStatWhereUniqueInput
  }

  /**
   * CategoryUsageStat findFirst
   */
  export type CategoryUsageStatFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * Filter, which CategoryUsageStat to fetch.
     */
    where?: CategoryUsageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategoryUsageStats to fetch.
     */
    orderBy?: CategoryUsageStatOrderByWithRelationInput | CategoryUsageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CategoryUsageStats.
     */
    cursor?: CategoryUsageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategoryUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategoryUsageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CategoryUsageStats.
     */
    distinct?: CategoryUsageStatScalarFieldEnum | CategoryUsageStatScalarFieldEnum[]
  }

  /**
   * CategoryUsageStat findFirstOrThrow
   */
  export type CategoryUsageStatFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * Filter, which CategoryUsageStat to fetch.
     */
    where?: CategoryUsageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategoryUsageStats to fetch.
     */
    orderBy?: CategoryUsageStatOrderByWithRelationInput | CategoryUsageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CategoryUsageStats.
     */
    cursor?: CategoryUsageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategoryUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategoryUsageStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CategoryUsageStats.
     */
    distinct?: CategoryUsageStatScalarFieldEnum | CategoryUsageStatScalarFieldEnum[]
  }

  /**
   * CategoryUsageStat findMany
   */
  export type CategoryUsageStatFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * Filter, which CategoryUsageStats to fetch.
     */
    where?: CategoryUsageStatWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategoryUsageStats to fetch.
     */
    orderBy?: CategoryUsageStatOrderByWithRelationInput | CategoryUsageStatOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CategoryUsageStats.
     */
    cursor?: CategoryUsageStatWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategoryUsageStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategoryUsageStats.
     */
    skip?: number
    distinct?: CategoryUsageStatScalarFieldEnum | CategoryUsageStatScalarFieldEnum[]
  }

  /**
   * CategoryUsageStat create
   */
  export type CategoryUsageStatCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * The data needed to create a CategoryUsageStat.
     */
    data: XOR<CategoryUsageStatCreateInput, CategoryUsageStatUncheckedCreateInput>
  }

  /**
   * CategoryUsageStat createMany
   */
  export type CategoryUsageStatCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CategoryUsageStats.
     */
    data: CategoryUsageStatCreateManyInput | CategoryUsageStatCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CategoryUsageStat createManyAndReturn
   */
  export type CategoryUsageStatCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CategoryUsageStats.
     */
    data: CategoryUsageStatCreateManyInput | CategoryUsageStatCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CategoryUsageStat update
   */
  export type CategoryUsageStatUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * The data needed to update a CategoryUsageStat.
     */
    data: XOR<CategoryUsageStatUpdateInput, CategoryUsageStatUncheckedUpdateInput>
    /**
     * Choose, which CategoryUsageStat to update.
     */
    where: CategoryUsageStatWhereUniqueInput
  }

  /**
   * CategoryUsageStat updateMany
   */
  export type CategoryUsageStatUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CategoryUsageStats.
     */
    data: XOR<CategoryUsageStatUpdateManyMutationInput, CategoryUsageStatUncheckedUpdateManyInput>
    /**
     * Filter which CategoryUsageStats to update
     */
    where?: CategoryUsageStatWhereInput
  }

  /**
   * CategoryUsageStat upsert
   */
  export type CategoryUsageStatUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * The filter to search for the CategoryUsageStat to update in case it exists.
     */
    where: CategoryUsageStatWhereUniqueInput
    /**
     * In case the CategoryUsageStat found by the `where` argument doesn't exist, create a new CategoryUsageStat with this data.
     */
    create: XOR<CategoryUsageStatCreateInput, CategoryUsageStatUncheckedCreateInput>
    /**
     * In case the CategoryUsageStat was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CategoryUsageStatUpdateInput, CategoryUsageStatUncheckedUpdateInput>
  }

  /**
   * CategoryUsageStat delete
   */
  export type CategoryUsageStatDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
    /**
     * Filter which CategoryUsageStat to delete.
     */
    where: CategoryUsageStatWhereUniqueInput
  }

  /**
   * CategoryUsageStat deleteMany
   */
  export type CategoryUsageStatDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CategoryUsageStats to delete
     */
    where?: CategoryUsageStatWhereInput
  }

  /**
   * CategoryUsageStat without action
   */
  export type CategoryUsageStatDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategoryUsageStat
     */
    select?: CategoryUsageStatSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategoryUsageStatInclude<ExtArgs> | null
  }


  /**
   * Model TaxonomyHealthMetric
   */

  export type AggregateTaxonomyHealthMetric = {
    _count: TaxonomyHealthMetricCountAggregateOutputType | null
    _avg: TaxonomyHealthMetricAvgAggregateOutputType | null
    _sum: TaxonomyHealthMetricSumAggregateOutputType | null
    _min: TaxonomyHealthMetricMinAggregateOutputType | null
    _max: TaxonomyHealthMetricMaxAggregateOutputType | null
  }

  export type TaxonomyHealthMetricAvgAggregateOutputType = {
    totalCategories: number | null
    activeCategories: number | null
    deprecatedCategories: number | null
    maxDepth: number | null
    avgCategoriesPerLevel: Decimal | null
    totalClassifications: number | null
    aiClassificationsPct: Decimal | null
    avgConfidenceScore: Decimal | null
    pendingClassifications: number | null
    orphanedCategories: number | null
    duplicateNames: number | null
    emptyCategories: number | null
  }

  export type TaxonomyHealthMetricSumAggregateOutputType = {
    totalCategories: number | null
    activeCategories: number | null
    deprecatedCategories: number | null
    maxDepth: number | null
    avgCategoriesPerLevel: Decimal | null
    totalClassifications: number | null
    aiClassificationsPct: Decimal | null
    avgConfidenceScore: Decimal | null
    pendingClassifications: number | null
    orphanedCategories: number | null
    duplicateNames: number | null
    emptyCategories: number | null
  }

  export type TaxonomyHealthMetricMinAggregateOutputType = {
    id: string | null
    tenantId: string | null
    taxonomyId: string | null
    totalCategories: number | null
    activeCategories: number | null
    deprecatedCategories: number | null
    maxDepth: number | null
    avgCategoriesPerLevel: Decimal | null
    totalClassifications: number | null
    aiClassificationsPct: Decimal | null
    avgConfidenceScore: Decimal | null
    pendingClassifications: number | null
    orphanedCategories: number | null
    duplicateNames: number | null
    emptyCategories: number | null
    calculatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TaxonomyHealthMetricMaxAggregateOutputType = {
    id: string | null
    tenantId: string | null
    taxonomyId: string | null
    totalCategories: number | null
    activeCategories: number | null
    deprecatedCategories: number | null
    maxDepth: number | null
    avgCategoriesPerLevel: Decimal | null
    totalClassifications: number | null
    aiClassificationsPct: Decimal | null
    avgConfidenceScore: Decimal | null
    pendingClassifications: number | null
    orphanedCategories: number | null
    duplicateNames: number | null
    emptyCategories: number | null
    calculatedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type TaxonomyHealthMetricCountAggregateOutputType = {
    id: number
    tenantId: number
    taxonomyId: number
    totalCategories: number
    activeCategories: number
    deprecatedCategories: number
    maxDepth: number
    avgCategoriesPerLevel: number
    totalClassifications: number
    aiClassificationsPct: number
    avgConfidenceScore: number
    pendingClassifications: number
    orphanedCategories: number
    duplicateNames: number
    emptyCategories: number
    calculatedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type TaxonomyHealthMetricAvgAggregateInputType = {
    totalCategories?: true
    activeCategories?: true
    deprecatedCategories?: true
    maxDepth?: true
    avgCategoriesPerLevel?: true
    totalClassifications?: true
    aiClassificationsPct?: true
    avgConfidenceScore?: true
    pendingClassifications?: true
    orphanedCategories?: true
    duplicateNames?: true
    emptyCategories?: true
  }

  export type TaxonomyHealthMetricSumAggregateInputType = {
    totalCategories?: true
    activeCategories?: true
    deprecatedCategories?: true
    maxDepth?: true
    avgCategoriesPerLevel?: true
    totalClassifications?: true
    aiClassificationsPct?: true
    avgConfidenceScore?: true
    pendingClassifications?: true
    orphanedCategories?: true
    duplicateNames?: true
    emptyCategories?: true
  }

  export type TaxonomyHealthMetricMinAggregateInputType = {
    id?: true
    tenantId?: true
    taxonomyId?: true
    totalCategories?: true
    activeCategories?: true
    deprecatedCategories?: true
    maxDepth?: true
    avgCategoriesPerLevel?: true
    totalClassifications?: true
    aiClassificationsPct?: true
    avgConfidenceScore?: true
    pendingClassifications?: true
    orphanedCategories?: true
    duplicateNames?: true
    emptyCategories?: true
    calculatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TaxonomyHealthMetricMaxAggregateInputType = {
    id?: true
    tenantId?: true
    taxonomyId?: true
    totalCategories?: true
    activeCategories?: true
    deprecatedCategories?: true
    maxDepth?: true
    avgCategoriesPerLevel?: true
    totalClassifications?: true
    aiClassificationsPct?: true
    avgConfidenceScore?: true
    pendingClassifications?: true
    orphanedCategories?: true
    duplicateNames?: true
    emptyCategories?: true
    calculatedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type TaxonomyHealthMetricCountAggregateInputType = {
    id?: true
    tenantId?: true
    taxonomyId?: true
    totalCategories?: true
    activeCategories?: true
    deprecatedCategories?: true
    maxDepth?: true
    avgCategoriesPerLevel?: true
    totalClassifications?: true
    aiClassificationsPct?: true
    avgConfidenceScore?: true
    pendingClassifications?: true
    orphanedCategories?: true
    duplicateNames?: true
    emptyCategories?: true
    calculatedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type TaxonomyHealthMetricAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TaxonomyHealthMetric to aggregate.
     */
    where?: TaxonomyHealthMetricWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyHealthMetrics to fetch.
     */
    orderBy?: TaxonomyHealthMetricOrderByWithRelationInput | TaxonomyHealthMetricOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TaxonomyHealthMetricWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyHealthMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyHealthMetrics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TaxonomyHealthMetrics
    **/
    _count?: true | TaxonomyHealthMetricCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TaxonomyHealthMetricAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TaxonomyHealthMetricSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TaxonomyHealthMetricMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TaxonomyHealthMetricMaxAggregateInputType
  }

  export type GetTaxonomyHealthMetricAggregateType<T extends TaxonomyHealthMetricAggregateArgs> = {
        [P in keyof T & keyof AggregateTaxonomyHealthMetric]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTaxonomyHealthMetric[P]>
      : GetScalarType<T[P], AggregateTaxonomyHealthMetric[P]>
  }




  export type TaxonomyHealthMetricGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TaxonomyHealthMetricWhereInput
    orderBy?: TaxonomyHealthMetricOrderByWithAggregationInput | TaxonomyHealthMetricOrderByWithAggregationInput[]
    by: TaxonomyHealthMetricScalarFieldEnum[] | TaxonomyHealthMetricScalarFieldEnum
    having?: TaxonomyHealthMetricScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TaxonomyHealthMetricCountAggregateInputType | true
    _avg?: TaxonomyHealthMetricAvgAggregateInputType
    _sum?: TaxonomyHealthMetricSumAggregateInputType
    _min?: TaxonomyHealthMetricMinAggregateInputType
    _max?: TaxonomyHealthMetricMaxAggregateInputType
  }

  export type TaxonomyHealthMetricGroupByOutputType = {
    id: string
    tenantId: string
    taxonomyId: string
    totalCategories: number
    activeCategories: number
    deprecatedCategories: number
    maxDepth: number
    avgCategoriesPerLevel: Decimal
    totalClassifications: number
    aiClassificationsPct: Decimal
    avgConfidenceScore: Decimal
    pendingClassifications: number
    orphanedCategories: number
    duplicateNames: number
    emptyCategories: number
    calculatedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: TaxonomyHealthMetricCountAggregateOutputType | null
    _avg: TaxonomyHealthMetricAvgAggregateOutputType | null
    _sum: TaxonomyHealthMetricSumAggregateOutputType | null
    _min: TaxonomyHealthMetricMinAggregateOutputType | null
    _max: TaxonomyHealthMetricMaxAggregateOutputType | null
  }

  type GetTaxonomyHealthMetricGroupByPayload<T extends TaxonomyHealthMetricGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TaxonomyHealthMetricGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TaxonomyHealthMetricGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TaxonomyHealthMetricGroupByOutputType[P]>
            : GetScalarType<T[P], TaxonomyHealthMetricGroupByOutputType[P]>
        }
      >
    >


  export type TaxonomyHealthMetricSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    taxonomyId?: boolean
    totalCategories?: boolean
    activeCategories?: boolean
    deprecatedCategories?: boolean
    maxDepth?: boolean
    avgCategoriesPerLevel?: boolean
    totalClassifications?: boolean
    aiClassificationsPct?: boolean
    avgConfidenceScore?: boolean
    pendingClassifications?: boolean
    orphanedCategories?: boolean
    duplicateNames?: boolean
    emptyCategories?: boolean
    calculatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomyHealthMetric"]>

  export type TaxonomyHealthMetricSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tenantId?: boolean
    taxonomyId?: boolean
    totalCategories?: boolean
    activeCategories?: boolean
    deprecatedCategories?: boolean
    maxDepth?: boolean
    avgCategoriesPerLevel?: boolean
    totalClassifications?: boolean
    aiClassificationsPct?: boolean
    avgConfidenceScore?: boolean
    pendingClassifications?: boolean
    orphanedCategories?: boolean
    duplicateNames?: boolean
    emptyCategories?: boolean
    calculatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["taxonomyHealthMetric"]>

  export type TaxonomyHealthMetricSelectScalar = {
    id?: boolean
    tenantId?: boolean
    taxonomyId?: boolean
    totalCategories?: boolean
    activeCategories?: boolean
    deprecatedCategories?: boolean
    maxDepth?: boolean
    avgCategoriesPerLevel?: boolean
    totalClassifications?: boolean
    aiClassificationsPct?: boolean
    avgConfidenceScore?: boolean
    pendingClassifications?: boolean
    orphanedCategories?: boolean
    duplicateNames?: boolean
    emptyCategories?: boolean
    calculatedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type TaxonomyHealthMetricInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
  }
  export type TaxonomyHealthMetricIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    taxonomy?: boolean | TaxonomyDefaultArgs<ExtArgs>
  }

  export type $TaxonomyHealthMetricPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TaxonomyHealthMetric"
    objects: {
      taxonomy: Prisma.$TaxonomyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tenantId: string
      taxonomyId: string
      totalCategories: number
      activeCategories: number
      deprecatedCategories: number
      maxDepth: number
      avgCategoriesPerLevel: Prisma.Decimal
      totalClassifications: number
      aiClassificationsPct: Prisma.Decimal
      avgConfidenceScore: Prisma.Decimal
      pendingClassifications: number
      orphanedCategories: number
      duplicateNames: number
      emptyCategories: number
      calculatedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["taxonomyHealthMetric"]>
    composites: {}
  }

  type TaxonomyHealthMetricGetPayload<S extends boolean | null | undefined | TaxonomyHealthMetricDefaultArgs> = $Result.GetResult<Prisma.$TaxonomyHealthMetricPayload, S>

  type TaxonomyHealthMetricCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TaxonomyHealthMetricFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TaxonomyHealthMetricCountAggregateInputType | true
    }

  export interface TaxonomyHealthMetricDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TaxonomyHealthMetric'], meta: { name: 'TaxonomyHealthMetric' } }
    /**
     * Find zero or one TaxonomyHealthMetric that matches the filter.
     * @param {TaxonomyHealthMetricFindUniqueArgs} args - Arguments to find a TaxonomyHealthMetric
     * @example
     * // Get one TaxonomyHealthMetric
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TaxonomyHealthMetricFindUniqueArgs>(args: SelectSubset<T, TaxonomyHealthMetricFindUniqueArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TaxonomyHealthMetric that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TaxonomyHealthMetricFindUniqueOrThrowArgs} args - Arguments to find a TaxonomyHealthMetric
     * @example
     * // Get one TaxonomyHealthMetric
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TaxonomyHealthMetricFindUniqueOrThrowArgs>(args: SelectSubset<T, TaxonomyHealthMetricFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TaxonomyHealthMetric that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricFindFirstArgs} args - Arguments to find a TaxonomyHealthMetric
     * @example
     * // Get one TaxonomyHealthMetric
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TaxonomyHealthMetricFindFirstArgs>(args?: SelectSubset<T, TaxonomyHealthMetricFindFirstArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TaxonomyHealthMetric that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricFindFirstOrThrowArgs} args - Arguments to find a TaxonomyHealthMetric
     * @example
     * // Get one TaxonomyHealthMetric
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TaxonomyHealthMetricFindFirstOrThrowArgs>(args?: SelectSubset<T, TaxonomyHealthMetricFindFirstOrThrowArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TaxonomyHealthMetrics that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TaxonomyHealthMetrics
     * const taxonomyHealthMetrics = await prisma.taxonomyHealthMetric.findMany()
     * 
     * // Get first 10 TaxonomyHealthMetrics
     * const taxonomyHealthMetrics = await prisma.taxonomyHealthMetric.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const taxonomyHealthMetricWithIdOnly = await prisma.taxonomyHealthMetric.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TaxonomyHealthMetricFindManyArgs>(args?: SelectSubset<T, TaxonomyHealthMetricFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TaxonomyHealthMetric.
     * @param {TaxonomyHealthMetricCreateArgs} args - Arguments to create a TaxonomyHealthMetric.
     * @example
     * // Create one TaxonomyHealthMetric
     * const TaxonomyHealthMetric = await prisma.taxonomyHealthMetric.create({
     *   data: {
     *     // ... data to create a TaxonomyHealthMetric
     *   }
     * })
     * 
     */
    create<T extends TaxonomyHealthMetricCreateArgs>(args: SelectSubset<T, TaxonomyHealthMetricCreateArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TaxonomyHealthMetrics.
     * @param {TaxonomyHealthMetricCreateManyArgs} args - Arguments to create many TaxonomyHealthMetrics.
     * @example
     * // Create many TaxonomyHealthMetrics
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TaxonomyHealthMetricCreateManyArgs>(args?: SelectSubset<T, TaxonomyHealthMetricCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TaxonomyHealthMetrics and returns the data saved in the database.
     * @param {TaxonomyHealthMetricCreateManyAndReturnArgs} args - Arguments to create many TaxonomyHealthMetrics.
     * @example
     * // Create many TaxonomyHealthMetrics
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TaxonomyHealthMetrics and only return the `id`
     * const taxonomyHealthMetricWithIdOnly = await prisma.taxonomyHealthMetric.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TaxonomyHealthMetricCreateManyAndReturnArgs>(args?: SelectSubset<T, TaxonomyHealthMetricCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TaxonomyHealthMetric.
     * @param {TaxonomyHealthMetricDeleteArgs} args - Arguments to delete one TaxonomyHealthMetric.
     * @example
     * // Delete one TaxonomyHealthMetric
     * const TaxonomyHealthMetric = await prisma.taxonomyHealthMetric.delete({
     *   where: {
     *     // ... filter to delete one TaxonomyHealthMetric
     *   }
     * })
     * 
     */
    delete<T extends TaxonomyHealthMetricDeleteArgs>(args: SelectSubset<T, TaxonomyHealthMetricDeleteArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TaxonomyHealthMetric.
     * @param {TaxonomyHealthMetricUpdateArgs} args - Arguments to update one TaxonomyHealthMetric.
     * @example
     * // Update one TaxonomyHealthMetric
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TaxonomyHealthMetricUpdateArgs>(args: SelectSubset<T, TaxonomyHealthMetricUpdateArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TaxonomyHealthMetrics.
     * @param {TaxonomyHealthMetricDeleteManyArgs} args - Arguments to filter TaxonomyHealthMetrics to delete.
     * @example
     * // Delete a few TaxonomyHealthMetrics
     * const { count } = await prisma.taxonomyHealthMetric.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TaxonomyHealthMetricDeleteManyArgs>(args?: SelectSubset<T, TaxonomyHealthMetricDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TaxonomyHealthMetrics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TaxonomyHealthMetrics
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TaxonomyHealthMetricUpdateManyArgs>(args: SelectSubset<T, TaxonomyHealthMetricUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TaxonomyHealthMetric.
     * @param {TaxonomyHealthMetricUpsertArgs} args - Arguments to update or create a TaxonomyHealthMetric.
     * @example
     * // Update or create a TaxonomyHealthMetric
     * const taxonomyHealthMetric = await prisma.taxonomyHealthMetric.upsert({
     *   create: {
     *     // ... data to create a TaxonomyHealthMetric
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TaxonomyHealthMetric we want to update
     *   }
     * })
     */
    upsert<T extends TaxonomyHealthMetricUpsertArgs>(args: SelectSubset<T, TaxonomyHealthMetricUpsertArgs<ExtArgs>>): Prisma__TaxonomyHealthMetricClient<$Result.GetResult<Prisma.$TaxonomyHealthMetricPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TaxonomyHealthMetrics.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricCountArgs} args - Arguments to filter TaxonomyHealthMetrics to count.
     * @example
     * // Count the number of TaxonomyHealthMetrics
     * const count = await prisma.taxonomyHealthMetric.count({
     *   where: {
     *     // ... the filter for the TaxonomyHealthMetrics we want to count
     *   }
     * })
    **/
    count<T extends TaxonomyHealthMetricCountArgs>(
      args?: Subset<T, TaxonomyHealthMetricCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TaxonomyHealthMetricCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TaxonomyHealthMetric.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TaxonomyHealthMetricAggregateArgs>(args: Subset<T, TaxonomyHealthMetricAggregateArgs>): Prisma.PrismaPromise<GetTaxonomyHealthMetricAggregateType<T>>

    /**
     * Group by TaxonomyHealthMetric.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TaxonomyHealthMetricGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TaxonomyHealthMetricGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TaxonomyHealthMetricGroupByArgs['orderBy'] }
        : { orderBy?: TaxonomyHealthMetricGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TaxonomyHealthMetricGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaxonomyHealthMetricGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TaxonomyHealthMetric model
   */
  readonly fields: TaxonomyHealthMetricFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TaxonomyHealthMetric.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TaxonomyHealthMetricClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    taxonomy<T extends TaxonomyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TaxonomyDefaultArgs<ExtArgs>>): Prisma__TaxonomyClient<$Result.GetResult<Prisma.$TaxonomyPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TaxonomyHealthMetric model
   */ 
  interface TaxonomyHealthMetricFieldRefs {
    readonly id: FieldRef<"TaxonomyHealthMetric", 'String'>
    readonly tenantId: FieldRef<"TaxonomyHealthMetric", 'String'>
    readonly taxonomyId: FieldRef<"TaxonomyHealthMetric", 'String'>
    readonly totalCategories: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly activeCategories: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly deprecatedCategories: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly maxDepth: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly avgCategoriesPerLevel: FieldRef<"TaxonomyHealthMetric", 'Decimal'>
    readonly totalClassifications: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly aiClassificationsPct: FieldRef<"TaxonomyHealthMetric", 'Decimal'>
    readonly avgConfidenceScore: FieldRef<"TaxonomyHealthMetric", 'Decimal'>
    readonly pendingClassifications: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly orphanedCategories: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly duplicateNames: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly emptyCategories: FieldRef<"TaxonomyHealthMetric", 'Int'>
    readonly calculatedAt: FieldRef<"TaxonomyHealthMetric", 'DateTime'>
    readonly createdAt: FieldRef<"TaxonomyHealthMetric", 'DateTime'>
    readonly updatedAt: FieldRef<"TaxonomyHealthMetric", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TaxonomyHealthMetric findUnique
   */
  export type TaxonomyHealthMetricFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyHealthMetric to fetch.
     */
    where: TaxonomyHealthMetricWhereUniqueInput
  }

  /**
   * TaxonomyHealthMetric findUniqueOrThrow
   */
  export type TaxonomyHealthMetricFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyHealthMetric to fetch.
     */
    where: TaxonomyHealthMetricWhereUniqueInput
  }

  /**
   * TaxonomyHealthMetric findFirst
   */
  export type TaxonomyHealthMetricFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyHealthMetric to fetch.
     */
    where?: TaxonomyHealthMetricWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyHealthMetrics to fetch.
     */
    orderBy?: TaxonomyHealthMetricOrderByWithRelationInput | TaxonomyHealthMetricOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TaxonomyHealthMetrics.
     */
    cursor?: TaxonomyHealthMetricWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyHealthMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyHealthMetrics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TaxonomyHealthMetrics.
     */
    distinct?: TaxonomyHealthMetricScalarFieldEnum | TaxonomyHealthMetricScalarFieldEnum[]
  }

  /**
   * TaxonomyHealthMetric findFirstOrThrow
   */
  export type TaxonomyHealthMetricFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyHealthMetric to fetch.
     */
    where?: TaxonomyHealthMetricWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyHealthMetrics to fetch.
     */
    orderBy?: TaxonomyHealthMetricOrderByWithRelationInput | TaxonomyHealthMetricOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TaxonomyHealthMetrics.
     */
    cursor?: TaxonomyHealthMetricWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyHealthMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyHealthMetrics.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TaxonomyHealthMetrics.
     */
    distinct?: TaxonomyHealthMetricScalarFieldEnum | TaxonomyHealthMetricScalarFieldEnum[]
  }

  /**
   * TaxonomyHealthMetric findMany
   */
  export type TaxonomyHealthMetricFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * Filter, which TaxonomyHealthMetrics to fetch.
     */
    where?: TaxonomyHealthMetricWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TaxonomyHealthMetrics to fetch.
     */
    orderBy?: TaxonomyHealthMetricOrderByWithRelationInput | TaxonomyHealthMetricOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TaxonomyHealthMetrics.
     */
    cursor?: TaxonomyHealthMetricWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TaxonomyHealthMetrics from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TaxonomyHealthMetrics.
     */
    skip?: number
    distinct?: TaxonomyHealthMetricScalarFieldEnum | TaxonomyHealthMetricScalarFieldEnum[]
  }

  /**
   * TaxonomyHealthMetric create
   */
  export type TaxonomyHealthMetricCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * The data needed to create a TaxonomyHealthMetric.
     */
    data: XOR<TaxonomyHealthMetricCreateInput, TaxonomyHealthMetricUncheckedCreateInput>
  }

  /**
   * TaxonomyHealthMetric createMany
   */
  export type TaxonomyHealthMetricCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TaxonomyHealthMetrics.
     */
    data: TaxonomyHealthMetricCreateManyInput | TaxonomyHealthMetricCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TaxonomyHealthMetric createManyAndReturn
   */
  export type TaxonomyHealthMetricCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TaxonomyHealthMetrics.
     */
    data: TaxonomyHealthMetricCreateManyInput | TaxonomyHealthMetricCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TaxonomyHealthMetric update
   */
  export type TaxonomyHealthMetricUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * The data needed to update a TaxonomyHealthMetric.
     */
    data: XOR<TaxonomyHealthMetricUpdateInput, TaxonomyHealthMetricUncheckedUpdateInput>
    /**
     * Choose, which TaxonomyHealthMetric to update.
     */
    where: TaxonomyHealthMetricWhereUniqueInput
  }

  /**
   * TaxonomyHealthMetric updateMany
   */
  export type TaxonomyHealthMetricUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TaxonomyHealthMetrics.
     */
    data: XOR<TaxonomyHealthMetricUpdateManyMutationInput, TaxonomyHealthMetricUncheckedUpdateManyInput>
    /**
     * Filter which TaxonomyHealthMetrics to update
     */
    where?: TaxonomyHealthMetricWhereInput
  }

  /**
   * TaxonomyHealthMetric upsert
   */
  export type TaxonomyHealthMetricUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * The filter to search for the TaxonomyHealthMetric to update in case it exists.
     */
    where: TaxonomyHealthMetricWhereUniqueInput
    /**
     * In case the TaxonomyHealthMetric found by the `where` argument doesn't exist, create a new TaxonomyHealthMetric with this data.
     */
    create: XOR<TaxonomyHealthMetricCreateInput, TaxonomyHealthMetricUncheckedCreateInput>
    /**
     * In case the TaxonomyHealthMetric was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TaxonomyHealthMetricUpdateInput, TaxonomyHealthMetricUncheckedUpdateInput>
  }

  /**
   * TaxonomyHealthMetric delete
   */
  export type TaxonomyHealthMetricDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
    /**
     * Filter which TaxonomyHealthMetric to delete.
     */
    where: TaxonomyHealthMetricWhereUniqueInput
  }

  /**
   * TaxonomyHealthMetric deleteMany
   */
  export type TaxonomyHealthMetricDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TaxonomyHealthMetrics to delete
     */
    where?: TaxonomyHealthMetricWhereInput
  }

  /**
   * TaxonomyHealthMetric without action
   */
  export type TaxonomyHealthMetricDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TaxonomyHealthMetric
     */
    select?: TaxonomyHealthMetricSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TaxonomyHealthMetricInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const NamespaceScalarFieldEnum: {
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

  export type NamespaceScalarFieldEnum = (typeof NamespaceScalarFieldEnum)[keyof typeof NamespaceScalarFieldEnum]


  export const TaxonomyScalarFieldEnum: {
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

  export type TaxonomyScalarFieldEnum = (typeof TaxonomyScalarFieldEnum)[keyof typeof TaxonomyScalarFieldEnum]


  export const CategoryScalarFieldEnum: {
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

  export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum]


  export const ClassificationScalarFieldEnum: {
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

  export type ClassificationScalarFieldEnum = (typeof ClassificationScalarFieldEnum)[keyof typeof ClassificationScalarFieldEnum]


  export const ClassificationHistoryScalarFieldEnum: {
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

  export type ClassificationHistoryScalarFieldEnum = (typeof ClassificationHistoryScalarFieldEnum)[keyof typeof ClassificationHistoryScalarFieldEnum]


  export const CategoryUsageStatScalarFieldEnum: {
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

  export type CategoryUsageStatScalarFieldEnum = (typeof CategoryUsageStatScalarFieldEnum)[keyof typeof CategoryUsageStatScalarFieldEnum]


  export const TaxonomyHealthMetricScalarFieldEnum: {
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

  export type TaxonomyHealthMetricScalarFieldEnum = (typeof TaxonomyHealthMetricScalarFieldEnum)[keyof typeof TaxonomyHealthMetricScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'NamespaceType'
   */
  export type EnumNamespaceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NamespaceType'>
    


  /**
   * Reference to a field of type 'NamespaceType[]'
   */
  export type ListEnumNamespaceTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NamespaceType[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'TaxonomyStatus'
   */
  export type EnumTaxonomyStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxonomyStatus'>
    


  /**
   * Reference to a field of type 'TaxonomyStatus[]'
   */
  export type ListEnumTaxonomyStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxonomyStatus[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'ClassificationSource'
   */
  export type EnumClassificationSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClassificationSource'>
    


  /**
   * Reference to a field of type 'ClassificationSource[]'
   */
  export type ListEnumClassificationSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClassificationSource[]'>
    


  /**
   * Reference to a field of type 'ClassificationStatus'
   */
  export type EnumClassificationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClassificationStatus'>
    


  /**
   * Reference to a field of type 'ClassificationStatus[]'
   */
  export type ListEnumClassificationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClassificationStatus[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type NamespaceWhereInput = {
    AND?: NamespaceWhereInput | NamespaceWhereInput[]
    OR?: NamespaceWhereInput[]
    NOT?: NamespaceWhereInput | NamespaceWhereInput[]
    id?: UuidFilter<"Namespace"> | string
    name?: StringFilter<"Namespace"> | string
    description?: StringNullableFilter<"Namespace"> | string | null
    type?: EnumNamespaceTypeFilter<"Namespace"> | $Enums.NamespaceType
    editable?: BoolFilter<"Namespace"> | boolean
    metadata?: JsonFilter<"Namespace">
    createdAt?: DateTimeFilter<"Namespace"> | Date | string
    updatedAt?: DateTimeFilter<"Namespace"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Namespace"> | Date | string | null
    version?: IntFilter<"Namespace"> | number
    createdBy?: UuidNullableFilter<"Namespace"> | string | null
    updatedBy?: UuidNullableFilter<"Namespace"> | string | null
    taxonomies?: TaxonomyListRelationFilter
  }

  export type NamespaceOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    type?: SortOrder
    editable?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    taxonomies?: TaxonomyOrderByRelationAggregateInput
  }

  export type NamespaceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    name?: string
    AND?: NamespaceWhereInput | NamespaceWhereInput[]
    OR?: NamespaceWhereInput[]
    NOT?: NamespaceWhereInput | NamespaceWhereInput[]
    description?: StringNullableFilter<"Namespace"> | string | null
    type?: EnumNamespaceTypeFilter<"Namespace"> | $Enums.NamespaceType
    editable?: BoolFilter<"Namespace"> | boolean
    metadata?: JsonFilter<"Namespace">
    createdAt?: DateTimeFilter<"Namespace"> | Date | string
    updatedAt?: DateTimeFilter<"Namespace"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Namespace"> | Date | string | null
    version?: IntFilter<"Namespace"> | number
    createdBy?: UuidNullableFilter<"Namespace"> | string | null
    updatedBy?: UuidNullableFilter<"Namespace"> | string | null
    taxonomies?: TaxonomyListRelationFilter
  }, "id" | "name">

  export type NamespaceOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    type?: SortOrder
    editable?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: NamespaceCountOrderByAggregateInput
    _avg?: NamespaceAvgOrderByAggregateInput
    _max?: NamespaceMaxOrderByAggregateInput
    _min?: NamespaceMinOrderByAggregateInput
    _sum?: NamespaceSumOrderByAggregateInput
  }

  export type NamespaceScalarWhereWithAggregatesInput = {
    AND?: NamespaceScalarWhereWithAggregatesInput | NamespaceScalarWhereWithAggregatesInput[]
    OR?: NamespaceScalarWhereWithAggregatesInput[]
    NOT?: NamespaceScalarWhereWithAggregatesInput | NamespaceScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Namespace"> | string
    name?: StringWithAggregatesFilter<"Namespace"> | string
    description?: StringNullableWithAggregatesFilter<"Namespace"> | string | null
    type?: EnumNamespaceTypeWithAggregatesFilter<"Namespace"> | $Enums.NamespaceType
    editable?: BoolWithAggregatesFilter<"Namespace"> | boolean
    metadata?: JsonWithAggregatesFilter<"Namespace">
    createdAt?: DateTimeWithAggregatesFilter<"Namespace"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Namespace"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Namespace"> | Date | string | null
    version?: IntWithAggregatesFilter<"Namespace"> | number
    createdBy?: UuidNullableWithAggregatesFilter<"Namespace"> | string | null
    updatedBy?: UuidNullableWithAggregatesFilter<"Namespace"> | string | null
  }

  export type TaxonomyWhereInput = {
    AND?: TaxonomyWhereInput | TaxonomyWhereInput[]
    OR?: TaxonomyWhereInput[]
    NOT?: TaxonomyWhereInput | TaxonomyWhereInput[]
    id?: UuidFilter<"Taxonomy"> | string
    tenantId?: UuidFilter<"Taxonomy"> | string
    namespace?: StringFilter<"Taxonomy"> | string
    entityType?: StringFilter<"Taxonomy"> | string
    name?: StringFilter<"Taxonomy"> | string
    description?: StringNullableFilter<"Taxonomy"> | string | null
    status?: EnumTaxonomyStatusFilter<"Taxonomy"> | $Enums.TaxonomyStatus
    metadata?: JsonFilter<"Taxonomy">
    createdAt?: DateTimeFilter<"Taxonomy"> | Date | string
    updatedAt?: DateTimeFilter<"Taxonomy"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Taxonomy"> | Date | string | null
    version?: IntFilter<"Taxonomy"> | number
    createdBy?: UuidNullableFilter<"Taxonomy"> | string | null
    updatedBy?: UuidNullableFilter<"Taxonomy"> | string | null
    namespaceRef?: XOR<NamespaceRelationFilter, NamespaceWhereInput>
    categories?: CategoryListRelationFilter
    healthMetrics?: TaxonomyHealthMetricListRelationFilter
  }

  export type TaxonomyOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    namespace?: SortOrder
    entityType?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    namespaceRef?: NamespaceOrderByWithRelationInput
    categories?: CategoryOrderByRelationAggregateInput
    healthMetrics?: TaxonomyHealthMetricOrderByRelationAggregateInput
  }

  export type TaxonomyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    uk_taxonomies_namespace_entity_type?: TaxonomyUk_taxonomies_namespace_entity_typeCompoundUniqueInput
    AND?: TaxonomyWhereInput | TaxonomyWhereInput[]
    OR?: TaxonomyWhereInput[]
    NOT?: TaxonomyWhereInput | TaxonomyWhereInput[]
    tenantId?: UuidFilter<"Taxonomy"> | string
    namespace?: StringFilter<"Taxonomy"> | string
    entityType?: StringFilter<"Taxonomy"> | string
    name?: StringFilter<"Taxonomy"> | string
    description?: StringNullableFilter<"Taxonomy"> | string | null
    status?: EnumTaxonomyStatusFilter<"Taxonomy"> | $Enums.TaxonomyStatus
    metadata?: JsonFilter<"Taxonomy">
    createdAt?: DateTimeFilter<"Taxonomy"> | Date | string
    updatedAt?: DateTimeFilter<"Taxonomy"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Taxonomy"> | Date | string | null
    version?: IntFilter<"Taxonomy"> | number
    createdBy?: UuidNullableFilter<"Taxonomy"> | string | null
    updatedBy?: UuidNullableFilter<"Taxonomy"> | string | null
    namespaceRef?: XOR<NamespaceRelationFilter, NamespaceWhereInput>
    categories?: CategoryListRelationFilter
    healthMetrics?: TaxonomyHealthMetricListRelationFilter
  }, "id" | "uk_taxonomies_namespace_entity_type">

  export type TaxonomyOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    namespace?: SortOrder
    entityType?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    status?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: TaxonomyCountOrderByAggregateInput
    _avg?: TaxonomyAvgOrderByAggregateInput
    _max?: TaxonomyMaxOrderByAggregateInput
    _min?: TaxonomyMinOrderByAggregateInput
    _sum?: TaxonomySumOrderByAggregateInput
  }

  export type TaxonomyScalarWhereWithAggregatesInput = {
    AND?: TaxonomyScalarWhereWithAggregatesInput | TaxonomyScalarWhereWithAggregatesInput[]
    OR?: TaxonomyScalarWhereWithAggregatesInput[]
    NOT?: TaxonomyScalarWhereWithAggregatesInput | TaxonomyScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Taxonomy"> | string
    tenantId?: UuidWithAggregatesFilter<"Taxonomy"> | string
    namespace?: StringWithAggregatesFilter<"Taxonomy"> | string
    entityType?: StringWithAggregatesFilter<"Taxonomy"> | string
    name?: StringWithAggregatesFilter<"Taxonomy"> | string
    description?: StringNullableWithAggregatesFilter<"Taxonomy"> | string | null
    status?: EnumTaxonomyStatusWithAggregatesFilter<"Taxonomy"> | $Enums.TaxonomyStatus
    metadata?: JsonWithAggregatesFilter<"Taxonomy">
    createdAt?: DateTimeWithAggregatesFilter<"Taxonomy"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Taxonomy"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Taxonomy"> | Date | string | null
    version?: IntWithAggregatesFilter<"Taxonomy"> | number
    createdBy?: UuidNullableWithAggregatesFilter<"Taxonomy"> | string | null
    updatedBy?: UuidNullableWithAggregatesFilter<"Taxonomy"> | string | null
  }

  export type CategoryWhereInput = {
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    id?: UuidFilter<"Category"> | string
    tenantId?: UuidFilter<"Category"> | string
    taxonomyId?: UuidFilter<"Category"> | string
    parentId?: UuidNullableFilter<"Category"> | string | null
    name?: StringFilter<"Category"> | string
    slug?: StringFilter<"Category"> | string
    description?: StringNullableFilter<"Category"> | string | null
    level?: IntFilter<"Category"> | number
    path?: StringFilter<"Category"> | string
    sortOrder?: IntFilter<"Category"> | number
    isLeaf?: BoolFilter<"Category"> | boolean
    metadata?: JsonFilter<"Category">
    iconUrl?: StringNullableFilter<"Category"> | string | null
    color?: StringNullableFilter<"Category"> | string | null
    synonyms?: StringNullableListFilter<"Category">
    aiGenerated?: BoolFilter<"Category"> | boolean
    confidenceScore?: DecimalNullableFilter<"Category"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeFilter<"Category"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Category"> | Date | string | null
    version?: IntFilter<"Category"> | number
    createdBy?: UuidNullableFilter<"Category"> | string | null
    updatedBy?: UuidNullableFilter<"Category"> | string | null
    taxonomy?: XOR<TaxonomyRelationFilter, TaxonomyWhereInput>
    parent?: XOR<CategoryNullableRelationFilter, CategoryWhereInput> | null
    children?: CategoryListRelationFilter
    classifications?: ClassificationListRelationFilter
    usageStats?: CategoryUsageStatListRelationFilter
  }

  export type CategoryOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    parentId?: SortOrderInput | SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrderInput | SortOrder
    level?: SortOrder
    path?: SortOrder
    sortOrder?: SortOrder
    isLeaf?: SortOrder
    metadata?: SortOrder
    iconUrl?: SortOrderInput | SortOrder
    color?: SortOrderInput | SortOrder
    synonyms?: SortOrder
    aiGenerated?: SortOrder
    confidenceScore?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    taxonomy?: TaxonomyOrderByWithRelationInput
    parent?: CategoryOrderByWithRelationInput
    children?: CategoryOrderByRelationAggregateInput
    classifications?: ClassificationOrderByRelationAggregateInput
    usageStats?: CategoryUsageStatOrderByRelationAggregateInput
  }

  export type CategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    uk_categories_taxonomy_name?: CategoryUk_categories_taxonomy_nameCompoundUniqueInput
    uk_categories_taxonomy_slug?: CategoryUk_categories_taxonomy_slugCompoundUniqueInput
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    tenantId?: UuidFilter<"Category"> | string
    taxonomyId?: UuidFilter<"Category"> | string
    parentId?: UuidNullableFilter<"Category"> | string | null
    name?: StringFilter<"Category"> | string
    slug?: StringFilter<"Category"> | string
    description?: StringNullableFilter<"Category"> | string | null
    level?: IntFilter<"Category"> | number
    path?: StringFilter<"Category"> | string
    sortOrder?: IntFilter<"Category"> | number
    isLeaf?: BoolFilter<"Category"> | boolean
    metadata?: JsonFilter<"Category">
    iconUrl?: StringNullableFilter<"Category"> | string | null
    color?: StringNullableFilter<"Category"> | string | null
    synonyms?: StringNullableListFilter<"Category">
    aiGenerated?: BoolFilter<"Category"> | boolean
    confidenceScore?: DecimalNullableFilter<"Category"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeFilter<"Category"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Category"> | Date | string | null
    version?: IntFilter<"Category"> | number
    createdBy?: UuidNullableFilter<"Category"> | string | null
    updatedBy?: UuidNullableFilter<"Category"> | string | null
    taxonomy?: XOR<TaxonomyRelationFilter, TaxonomyWhereInput>
    parent?: XOR<CategoryNullableRelationFilter, CategoryWhereInput> | null
    children?: CategoryListRelationFilter
    classifications?: ClassificationListRelationFilter
    usageStats?: CategoryUsageStatListRelationFilter
  }, "id" | "uk_categories_taxonomy_name" | "uk_categories_taxonomy_slug">

  export type CategoryOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    parentId?: SortOrderInput | SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrderInput | SortOrder
    level?: SortOrder
    path?: SortOrder
    sortOrder?: SortOrder
    isLeaf?: SortOrder
    metadata?: SortOrder
    iconUrl?: SortOrderInput | SortOrder
    color?: SortOrderInput | SortOrder
    synonyms?: SortOrder
    aiGenerated?: SortOrder
    confidenceScore?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: CategoryCountOrderByAggregateInput
    _avg?: CategoryAvgOrderByAggregateInput
    _max?: CategoryMaxOrderByAggregateInput
    _min?: CategoryMinOrderByAggregateInput
    _sum?: CategorySumOrderByAggregateInput
  }

  export type CategoryScalarWhereWithAggregatesInput = {
    AND?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    OR?: CategoryScalarWhereWithAggregatesInput[]
    NOT?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Category"> | string
    tenantId?: UuidWithAggregatesFilter<"Category"> | string
    taxonomyId?: UuidWithAggregatesFilter<"Category"> | string
    parentId?: UuidNullableWithAggregatesFilter<"Category"> | string | null
    name?: StringWithAggregatesFilter<"Category"> | string
    slug?: StringWithAggregatesFilter<"Category"> | string
    description?: StringNullableWithAggregatesFilter<"Category"> | string | null
    level?: IntWithAggregatesFilter<"Category"> | number
    path?: StringWithAggregatesFilter<"Category"> | string
    sortOrder?: IntWithAggregatesFilter<"Category"> | number
    isLeaf?: BoolWithAggregatesFilter<"Category"> | boolean
    metadata?: JsonWithAggregatesFilter<"Category">
    iconUrl?: StringNullableWithAggregatesFilter<"Category"> | string | null
    color?: StringNullableWithAggregatesFilter<"Category"> | string | null
    synonyms?: StringNullableListFilter<"Category">
    aiGenerated?: BoolWithAggregatesFilter<"Category"> | boolean
    confidenceScore?: DecimalNullableWithAggregatesFilter<"Category"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Category"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Category"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Category"> | Date | string | null
    version?: IntWithAggregatesFilter<"Category"> | number
    createdBy?: UuidNullableWithAggregatesFilter<"Category"> | string | null
    updatedBy?: UuidNullableWithAggregatesFilter<"Category"> | string | null
  }

  export type ClassificationWhereInput = {
    AND?: ClassificationWhereInput | ClassificationWhereInput[]
    OR?: ClassificationWhereInput[]
    NOT?: ClassificationWhereInput | ClassificationWhereInput[]
    id?: UuidFilter<"Classification"> | string
    tenantId?: UuidFilter<"Classification"> | string
    entityType?: StringFilter<"Classification"> | string
    entityId?: UuidFilter<"Classification"> | string
    categoryId?: UuidFilter<"Classification"> | string
    confidenceScore?: DecimalFilter<"Classification"> | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFilter<"Classification"> | $Enums.ClassificationSource
    assignmentContext?: JsonFilter<"Classification">
    status?: EnumClassificationStatusFilter<"Classification"> | $Enums.ClassificationStatus
    expiresAt?: DateTimeNullableFilter<"Classification"> | Date | string | null
    createdAt?: DateTimeFilter<"Classification"> | Date | string
    updatedAt?: DateTimeFilter<"Classification"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Classification"> | Date | string | null
    version?: IntFilter<"Classification"> | number
    createdBy?: UuidNullableFilter<"Classification"> | string | null
    updatedBy?: UuidNullableFilter<"Classification"> | string | null
    category?: XOR<CategoryRelationFilter, CategoryWhereInput>
    history?: ClassificationHistoryListRelationFilter
  }

  export type ClassificationOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    categoryId?: SortOrder
    confidenceScore?: SortOrder
    assignedBy?: SortOrder
    assignmentContext?: SortOrder
    status?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    category?: CategoryOrderByWithRelationInput
    history?: ClassificationHistoryOrderByRelationAggregateInput
  }

  export type ClassificationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    uk_classifications_entity_category?: ClassificationUk_classifications_entity_categoryCompoundUniqueInput
    AND?: ClassificationWhereInput | ClassificationWhereInput[]
    OR?: ClassificationWhereInput[]
    NOT?: ClassificationWhereInput | ClassificationWhereInput[]
    tenantId?: UuidFilter<"Classification"> | string
    entityType?: StringFilter<"Classification"> | string
    entityId?: UuidFilter<"Classification"> | string
    categoryId?: UuidFilter<"Classification"> | string
    confidenceScore?: DecimalFilter<"Classification"> | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFilter<"Classification"> | $Enums.ClassificationSource
    assignmentContext?: JsonFilter<"Classification">
    status?: EnumClassificationStatusFilter<"Classification"> | $Enums.ClassificationStatus
    expiresAt?: DateTimeNullableFilter<"Classification"> | Date | string | null
    createdAt?: DateTimeFilter<"Classification"> | Date | string
    updatedAt?: DateTimeFilter<"Classification"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Classification"> | Date | string | null
    version?: IntFilter<"Classification"> | number
    createdBy?: UuidNullableFilter<"Classification"> | string | null
    updatedBy?: UuidNullableFilter<"Classification"> | string | null
    category?: XOR<CategoryRelationFilter, CategoryWhereInput>
    history?: ClassificationHistoryListRelationFilter
  }, "id" | "uk_classifications_entity_category">

  export type ClassificationOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    categoryId?: SortOrder
    confidenceScore?: SortOrder
    assignedBy?: SortOrder
    assignmentContext?: SortOrder
    status?: SortOrder
    expiresAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrderInput | SortOrder
    version?: SortOrder
    createdBy?: SortOrderInput | SortOrder
    updatedBy?: SortOrderInput | SortOrder
    _count?: ClassificationCountOrderByAggregateInput
    _avg?: ClassificationAvgOrderByAggregateInput
    _max?: ClassificationMaxOrderByAggregateInput
    _min?: ClassificationMinOrderByAggregateInput
    _sum?: ClassificationSumOrderByAggregateInput
  }

  export type ClassificationScalarWhereWithAggregatesInput = {
    AND?: ClassificationScalarWhereWithAggregatesInput | ClassificationScalarWhereWithAggregatesInput[]
    OR?: ClassificationScalarWhereWithAggregatesInput[]
    NOT?: ClassificationScalarWhereWithAggregatesInput | ClassificationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Classification"> | string
    tenantId?: UuidWithAggregatesFilter<"Classification"> | string
    entityType?: StringWithAggregatesFilter<"Classification"> | string
    entityId?: UuidWithAggregatesFilter<"Classification"> | string
    categoryId?: UuidWithAggregatesFilter<"Classification"> | string
    confidenceScore?: DecimalWithAggregatesFilter<"Classification"> | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceWithAggregatesFilter<"Classification"> | $Enums.ClassificationSource
    assignmentContext?: JsonWithAggregatesFilter<"Classification">
    status?: EnumClassificationStatusWithAggregatesFilter<"Classification"> | $Enums.ClassificationStatus
    expiresAt?: DateTimeNullableWithAggregatesFilter<"Classification"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Classification"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Classification"> | Date | string
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Classification"> | Date | string | null
    version?: IntWithAggregatesFilter<"Classification"> | number
    createdBy?: UuidNullableWithAggregatesFilter<"Classification"> | string | null
    updatedBy?: UuidNullableWithAggregatesFilter<"Classification"> | string | null
  }

  export type ClassificationHistoryWhereInput = {
    AND?: ClassificationHistoryWhereInput | ClassificationHistoryWhereInput[]
    OR?: ClassificationHistoryWhereInput[]
    NOT?: ClassificationHistoryWhereInput | ClassificationHistoryWhereInput[]
    id?: UuidFilter<"ClassificationHistory"> | string
    tenantId?: UuidFilter<"ClassificationHistory"> | string
    classificationId?: UuidFilter<"ClassificationHistory"> | string
    changeType?: StringFilter<"ClassificationHistory"> | string
    previousValues?: JsonNullableFilter<"ClassificationHistory">
    newValues?: JsonNullableFilter<"ClassificationHistory">
    changedBy?: UuidNullableFilter<"ClassificationHistory"> | string | null
    changeReason?: StringNullableFilter<"ClassificationHistory"> | string | null
    confidenceDelta?: DecimalNullableFilter<"ClassificationHistory"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"ClassificationHistory"> | Date | string
    classification?: XOR<ClassificationRelationFilter, ClassificationWhereInput>
  }

  export type ClassificationHistoryOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    classificationId?: SortOrder
    changeType?: SortOrder
    previousValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    changedBy?: SortOrderInput | SortOrder
    changeReason?: SortOrderInput | SortOrder
    confidenceDelta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    classification?: ClassificationOrderByWithRelationInput
  }

  export type ClassificationHistoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ClassificationHistoryWhereInput | ClassificationHistoryWhereInput[]
    OR?: ClassificationHistoryWhereInput[]
    NOT?: ClassificationHistoryWhereInput | ClassificationHistoryWhereInput[]
    tenantId?: UuidFilter<"ClassificationHistory"> | string
    classificationId?: UuidFilter<"ClassificationHistory"> | string
    changeType?: StringFilter<"ClassificationHistory"> | string
    previousValues?: JsonNullableFilter<"ClassificationHistory">
    newValues?: JsonNullableFilter<"ClassificationHistory">
    changedBy?: UuidNullableFilter<"ClassificationHistory"> | string | null
    changeReason?: StringNullableFilter<"ClassificationHistory"> | string | null
    confidenceDelta?: DecimalNullableFilter<"ClassificationHistory"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"ClassificationHistory"> | Date | string
    classification?: XOR<ClassificationRelationFilter, ClassificationWhereInput>
  }, "id">

  export type ClassificationHistoryOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    classificationId?: SortOrder
    changeType?: SortOrder
    previousValues?: SortOrderInput | SortOrder
    newValues?: SortOrderInput | SortOrder
    changedBy?: SortOrderInput | SortOrder
    changeReason?: SortOrderInput | SortOrder
    confidenceDelta?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: ClassificationHistoryCountOrderByAggregateInput
    _avg?: ClassificationHistoryAvgOrderByAggregateInput
    _max?: ClassificationHistoryMaxOrderByAggregateInput
    _min?: ClassificationHistoryMinOrderByAggregateInput
    _sum?: ClassificationHistorySumOrderByAggregateInput
  }

  export type ClassificationHistoryScalarWhereWithAggregatesInput = {
    AND?: ClassificationHistoryScalarWhereWithAggregatesInput | ClassificationHistoryScalarWhereWithAggregatesInput[]
    OR?: ClassificationHistoryScalarWhereWithAggregatesInput[]
    NOT?: ClassificationHistoryScalarWhereWithAggregatesInput | ClassificationHistoryScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"ClassificationHistory"> | string
    tenantId?: UuidWithAggregatesFilter<"ClassificationHistory"> | string
    classificationId?: UuidWithAggregatesFilter<"ClassificationHistory"> | string
    changeType?: StringWithAggregatesFilter<"ClassificationHistory"> | string
    previousValues?: JsonNullableWithAggregatesFilter<"ClassificationHistory">
    newValues?: JsonNullableWithAggregatesFilter<"ClassificationHistory">
    changedBy?: UuidNullableWithAggregatesFilter<"ClassificationHistory"> | string | null
    changeReason?: StringNullableWithAggregatesFilter<"ClassificationHistory"> | string | null
    confidenceDelta?: DecimalNullableWithAggregatesFilter<"ClassificationHistory"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeWithAggregatesFilter<"ClassificationHistory"> | Date | string
  }

  export type CategoryUsageStatWhereInput = {
    AND?: CategoryUsageStatWhereInput | CategoryUsageStatWhereInput[]
    OR?: CategoryUsageStatWhereInput[]
    NOT?: CategoryUsageStatWhereInput | CategoryUsageStatWhereInput[]
    id?: UuidFilter<"CategoryUsageStat"> | string
    tenantId?: UuidFilter<"CategoryUsageStat"> | string
    categoryId?: UuidFilter<"CategoryUsageStat"> | string
    totalClassifications?: IntFilter<"CategoryUsageStat"> | number
    activeClassifications?: IntFilter<"CategoryUsageStat"> | number
    last30Days?: IntFilter<"CategoryUsageStat"> | number
    trendingScore?: DecimalFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonFilter<"CategoryUsageStat">
    avgConfidenceScore?: DecimalNullableFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: DecimalNullableFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    createdAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    updatedAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    category?: XOR<CategoryRelationFilter, CategoryWhereInput>
  }

  export type CategoryUsageStatOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    categoryId?: SortOrder
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    entityTypeCounts?: SortOrder
    avgConfidenceScore?: SortOrderInput | SortOrder
    aiClassificationRate?: SortOrderInput | SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    category?: CategoryOrderByWithRelationInput
  }

  export type CategoryUsageStatWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    uk_category_usage?: CategoryUsageStatUk_category_usageCompoundUniqueInput
    AND?: CategoryUsageStatWhereInput | CategoryUsageStatWhereInput[]
    OR?: CategoryUsageStatWhereInput[]
    NOT?: CategoryUsageStatWhereInput | CategoryUsageStatWhereInput[]
    tenantId?: UuidFilter<"CategoryUsageStat"> | string
    categoryId?: UuidFilter<"CategoryUsageStat"> | string
    totalClassifications?: IntFilter<"CategoryUsageStat"> | number
    activeClassifications?: IntFilter<"CategoryUsageStat"> | number
    last30Days?: IntFilter<"CategoryUsageStat"> | number
    trendingScore?: DecimalFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonFilter<"CategoryUsageStat">
    avgConfidenceScore?: DecimalNullableFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: DecimalNullableFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    createdAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    updatedAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    category?: XOR<CategoryRelationFilter, CategoryWhereInput>
  }, "id" | "uk_category_usage">

  export type CategoryUsageStatOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    categoryId?: SortOrder
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    entityTypeCounts?: SortOrder
    avgConfidenceScore?: SortOrderInput | SortOrder
    aiClassificationRate?: SortOrderInput | SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: CategoryUsageStatCountOrderByAggregateInput
    _avg?: CategoryUsageStatAvgOrderByAggregateInput
    _max?: CategoryUsageStatMaxOrderByAggregateInput
    _min?: CategoryUsageStatMinOrderByAggregateInput
    _sum?: CategoryUsageStatSumOrderByAggregateInput
  }

  export type CategoryUsageStatScalarWhereWithAggregatesInput = {
    AND?: CategoryUsageStatScalarWhereWithAggregatesInput | CategoryUsageStatScalarWhereWithAggregatesInput[]
    OR?: CategoryUsageStatScalarWhereWithAggregatesInput[]
    NOT?: CategoryUsageStatScalarWhereWithAggregatesInput | CategoryUsageStatScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"CategoryUsageStat"> | string
    tenantId?: UuidWithAggregatesFilter<"CategoryUsageStat"> | string
    categoryId?: UuidWithAggregatesFilter<"CategoryUsageStat"> | string
    totalClassifications?: IntWithAggregatesFilter<"CategoryUsageStat"> | number
    activeClassifications?: IntWithAggregatesFilter<"CategoryUsageStat"> | number
    last30Days?: IntWithAggregatesFilter<"CategoryUsageStat"> | number
    trendingScore?: DecimalWithAggregatesFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonWithAggregatesFilter<"CategoryUsageStat">
    avgConfidenceScore?: DecimalNullableWithAggregatesFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: DecimalNullableWithAggregatesFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeWithAggregatesFilter<"CategoryUsageStat"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"CategoryUsageStat"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"CategoryUsageStat"> | Date | string
  }

  export type TaxonomyHealthMetricWhereInput = {
    AND?: TaxonomyHealthMetricWhereInput | TaxonomyHealthMetricWhereInput[]
    OR?: TaxonomyHealthMetricWhereInput[]
    NOT?: TaxonomyHealthMetricWhereInput | TaxonomyHealthMetricWhereInput[]
    id?: UuidFilter<"TaxonomyHealthMetric"> | string
    tenantId?: UuidFilter<"TaxonomyHealthMetric"> | string
    taxonomyId?: UuidFilter<"TaxonomyHealthMetric"> | string
    totalCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    activeCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    deprecatedCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    maxDepth?: IntFilter<"TaxonomyHealthMetric"> | number
    avgCategoriesPerLevel?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFilter<"TaxonomyHealthMetric"> | number
    aiClassificationsPct?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFilter<"TaxonomyHealthMetric"> | number
    orphanedCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    duplicateNames?: IntFilter<"TaxonomyHealthMetric"> | number
    emptyCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    calculatedAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    createdAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    updatedAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    taxonomy?: XOR<TaxonomyRelationFilter, TaxonomyWhereInput>
  }

  export type TaxonomyHealthMetricOrderByWithRelationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    taxonomy?: TaxonomyOrderByWithRelationInput
  }

  export type TaxonomyHealthMetricWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    uk_taxonomy_health?: TaxonomyHealthMetricUk_taxonomy_healthCompoundUniqueInput
    AND?: TaxonomyHealthMetricWhereInput | TaxonomyHealthMetricWhereInput[]
    OR?: TaxonomyHealthMetricWhereInput[]
    NOT?: TaxonomyHealthMetricWhereInput | TaxonomyHealthMetricWhereInput[]
    tenantId?: UuidFilter<"TaxonomyHealthMetric"> | string
    taxonomyId?: UuidFilter<"TaxonomyHealthMetric"> | string
    totalCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    activeCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    deprecatedCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    maxDepth?: IntFilter<"TaxonomyHealthMetric"> | number
    avgCategoriesPerLevel?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFilter<"TaxonomyHealthMetric"> | number
    aiClassificationsPct?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFilter<"TaxonomyHealthMetric"> | number
    orphanedCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    duplicateNames?: IntFilter<"TaxonomyHealthMetric"> | number
    emptyCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    calculatedAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    createdAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    updatedAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    taxonomy?: XOR<TaxonomyRelationFilter, TaxonomyWhereInput>
  }, "id" | "uk_taxonomy_health">

  export type TaxonomyHealthMetricOrderByWithAggregationInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: TaxonomyHealthMetricCountOrderByAggregateInput
    _avg?: TaxonomyHealthMetricAvgOrderByAggregateInput
    _max?: TaxonomyHealthMetricMaxOrderByAggregateInput
    _min?: TaxonomyHealthMetricMinOrderByAggregateInput
    _sum?: TaxonomyHealthMetricSumOrderByAggregateInput
  }

  export type TaxonomyHealthMetricScalarWhereWithAggregatesInput = {
    AND?: TaxonomyHealthMetricScalarWhereWithAggregatesInput | TaxonomyHealthMetricScalarWhereWithAggregatesInput[]
    OR?: TaxonomyHealthMetricScalarWhereWithAggregatesInput[]
    NOT?: TaxonomyHealthMetricScalarWhereWithAggregatesInput | TaxonomyHealthMetricScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"TaxonomyHealthMetric"> | string
    tenantId?: UuidWithAggregatesFilter<"TaxonomyHealthMetric"> | string
    taxonomyId?: UuidWithAggregatesFilter<"TaxonomyHealthMetric"> | string
    totalCategories?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    activeCategories?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    deprecatedCategories?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    maxDepth?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    avgCategoriesPerLevel?: DecimalWithAggregatesFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    aiClassificationsPct?: DecimalWithAggregatesFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalWithAggregatesFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    orphanedCategories?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    duplicateNames?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    emptyCategories?: IntWithAggregatesFilter<"TaxonomyHealthMetric"> | number
    calculatedAt?: DateTimeWithAggregatesFilter<"TaxonomyHealthMetric"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"TaxonomyHealthMetric"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"TaxonomyHealthMetric"> | Date | string
  }

  export type NamespaceCreateInput = {
    id?: string
    name: string
    description?: string | null
    type: $Enums.NamespaceType
    editable?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomies?: TaxonomyCreateNestedManyWithoutNamespaceRefInput
  }

  export type NamespaceUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    type: $Enums.NamespaceType
    editable?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomies?: TaxonomyUncheckedCreateNestedManyWithoutNamespaceRefInput
  }

  export type NamespaceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumNamespaceTypeFieldUpdateOperationsInput | $Enums.NamespaceType
    editable?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomies?: TaxonomyUpdateManyWithoutNamespaceRefNestedInput
  }

  export type NamespaceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumNamespaceTypeFieldUpdateOperationsInput | $Enums.NamespaceType
    editable?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomies?: TaxonomyUncheckedUpdateManyWithoutNamespaceRefNestedInput
  }

  export type NamespaceCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    type: $Enums.NamespaceType
    editable?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type NamespaceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumNamespaceTypeFieldUpdateOperationsInput | $Enums.NamespaceType
    editable?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NamespaceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumNamespaceTypeFieldUpdateOperationsInput | $Enums.NamespaceType
    editable?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TaxonomyCreateInput = {
    id?: string
    tenantId: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    namespaceRef: NamespaceCreateNestedOneWithoutTaxonomiesInput
    categories?: CategoryCreateNestedManyWithoutTaxonomyInput
    healthMetrics?: TaxonomyHealthMetricCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyUncheckedCreateInput = {
    id?: string
    tenantId: string
    namespace: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    categories?: CategoryUncheckedCreateNestedManyWithoutTaxonomyInput
    healthMetrics?: TaxonomyHealthMetricUncheckedCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    namespaceRef?: NamespaceUpdateOneRequiredWithoutTaxonomiesNestedInput
    categories?: CategoryUpdateManyWithoutTaxonomyNestedInput
    healthMetrics?: TaxonomyHealthMetricUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    namespace?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    categories?: CategoryUncheckedUpdateManyWithoutTaxonomyNestedInput
    healthMetrics?: TaxonomyHealthMetricUncheckedUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyCreateManyInput = {
    id?: string
    tenantId: string
    namespace: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type TaxonomyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TaxonomyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    namespace?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CategoryCreateInput = {
    id?: string
    tenantId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomy: TaxonomyCreateNestedOneWithoutCategoriesInput
    parent?: CategoryCreateNestedOneWithoutChildrenInput
    children?: CategoryCreateNestedManyWithoutParentInput
    classifications?: ClassificationCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    children?: CategoryUncheckedCreateNestedManyWithoutParentInput
    classifications?: ClassificationUncheckedCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomy?: TaxonomyUpdateOneRequiredWithoutCategoriesNestedInput
    parent?: CategoryUpdateOneWithoutChildrenNestedInput
    children?: CategoryUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    children?: CategoryUncheckedUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUncheckedUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryCreateManyInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type CategoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CategoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ClassificationCreateInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    category: CategoryCreateNestedOneWithoutClassificationsInput
    history?: ClassificationHistoryCreateNestedManyWithoutClassificationInput
  }

  export type ClassificationUncheckedCreateInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    categoryId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    history?: ClassificationHistoryUncheckedCreateNestedManyWithoutClassificationInput
  }

  export type ClassificationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    category?: CategoryUpdateOneRequiredWithoutClassificationsNestedInput
    history?: ClassificationHistoryUpdateManyWithoutClassificationNestedInput
  }

  export type ClassificationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    history?: ClassificationHistoryUncheckedUpdateManyWithoutClassificationNestedInput
  }

  export type ClassificationCreateManyInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    categoryId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type ClassificationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ClassificationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ClassificationHistoryCreateInput = {
    id?: string
    tenantId: string
    changeType: string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: string | null
    changeReason?: string | null
    confidenceDelta?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    classification: ClassificationCreateNestedOneWithoutHistoryInput
  }

  export type ClassificationHistoryUncheckedCreateInput = {
    id?: string
    tenantId: string
    classificationId: string
    changeType: string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: string | null
    changeReason?: string | null
    confidenceDelta?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type ClassificationHistoryUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    classification?: ClassificationUpdateOneRequiredWithoutHistoryNestedInput
  }

  export type ClassificationHistoryUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    classificationId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClassificationHistoryCreateManyInput = {
    id?: string
    tenantId: string
    classificationId: string
    changeType: string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: string | null
    changeReason?: string | null
    confidenceDelta?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type ClassificationHistoryUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClassificationHistoryUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    classificationId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUsageStatCreateInput = {
    id?: string
    tenantId: string
    totalClassifications?: number
    activeClassifications?: number
    last30Days?: number
    trendingScore?: Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: Decimal | DecimalJsLike | number | string | null
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    category: CategoryCreateNestedOneWithoutUsageStatsInput
  }

  export type CategoryUsageStatUncheckedCreateInput = {
    id?: string
    tenantId: string
    categoryId: string
    totalClassifications?: number
    activeClassifications?: number
    last30Days?: number
    trendingScore?: Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: Decimal | DecimalJsLike | number | string | null
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUsageStatUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    category?: CategoryUpdateOneRequiredWithoutUsageStatsNestedInput
  }

  export type CategoryUsageStatUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUsageStatCreateManyInput = {
    id?: string
    tenantId: string
    categoryId: string
    totalClassifications?: number
    activeClassifications?: number
    last30Days?: number
    trendingScore?: Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: Decimal | DecimalJsLike | number | string | null
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUsageStatUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUsageStatUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyHealthMetricCreateInput = {
    id?: string
    tenantId: string
    totalCategories?: number
    activeCategories?: number
    deprecatedCategories?: number
    maxDepth?: number
    avgCategoriesPerLevel?: Decimal | DecimalJsLike | number | string
    totalClassifications?: number
    aiClassificationsPct?: Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string
    pendingClassifications?: number
    orphanedCategories?: number
    duplicateNames?: number
    emptyCategories?: number
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    taxonomy: TaxonomyCreateNestedOneWithoutHealthMetricsInput
  }

  export type TaxonomyHealthMetricUncheckedCreateInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    totalCategories?: number
    activeCategories?: number
    deprecatedCategories?: number
    maxDepth?: number
    avgCategoriesPerLevel?: Decimal | DecimalJsLike | number | string
    totalClassifications?: number
    aiClassificationsPct?: Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string
    pendingClassifications?: number
    orphanedCategories?: number
    duplicateNames?: number
    emptyCategories?: number
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyHealthMetricUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    taxonomy?: TaxonomyUpdateOneRequiredWithoutHealthMetricsNestedInput
  }

  export type TaxonomyHealthMetricUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyHealthMetricCreateManyInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    totalCategories?: number
    activeCategories?: number
    deprecatedCategories?: number
    maxDepth?: number
    avgCategoriesPerLevel?: Decimal | DecimalJsLike | number | string
    totalClassifications?: number
    aiClassificationsPct?: Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string
    pendingClassifications?: number
    orphanedCategories?: number
    duplicateNames?: number
    emptyCategories?: number
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyHealthMetricUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyHealthMetricUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumNamespaceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.NamespaceType | EnumNamespaceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNamespaceTypeFilter<$PrismaModel> | $Enums.NamespaceType
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }
  export type JsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type TaxonomyListRelationFilter = {
    every?: TaxonomyWhereInput
    some?: TaxonomyWhereInput
    none?: TaxonomyWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type TaxonomyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NamespaceCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    type?: SortOrder
    editable?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type NamespaceAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type NamespaceMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    type?: SortOrder
    editable?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type NamespaceMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    type?: SortOrder
    editable?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type NamespaceSumOrderByAggregateInput = {
    version?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumNamespaceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NamespaceType | EnumNamespaceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNamespaceTypeWithAggregatesFilter<$PrismaModel> | $Enums.NamespaceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNamespaceTypeFilter<$PrismaModel>
    _max?: NestedEnumNamespaceTypeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumTaxonomyStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxonomyStatus | EnumTaxonomyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaxonomyStatusFilter<$PrismaModel> | $Enums.TaxonomyStatus
  }

  export type NamespaceRelationFilter = {
    is?: NamespaceWhereInput
    isNot?: NamespaceWhereInput
  }

  export type CategoryListRelationFilter = {
    every?: CategoryWhereInput
    some?: CategoryWhereInput
    none?: CategoryWhereInput
  }

  export type TaxonomyHealthMetricListRelationFilter = {
    every?: TaxonomyHealthMetricWhereInput
    some?: TaxonomyHealthMetricWhereInput
    none?: TaxonomyHealthMetricWhereInput
  }

  export type CategoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TaxonomyHealthMetricOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TaxonomyUk_taxonomies_namespace_entity_typeCompoundUniqueInput = {
    tenantId: string
    namespace: string
    entityType: string
  }

  export type TaxonomyCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    namespace?: SortOrder
    entityType?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type TaxonomyAvgOrderByAggregateInput = {
    version?: SortOrder
  }

  export type TaxonomyMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    namespace?: SortOrder
    entityType?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type TaxonomyMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    namespace?: SortOrder
    entityType?: SortOrder
    name?: SortOrder
    description?: SortOrder
    status?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type TaxonomySumOrderByAggregateInput = {
    version?: SortOrder
  }

  export type EnumTaxonomyStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxonomyStatus | EnumTaxonomyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaxonomyStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaxonomyStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaxonomyStatusFilter<$PrismaModel>
    _max?: NestedEnumTaxonomyStatusFilter<$PrismaModel>
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type TaxonomyRelationFilter = {
    is?: TaxonomyWhereInput
    isNot?: TaxonomyWhereInput
  }

  export type CategoryNullableRelationFilter = {
    is?: CategoryWhereInput | null
    isNot?: CategoryWhereInput | null
  }

  export type ClassificationListRelationFilter = {
    every?: ClassificationWhereInput
    some?: ClassificationWhereInput
    none?: ClassificationWhereInput
  }

  export type CategoryUsageStatListRelationFilter = {
    every?: CategoryUsageStatWhereInput
    some?: CategoryUsageStatWhereInput
    none?: CategoryUsageStatWhereInput
  }

  export type ClassificationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CategoryUsageStatOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CategoryUk_categories_taxonomy_nameCompoundUniqueInput = {
    tenantId: string
    taxonomyId: string
    name: string
  }

  export type CategoryUk_categories_taxonomy_slugCompoundUniqueInput = {
    tenantId: string
    taxonomyId: string
    slug: string
  }

  export type CategoryCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    parentId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    level?: SortOrder
    path?: SortOrder
    sortOrder?: SortOrder
    isLeaf?: SortOrder
    metadata?: SortOrder
    iconUrl?: SortOrder
    color?: SortOrder
    synonyms?: SortOrder
    aiGenerated?: SortOrder
    confidenceScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type CategoryAvgOrderByAggregateInput = {
    level?: SortOrder
    sortOrder?: SortOrder
    confidenceScore?: SortOrder
    version?: SortOrder
  }

  export type CategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    parentId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    level?: SortOrder
    path?: SortOrder
    sortOrder?: SortOrder
    isLeaf?: SortOrder
    iconUrl?: SortOrder
    color?: SortOrder
    aiGenerated?: SortOrder
    confidenceScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type CategoryMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    parentId?: SortOrder
    name?: SortOrder
    slug?: SortOrder
    description?: SortOrder
    level?: SortOrder
    path?: SortOrder
    sortOrder?: SortOrder
    isLeaf?: SortOrder
    iconUrl?: SortOrder
    color?: SortOrder
    aiGenerated?: SortOrder
    confidenceScore?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type CategorySumOrderByAggregateInput = {
    level?: SortOrder
    sortOrder?: SortOrder
    confidenceScore?: SortOrder
    version?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type EnumClassificationSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationSource | EnumClassificationSourceFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationSourceFilter<$PrismaModel> | $Enums.ClassificationSource
  }

  export type EnumClassificationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationStatus | EnumClassificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationStatusFilter<$PrismaModel> | $Enums.ClassificationStatus
  }

  export type CategoryRelationFilter = {
    is?: CategoryWhereInput
    isNot?: CategoryWhereInput
  }

  export type ClassificationHistoryListRelationFilter = {
    every?: ClassificationHistoryWhereInput
    some?: ClassificationHistoryWhereInput
    none?: ClassificationHistoryWhereInput
  }

  export type ClassificationHistoryOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ClassificationUk_classifications_entity_categoryCompoundUniqueInput = {
    tenantId: string
    entityType: string
    entityId: string
    categoryId: string
  }

  export type ClassificationCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    categoryId?: SortOrder
    confidenceScore?: SortOrder
    assignedBy?: SortOrder
    assignmentContext?: SortOrder
    status?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ClassificationAvgOrderByAggregateInput = {
    confidenceScore?: SortOrder
    version?: SortOrder
  }

  export type ClassificationMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    categoryId?: SortOrder
    confidenceScore?: SortOrder
    assignedBy?: SortOrder
    status?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ClassificationMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    categoryId?: SortOrder
    confidenceScore?: SortOrder
    assignedBy?: SortOrder
    status?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    deletedAt?: SortOrder
    version?: SortOrder
    createdBy?: SortOrder
    updatedBy?: SortOrder
  }

  export type ClassificationSumOrderByAggregateInput = {
    confidenceScore?: SortOrder
    version?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type EnumClassificationSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationSource | EnumClassificationSourceFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationSourceWithAggregatesFilter<$PrismaModel> | $Enums.ClassificationSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumClassificationSourceFilter<$PrismaModel>
    _max?: NestedEnumClassificationSourceFilter<$PrismaModel>
  }

  export type EnumClassificationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationStatus | EnumClassificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ClassificationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumClassificationStatusFilter<$PrismaModel>
    _max?: NestedEnumClassificationStatusFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type ClassificationRelationFilter = {
    is?: ClassificationWhereInput
    isNot?: ClassificationWhereInput
  }

  export type ClassificationHistoryCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    classificationId?: SortOrder
    changeType?: SortOrder
    previousValues?: SortOrder
    newValues?: SortOrder
    changedBy?: SortOrder
    changeReason?: SortOrder
    confidenceDelta?: SortOrder
    createdAt?: SortOrder
  }

  export type ClassificationHistoryAvgOrderByAggregateInput = {
    confidenceDelta?: SortOrder
  }

  export type ClassificationHistoryMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    classificationId?: SortOrder
    changeType?: SortOrder
    changedBy?: SortOrder
    changeReason?: SortOrder
    confidenceDelta?: SortOrder
    createdAt?: SortOrder
  }

  export type ClassificationHistoryMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    classificationId?: SortOrder
    changeType?: SortOrder
    changedBy?: SortOrder
    changeReason?: SortOrder
    confidenceDelta?: SortOrder
    createdAt?: SortOrder
  }

  export type ClassificationHistorySumOrderByAggregateInput = {
    confidenceDelta?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type CategoryUsageStatUk_category_usageCompoundUniqueInput = {
    tenantId: string
    categoryId: string
  }

  export type CategoryUsageStatCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    categoryId?: SortOrder
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    entityTypeCounts?: SortOrder
    avgConfidenceScore?: SortOrder
    aiClassificationRate?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryUsageStatAvgOrderByAggregateInput = {
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    avgConfidenceScore?: SortOrder
    aiClassificationRate?: SortOrder
  }

  export type CategoryUsageStatMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    categoryId?: SortOrder
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    avgConfidenceScore?: SortOrder
    aiClassificationRate?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryUsageStatMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    categoryId?: SortOrder
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    avgConfidenceScore?: SortOrder
    aiClassificationRate?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type CategoryUsageStatSumOrderByAggregateInput = {
    totalClassifications?: SortOrder
    activeClassifications?: SortOrder
    last30Days?: SortOrder
    trendingScore?: SortOrder
    avgConfidenceScore?: SortOrder
    aiClassificationRate?: SortOrder
  }

  export type TaxonomyHealthMetricUk_taxonomy_healthCompoundUniqueInput = {
    tenantId: string
    taxonomyId: string
  }

  export type TaxonomyHealthMetricCountOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaxonomyHealthMetricAvgOrderByAggregateInput = {
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
  }

  export type TaxonomyHealthMetricMaxOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaxonomyHealthMetricMinOrderByAggregateInput = {
    id?: SortOrder
    tenantId?: SortOrder
    taxonomyId?: SortOrder
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
    calculatedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type TaxonomyHealthMetricSumOrderByAggregateInput = {
    totalCategories?: SortOrder
    activeCategories?: SortOrder
    deprecatedCategories?: SortOrder
    maxDepth?: SortOrder
    avgCategoriesPerLevel?: SortOrder
    totalClassifications?: SortOrder
    aiClassificationsPct?: SortOrder
    avgConfidenceScore?: SortOrder
    pendingClassifications?: SortOrder
    orphanedCategories?: SortOrder
    duplicateNames?: SortOrder
    emptyCategories?: SortOrder
  }

  export type TaxonomyCreateNestedManyWithoutNamespaceRefInput = {
    create?: XOR<TaxonomyCreateWithoutNamespaceRefInput, TaxonomyUncheckedCreateWithoutNamespaceRefInput> | TaxonomyCreateWithoutNamespaceRefInput[] | TaxonomyUncheckedCreateWithoutNamespaceRefInput[]
    connectOrCreate?: TaxonomyCreateOrConnectWithoutNamespaceRefInput | TaxonomyCreateOrConnectWithoutNamespaceRefInput[]
    createMany?: TaxonomyCreateManyNamespaceRefInputEnvelope
    connect?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
  }

  export type TaxonomyUncheckedCreateNestedManyWithoutNamespaceRefInput = {
    create?: XOR<TaxonomyCreateWithoutNamespaceRefInput, TaxonomyUncheckedCreateWithoutNamespaceRefInput> | TaxonomyCreateWithoutNamespaceRefInput[] | TaxonomyUncheckedCreateWithoutNamespaceRefInput[]
    connectOrCreate?: TaxonomyCreateOrConnectWithoutNamespaceRefInput | TaxonomyCreateOrConnectWithoutNamespaceRefInput[]
    createMany?: TaxonomyCreateManyNamespaceRefInputEnvelope
    connect?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumNamespaceTypeFieldUpdateOperationsInput = {
    set?: $Enums.NamespaceType
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type TaxonomyUpdateManyWithoutNamespaceRefNestedInput = {
    create?: XOR<TaxonomyCreateWithoutNamespaceRefInput, TaxonomyUncheckedCreateWithoutNamespaceRefInput> | TaxonomyCreateWithoutNamespaceRefInput[] | TaxonomyUncheckedCreateWithoutNamespaceRefInput[]
    connectOrCreate?: TaxonomyCreateOrConnectWithoutNamespaceRefInput | TaxonomyCreateOrConnectWithoutNamespaceRefInput[]
    upsert?: TaxonomyUpsertWithWhereUniqueWithoutNamespaceRefInput | TaxonomyUpsertWithWhereUniqueWithoutNamespaceRefInput[]
    createMany?: TaxonomyCreateManyNamespaceRefInputEnvelope
    set?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    disconnect?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    delete?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    connect?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    update?: TaxonomyUpdateWithWhereUniqueWithoutNamespaceRefInput | TaxonomyUpdateWithWhereUniqueWithoutNamespaceRefInput[]
    updateMany?: TaxonomyUpdateManyWithWhereWithoutNamespaceRefInput | TaxonomyUpdateManyWithWhereWithoutNamespaceRefInput[]
    deleteMany?: TaxonomyScalarWhereInput | TaxonomyScalarWhereInput[]
  }

  export type TaxonomyUncheckedUpdateManyWithoutNamespaceRefNestedInput = {
    create?: XOR<TaxonomyCreateWithoutNamespaceRefInput, TaxonomyUncheckedCreateWithoutNamespaceRefInput> | TaxonomyCreateWithoutNamespaceRefInput[] | TaxonomyUncheckedCreateWithoutNamespaceRefInput[]
    connectOrCreate?: TaxonomyCreateOrConnectWithoutNamespaceRefInput | TaxonomyCreateOrConnectWithoutNamespaceRefInput[]
    upsert?: TaxonomyUpsertWithWhereUniqueWithoutNamespaceRefInput | TaxonomyUpsertWithWhereUniqueWithoutNamespaceRefInput[]
    createMany?: TaxonomyCreateManyNamespaceRefInputEnvelope
    set?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    disconnect?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    delete?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    connect?: TaxonomyWhereUniqueInput | TaxonomyWhereUniqueInput[]
    update?: TaxonomyUpdateWithWhereUniqueWithoutNamespaceRefInput | TaxonomyUpdateWithWhereUniqueWithoutNamespaceRefInput[]
    updateMany?: TaxonomyUpdateManyWithWhereWithoutNamespaceRefInput | TaxonomyUpdateManyWithWhereWithoutNamespaceRefInput[]
    deleteMany?: TaxonomyScalarWhereInput | TaxonomyScalarWhereInput[]
  }

  export type NamespaceCreateNestedOneWithoutTaxonomiesInput = {
    create?: XOR<NamespaceCreateWithoutTaxonomiesInput, NamespaceUncheckedCreateWithoutTaxonomiesInput>
    connectOrCreate?: NamespaceCreateOrConnectWithoutTaxonomiesInput
    connect?: NamespaceWhereUniqueInput
  }

  export type CategoryCreateNestedManyWithoutTaxonomyInput = {
    create?: XOR<CategoryCreateWithoutTaxonomyInput, CategoryUncheckedCreateWithoutTaxonomyInput> | CategoryCreateWithoutTaxonomyInput[] | CategoryUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutTaxonomyInput | CategoryCreateOrConnectWithoutTaxonomyInput[]
    createMany?: CategoryCreateManyTaxonomyInputEnvelope
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
  }

  export type TaxonomyHealthMetricCreateNestedManyWithoutTaxonomyInput = {
    create?: XOR<TaxonomyHealthMetricCreateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput> | TaxonomyHealthMetricCreateWithoutTaxonomyInput[] | TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput | TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput[]
    createMany?: TaxonomyHealthMetricCreateManyTaxonomyInputEnvelope
    connect?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
  }

  export type CategoryUncheckedCreateNestedManyWithoutTaxonomyInput = {
    create?: XOR<CategoryCreateWithoutTaxonomyInput, CategoryUncheckedCreateWithoutTaxonomyInput> | CategoryCreateWithoutTaxonomyInput[] | CategoryUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutTaxonomyInput | CategoryCreateOrConnectWithoutTaxonomyInput[]
    createMany?: CategoryCreateManyTaxonomyInputEnvelope
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
  }

  export type TaxonomyHealthMetricUncheckedCreateNestedManyWithoutTaxonomyInput = {
    create?: XOR<TaxonomyHealthMetricCreateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput> | TaxonomyHealthMetricCreateWithoutTaxonomyInput[] | TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput | TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput[]
    createMany?: TaxonomyHealthMetricCreateManyTaxonomyInputEnvelope
    connect?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
  }

  export type EnumTaxonomyStatusFieldUpdateOperationsInput = {
    set?: $Enums.TaxonomyStatus
  }

  export type NamespaceUpdateOneRequiredWithoutTaxonomiesNestedInput = {
    create?: XOR<NamespaceCreateWithoutTaxonomiesInput, NamespaceUncheckedCreateWithoutTaxonomiesInput>
    connectOrCreate?: NamespaceCreateOrConnectWithoutTaxonomiesInput
    upsert?: NamespaceUpsertWithoutTaxonomiesInput
    connect?: NamespaceWhereUniqueInput
    update?: XOR<XOR<NamespaceUpdateToOneWithWhereWithoutTaxonomiesInput, NamespaceUpdateWithoutTaxonomiesInput>, NamespaceUncheckedUpdateWithoutTaxonomiesInput>
  }

  export type CategoryUpdateManyWithoutTaxonomyNestedInput = {
    create?: XOR<CategoryCreateWithoutTaxonomyInput, CategoryUncheckedCreateWithoutTaxonomyInput> | CategoryCreateWithoutTaxonomyInput[] | CategoryUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutTaxonomyInput | CategoryCreateOrConnectWithoutTaxonomyInput[]
    upsert?: CategoryUpsertWithWhereUniqueWithoutTaxonomyInput | CategoryUpsertWithWhereUniqueWithoutTaxonomyInput[]
    createMany?: CategoryCreateManyTaxonomyInputEnvelope
    set?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    disconnect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    delete?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    update?: CategoryUpdateWithWhereUniqueWithoutTaxonomyInput | CategoryUpdateWithWhereUniqueWithoutTaxonomyInput[]
    updateMany?: CategoryUpdateManyWithWhereWithoutTaxonomyInput | CategoryUpdateManyWithWhereWithoutTaxonomyInput[]
    deleteMany?: CategoryScalarWhereInput | CategoryScalarWhereInput[]
  }

  export type TaxonomyHealthMetricUpdateManyWithoutTaxonomyNestedInput = {
    create?: XOR<TaxonomyHealthMetricCreateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput> | TaxonomyHealthMetricCreateWithoutTaxonomyInput[] | TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput | TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput[]
    upsert?: TaxonomyHealthMetricUpsertWithWhereUniqueWithoutTaxonomyInput | TaxonomyHealthMetricUpsertWithWhereUniqueWithoutTaxonomyInput[]
    createMany?: TaxonomyHealthMetricCreateManyTaxonomyInputEnvelope
    set?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    disconnect?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    delete?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    connect?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    update?: TaxonomyHealthMetricUpdateWithWhereUniqueWithoutTaxonomyInput | TaxonomyHealthMetricUpdateWithWhereUniqueWithoutTaxonomyInput[]
    updateMany?: TaxonomyHealthMetricUpdateManyWithWhereWithoutTaxonomyInput | TaxonomyHealthMetricUpdateManyWithWhereWithoutTaxonomyInput[]
    deleteMany?: TaxonomyHealthMetricScalarWhereInput | TaxonomyHealthMetricScalarWhereInput[]
  }

  export type CategoryUncheckedUpdateManyWithoutTaxonomyNestedInput = {
    create?: XOR<CategoryCreateWithoutTaxonomyInput, CategoryUncheckedCreateWithoutTaxonomyInput> | CategoryCreateWithoutTaxonomyInput[] | CategoryUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutTaxonomyInput | CategoryCreateOrConnectWithoutTaxonomyInput[]
    upsert?: CategoryUpsertWithWhereUniqueWithoutTaxonomyInput | CategoryUpsertWithWhereUniqueWithoutTaxonomyInput[]
    createMany?: CategoryCreateManyTaxonomyInputEnvelope
    set?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    disconnect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    delete?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    update?: CategoryUpdateWithWhereUniqueWithoutTaxonomyInput | CategoryUpdateWithWhereUniqueWithoutTaxonomyInput[]
    updateMany?: CategoryUpdateManyWithWhereWithoutTaxonomyInput | CategoryUpdateManyWithWhereWithoutTaxonomyInput[]
    deleteMany?: CategoryScalarWhereInput | CategoryScalarWhereInput[]
  }

  export type TaxonomyHealthMetricUncheckedUpdateManyWithoutTaxonomyNestedInput = {
    create?: XOR<TaxonomyHealthMetricCreateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput> | TaxonomyHealthMetricCreateWithoutTaxonomyInput[] | TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput[]
    connectOrCreate?: TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput | TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput[]
    upsert?: TaxonomyHealthMetricUpsertWithWhereUniqueWithoutTaxonomyInput | TaxonomyHealthMetricUpsertWithWhereUniqueWithoutTaxonomyInput[]
    createMany?: TaxonomyHealthMetricCreateManyTaxonomyInputEnvelope
    set?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    disconnect?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    delete?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    connect?: TaxonomyHealthMetricWhereUniqueInput | TaxonomyHealthMetricWhereUniqueInput[]
    update?: TaxonomyHealthMetricUpdateWithWhereUniqueWithoutTaxonomyInput | TaxonomyHealthMetricUpdateWithWhereUniqueWithoutTaxonomyInput[]
    updateMany?: TaxonomyHealthMetricUpdateManyWithWhereWithoutTaxonomyInput | TaxonomyHealthMetricUpdateManyWithWhereWithoutTaxonomyInput[]
    deleteMany?: TaxonomyHealthMetricScalarWhereInput | TaxonomyHealthMetricScalarWhereInput[]
  }

  export type CategoryCreatesynonymsInput = {
    set: string[]
  }

  export type TaxonomyCreateNestedOneWithoutCategoriesInput = {
    create?: XOR<TaxonomyCreateWithoutCategoriesInput, TaxonomyUncheckedCreateWithoutCategoriesInput>
    connectOrCreate?: TaxonomyCreateOrConnectWithoutCategoriesInput
    connect?: TaxonomyWhereUniqueInput
  }

  export type CategoryCreateNestedOneWithoutChildrenInput = {
    create?: XOR<CategoryCreateWithoutChildrenInput, CategoryUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutChildrenInput
    connect?: CategoryWhereUniqueInput
  }

  export type CategoryCreateNestedManyWithoutParentInput = {
    create?: XOR<CategoryCreateWithoutParentInput, CategoryUncheckedCreateWithoutParentInput> | CategoryCreateWithoutParentInput[] | CategoryUncheckedCreateWithoutParentInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutParentInput | CategoryCreateOrConnectWithoutParentInput[]
    createMany?: CategoryCreateManyParentInputEnvelope
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
  }

  export type ClassificationCreateNestedManyWithoutCategoryInput = {
    create?: XOR<ClassificationCreateWithoutCategoryInput, ClassificationUncheckedCreateWithoutCategoryInput> | ClassificationCreateWithoutCategoryInput[] | ClassificationUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ClassificationCreateOrConnectWithoutCategoryInput | ClassificationCreateOrConnectWithoutCategoryInput[]
    createMany?: ClassificationCreateManyCategoryInputEnvelope
    connect?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
  }

  export type CategoryUsageStatCreateNestedManyWithoutCategoryInput = {
    create?: XOR<CategoryUsageStatCreateWithoutCategoryInput, CategoryUsageStatUncheckedCreateWithoutCategoryInput> | CategoryUsageStatCreateWithoutCategoryInput[] | CategoryUsageStatUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: CategoryUsageStatCreateOrConnectWithoutCategoryInput | CategoryUsageStatCreateOrConnectWithoutCategoryInput[]
    createMany?: CategoryUsageStatCreateManyCategoryInputEnvelope
    connect?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
  }

  export type CategoryUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<CategoryCreateWithoutParentInput, CategoryUncheckedCreateWithoutParentInput> | CategoryCreateWithoutParentInput[] | CategoryUncheckedCreateWithoutParentInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutParentInput | CategoryCreateOrConnectWithoutParentInput[]
    createMany?: CategoryCreateManyParentInputEnvelope
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
  }

  export type ClassificationUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<ClassificationCreateWithoutCategoryInput, ClassificationUncheckedCreateWithoutCategoryInput> | ClassificationCreateWithoutCategoryInput[] | ClassificationUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ClassificationCreateOrConnectWithoutCategoryInput | ClassificationCreateOrConnectWithoutCategoryInput[]
    createMany?: ClassificationCreateManyCategoryInputEnvelope
    connect?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
  }

  export type CategoryUsageStatUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: XOR<CategoryUsageStatCreateWithoutCategoryInput, CategoryUsageStatUncheckedCreateWithoutCategoryInput> | CategoryUsageStatCreateWithoutCategoryInput[] | CategoryUsageStatUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: CategoryUsageStatCreateOrConnectWithoutCategoryInput | CategoryUsageStatCreateOrConnectWithoutCategoryInput[]
    createMany?: CategoryUsageStatCreateManyCategoryInputEnvelope
    connect?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
  }

  export type CategoryUpdatesynonymsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type TaxonomyUpdateOneRequiredWithoutCategoriesNestedInput = {
    create?: XOR<TaxonomyCreateWithoutCategoriesInput, TaxonomyUncheckedCreateWithoutCategoriesInput>
    connectOrCreate?: TaxonomyCreateOrConnectWithoutCategoriesInput
    upsert?: TaxonomyUpsertWithoutCategoriesInput
    connect?: TaxonomyWhereUniqueInput
    update?: XOR<XOR<TaxonomyUpdateToOneWithWhereWithoutCategoriesInput, TaxonomyUpdateWithoutCategoriesInput>, TaxonomyUncheckedUpdateWithoutCategoriesInput>
  }

  export type CategoryUpdateOneWithoutChildrenNestedInput = {
    create?: XOR<CategoryCreateWithoutChildrenInput, CategoryUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutChildrenInput
    upsert?: CategoryUpsertWithoutChildrenInput
    disconnect?: CategoryWhereInput | boolean
    delete?: CategoryWhereInput | boolean
    connect?: CategoryWhereUniqueInput
    update?: XOR<XOR<CategoryUpdateToOneWithWhereWithoutChildrenInput, CategoryUpdateWithoutChildrenInput>, CategoryUncheckedUpdateWithoutChildrenInput>
  }

  export type CategoryUpdateManyWithoutParentNestedInput = {
    create?: XOR<CategoryCreateWithoutParentInput, CategoryUncheckedCreateWithoutParentInput> | CategoryCreateWithoutParentInput[] | CategoryUncheckedCreateWithoutParentInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutParentInput | CategoryCreateOrConnectWithoutParentInput[]
    upsert?: CategoryUpsertWithWhereUniqueWithoutParentInput | CategoryUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: CategoryCreateManyParentInputEnvelope
    set?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    disconnect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    delete?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    update?: CategoryUpdateWithWhereUniqueWithoutParentInput | CategoryUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: CategoryUpdateManyWithWhereWithoutParentInput | CategoryUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: CategoryScalarWhereInput | CategoryScalarWhereInput[]
  }

  export type ClassificationUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<ClassificationCreateWithoutCategoryInput, ClassificationUncheckedCreateWithoutCategoryInput> | ClassificationCreateWithoutCategoryInput[] | ClassificationUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ClassificationCreateOrConnectWithoutCategoryInput | ClassificationCreateOrConnectWithoutCategoryInput[]
    upsert?: ClassificationUpsertWithWhereUniqueWithoutCategoryInput | ClassificationUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: ClassificationCreateManyCategoryInputEnvelope
    set?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    disconnect?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    delete?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    connect?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    update?: ClassificationUpdateWithWhereUniqueWithoutCategoryInput | ClassificationUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: ClassificationUpdateManyWithWhereWithoutCategoryInput | ClassificationUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: ClassificationScalarWhereInput | ClassificationScalarWhereInput[]
  }

  export type CategoryUsageStatUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<CategoryUsageStatCreateWithoutCategoryInput, CategoryUsageStatUncheckedCreateWithoutCategoryInput> | CategoryUsageStatCreateWithoutCategoryInput[] | CategoryUsageStatUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: CategoryUsageStatCreateOrConnectWithoutCategoryInput | CategoryUsageStatCreateOrConnectWithoutCategoryInput[]
    upsert?: CategoryUsageStatUpsertWithWhereUniqueWithoutCategoryInput | CategoryUsageStatUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: CategoryUsageStatCreateManyCategoryInputEnvelope
    set?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    disconnect?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    delete?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    connect?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    update?: CategoryUsageStatUpdateWithWhereUniqueWithoutCategoryInput | CategoryUsageStatUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: CategoryUsageStatUpdateManyWithWhereWithoutCategoryInput | CategoryUsageStatUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: CategoryUsageStatScalarWhereInput | CategoryUsageStatScalarWhereInput[]
  }

  export type CategoryUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<CategoryCreateWithoutParentInput, CategoryUncheckedCreateWithoutParentInput> | CategoryCreateWithoutParentInput[] | CategoryUncheckedCreateWithoutParentInput[]
    connectOrCreate?: CategoryCreateOrConnectWithoutParentInput | CategoryCreateOrConnectWithoutParentInput[]
    upsert?: CategoryUpsertWithWhereUniqueWithoutParentInput | CategoryUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: CategoryCreateManyParentInputEnvelope
    set?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    disconnect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    delete?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    connect?: CategoryWhereUniqueInput | CategoryWhereUniqueInput[]
    update?: CategoryUpdateWithWhereUniqueWithoutParentInput | CategoryUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: CategoryUpdateManyWithWhereWithoutParentInput | CategoryUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: CategoryScalarWhereInput | CategoryScalarWhereInput[]
  }

  export type ClassificationUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<ClassificationCreateWithoutCategoryInput, ClassificationUncheckedCreateWithoutCategoryInput> | ClassificationCreateWithoutCategoryInput[] | ClassificationUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: ClassificationCreateOrConnectWithoutCategoryInput | ClassificationCreateOrConnectWithoutCategoryInput[]
    upsert?: ClassificationUpsertWithWhereUniqueWithoutCategoryInput | ClassificationUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: ClassificationCreateManyCategoryInputEnvelope
    set?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    disconnect?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    delete?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    connect?: ClassificationWhereUniqueInput | ClassificationWhereUniqueInput[]
    update?: ClassificationUpdateWithWhereUniqueWithoutCategoryInput | ClassificationUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: ClassificationUpdateManyWithWhereWithoutCategoryInput | ClassificationUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: ClassificationScalarWhereInput | ClassificationScalarWhereInput[]
  }

  export type CategoryUsageStatUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: XOR<CategoryUsageStatCreateWithoutCategoryInput, CategoryUsageStatUncheckedCreateWithoutCategoryInput> | CategoryUsageStatCreateWithoutCategoryInput[] | CategoryUsageStatUncheckedCreateWithoutCategoryInput[]
    connectOrCreate?: CategoryUsageStatCreateOrConnectWithoutCategoryInput | CategoryUsageStatCreateOrConnectWithoutCategoryInput[]
    upsert?: CategoryUsageStatUpsertWithWhereUniqueWithoutCategoryInput | CategoryUsageStatUpsertWithWhereUniqueWithoutCategoryInput[]
    createMany?: CategoryUsageStatCreateManyCategoryInputEnvelope
    set?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    disconnect?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    delete?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    connect?: CategoryUsageStatWhereUniqueInput | CategoryUsageStatWhereUniqueInput[]
    update?: CategoryUsageStatUpdateWithWhereUniqueWithoutCategoryInput | CategoryUsageStatUpdateWithWhereUniqueWithoutCategoryInput[]
    updateMany?: CategoryUsageStatUpdateManyWithWhereWithoutCategoryInput | CategoryUsageStatUpdateManyWithWhereWithoutCategoryInput[]
    deleteMany?: CategoryUsageStatScalarWhereInput | CategoryUsageStatScalarWhereInput[]
  }

  export type CategoryCreateNestedOneWithoutClassificationsInput = {
    create?: XOR<CategoryCreateWithoutClassificationsInput, CategoryUncheckedCreateWithoutClassificationsInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutClassificationsInput
    connect?: CategoryWhereUniqueInput
  }

  export type ClassificationHistoryCreateNestedManyWithoutClassificationInput = {
    create?: XOR<ClassificationHistoryCreateWithoutClassificationInput, ClassificationHistoryUncheckedCreateWithoutClassificationInput> | ClassificationHistoryCreateWithoutClassificationInput[] | ClassificationHistoryUncheckedCreateWithoutClassificationInput[]
    connectOrCreate?: ClassificationHistoryCreateOrConnectWithoutClassificationInput | ClassificationHistoryCreateOrConnectWithoutClassificationInput[]
    createMany?: ClassificationHistoryCreateManyClassificationInputEnvelope
    connect?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
  }

  export type ClassificationHistoryUncheckedCreateNestedManyWithoutClassificationInput = {
    create?: XOR<ClassificationHistoryCreateWithoutClassificationInput, ClassificationHistoryUncheckedCreateWithoutClassificationInput> | ClassificationHistoryCreateWithoutClassificationInput[] | ClassificationHistoryUncheckedCreateWithoutClassificationInput[]
    connectOrCreate?: ClassificationHistoryCreateOrConnectWithoutClassificationInput | ClassificationHistoryCreateOrConnectWithoutClassificationInput[]
    createMany?: ClassificationHistoryCreateManyClassificationInputEnvelope
    connect?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type EnumClassificationSourceFieldUpdateOperationsInput = {
    set?: $Enums.ClassificationSource
  }

  export type EnumClassificationStatusFieldUpdateOperationsInput = {
    set?: $Enums.ClassificationStatus
  }

  export type CategoryUpdateOneRequiredWithoutClassificationsNestedInput = {
    create?: XOR<CategoryCreateWithoutClassificationsInput, CategoryUncheckedCreateWithoutClassificationsInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutClassificationsInput
    upsert?: CategoryUpsertWithoutClassificationsInput
    connect?: CategoryWhereUniqueInput
    update?: XOR<XOR<CategoryUpdateToOneWithWhereWithoutClassificationsInput, CategoryUpdateWithoutClassificationsInput>, CategoryUncheckedUpdateWithoutClassificationsInput>
  }

  export type ClassificationHistoryUpdateManyWithoutClassificationNestedInput = {
    create?: XOR<ClassificationHistoryCreateWithoutClassificationInput, ClassificationHistoryUncheckedCreateWithoutClassificationInput> | ClassificationHistoryCreateWithoutClassificationInput[] | ClassificationHistoryUncheckedCreateWithoutClassificationInput[]
    connectOrCreate?: ClassificationHistoryCreateOrConnectWithoutClassificationInput | ClassificationHistoryCreateOrConnectWithoutClassificationInput[]
    upsert?: ClassificationHistoryUpsertWithWhereUniqueWithoutClassificationInput | ClassificationHistoryUpsertWithWhereUniqueWithoutClassificationInput[]
    createMany?: ClassificationHistoryCreateManyClassificationInputEnvelope
    set?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    disconnect?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    delete?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    connect?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    update?: ClassificationHistoryUpdateWithWhereUniqueWithoutClassificationInput | ClassificationHistoryUpdateWithWhereUniqueWithoutClassificationInput[]
    updateMany?: ClassificationHistoryUpdateManyWithWhereWithoutClassificationInput | ClassificationHistoryUpdateManyWithWhereWithoutClassificationInput[]
    deleteMany?: ClassificationHistoryScalarWhereInput | ClassificationHistoryScalarWhereInput[]
  }

  export type ClassificationHistoryUncheckedUpdateManyWithoutClassificationNestedInput = {
    create?: XOR<ClassificationHistoryCreateWithoutClassificationInput, ClassificationHistoryUncheckedCreateWithoutClassificationInput> | ClassificationHistoryCreateWithoutClassificationInput[] | ClassificationHistoryUncheckedCreateWithoutClassificationInput[]
    connectOrCreate?: ClassificationHistoryCreateOrConnectWithoutClassificationInput | ClassificationHistoryCreateOrConnectWithoutClassificationInput[]
    upsert?: ClassificationHistoryUpsertWithWhereUniqueWithoutClassificationInput | ClassificationHistoryUpsertWithWhereUniqueWithoutClassificationInput[]
    createMany?: ClassificationHistoryCreateManyClassificationInputEnvelope
    set?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    disconnect?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    delete?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    connect?: ClassificationHistoryWhereUniqueInput | ClassificationHistoryWhereUniqueInput[]
    update?: ClassificationHistoryUpdateWithWhereUniqueWithoutClassificationInput | ClassificationHistoryUpdateWithWhereUniqueWithoutClassificationInput[]
    updateMany?: ClassificationHistoryUpdateManyWithWhereWithoutClassificationInput | ClassificationHistoryUpdateManyWithWhereWithoutClassificationInput[]
    deleteMany?: ClassificationHistoryScalarWhereInput | ClassificationHistoryScalarWhereInput[]
  }

  export type ClassificationCreateNestedOneWithoutHistoryInput = {
    create?: XOR<ClassificationCreateWithoutHistoryInput, ClassificationUncheckedCreateWithoutHistoryInput>
    connectOrCreate?: ClassificationCreateOrConnectWithoutHistoryInput
    connect?: ClassificationWhereUniqueInput
  }

  export type ClassificationUpdateOneRequiredWithoutHistoryNestedInput = {
    create?: XOR<ClassificationCreateWithoutHistoryInput, ClassificationUncheckedCreateWithoutHistoryInput>
    connectOrCreate?: ClassificationCreateOrConnectWithoutHistoryInput
    upsert?: ClassificationUpsertWithoutHistoryInput
    connect?: ClassificationWhereUniqueInput
    update?: XOR<XOR<ClassificationUpdateToOneWithWhereWithoutHistoryInput, ClassificationUpdateWithoutHistoryInput>, ClassificationUncheckedUpdateWithoutHistoryInput>
  }

  export type CategoryCreateNestedOneWithoutUsageStatsInput = {
    create?: XOR<CategoryCreateWithoutUsageStatsInput, CategoryUncheckedCreateWithoutUsageStatsInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutUsageStatsInput
    connect?: CategoryWhereUniqueInput
  }

  export type CategoryUpdateOneRequiredWithoutUsageStatsNestedInput = {
    create?: XOR<CategoryCreateWithoutUsageStatsInput, CategoryUncheckedCreateWithoutUsageStatsInput>
    connectOrCreate?: CategoryCreateOrConnectWithoutUsageStatsInput
    upsert?: CategoryUpsertWithoutUsageStatsInput
    connect?: CategoryWhereUniqueInput
    update?: XOR<XOR<CategoryUpdateToOneWithWhereWithoutUsageStatsInput, CategoryUpdateWithoutUsageStatsInput>, CategoryUncheckedUpdateWithoutUsageStatsInput>
  }

  export type TaxonomyCreateNestedOneWithoutHealthMetricsInput = {
    create?: XOR<TaxonomyCreateWithoutHealthMetricsInput, TaxonomyUncheckedCreateWithoutHealthMetricsInput>
    connectOrCreate?: TaxonomyCreateOrConnectWithoutHealthMetricsInput
    connect?: TaxonomyWhereUniqueInput
  }

  export type TaxonomyUpdateOneRequiredWithoutHealthMetricsNestedInput = {
    create?: XOR<TaxonomyCreateWithoutHealthMetricsInput, TaxonomyUncheckedCreateWithoutHealthMetricsInput>
    connectOrCreate?: TaxonomyCreateOrConnectWithoutHealthMetricsInput
    upsert?: TaxonomyUpsertWithoutHealthMetricsInput
    connect?: TaxonomyWhereUniqueInput
    update?: XOR<XOR<TaxonomyUpdateToOneWithWhereWithoutHealthMetricsInput, TaxonomyUpdateWithoutHealthMetricsInput>, TaxonomyUncheckedUpdateWithoutHealthMetricsInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumNamespaceTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.NamespaceType | EnumNamespaceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNamespaceTypeFilter<$PrismaModel> | $Enums.NamespaceType
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumNamespaceTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NamespaceType | EnumNamespaceTypeFieldRefInput<$PrismaModel>
    in?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.NamespaceType[] | ListEnumNamespaceTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumNamespaceTypeWithAggregatesFilter<$PrismaModel> | $Enums.NamespaceType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNamespaceTypeFilter<$PrismaModel>
    _max?: NestedEnumNamespaceTypeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumTaxonomyStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxonomyStatus | EnumTaxonomyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaxonomyStatusFilter<$PrismaModel> | $Enums.TaxonomyStatus
  }

  export type NestedEnumTaxonomyStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxonomyStatus | EnumTaxonomyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.TaxonomyStatus[] | ListEnumTaxonomyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumTaxonomyStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaxonomyStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumTaxonomyStatusFilter<$PrismaModel>
    _max?: NestedEnumTaxonomyStatusFilter<$PrismaModel>
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedEnumClassificationSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationSource | EnumClassificationSourceFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationSourceFilter<$PrismaModel> | $Enums.ClassificationSource
  }

  export type NestedEnumClassificationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationStatus | EnumClassificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationStatusFilter<$PrismaModel> | $Enums.ClassificationStatus
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedEnumClassificationSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationSource | EnumClassificationSourceFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationSource[] | ListEnumClassificationSourceFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationSourceWithAggregatesFilter<$PrismaModel> | $Enums.ClassificationSource
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumClassificationSourceFilter<$PrismaModel>
    _max?: NestedEnumClassificationSourceFilter<$PrismaModel>
  }

  export type NestedEnumClassificationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClassificationStatus | EnumClassificationStatusFieldRefInput<$PrismaModel>
    in?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.ClassificationStatus[] | ListEnumClassificationStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumClassificationStatusWithAggregatesFilter<$PrismaModel> | $Enums.ClassificationStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumClassificationStatusFilter<$PrismaModel>
    _max?: NestedEnumClassificationStatusFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type TaxonomyCreateWithoutNamespaceRefInput = {
    id?: string
    tenantId: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    categories?: CategoryCreateNestedManyWithoutTaxonomyInput
    healthMetrics?: TaxonomyHealthMetricCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyUncheckedCreateWithoutNamespaceRefInput = {
    id?: string
    tenantId: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    categories?: CategoryUncheckedCreateNestedManyWithoutTaxonomyInput
    healthMetrics?: TaxonomyHealthMetricUncheckedCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyCreateOrConnectWithoutNamespaceRefInput = {
    where: TaxonomyWhereUniqueInput
    create: XOR<TaxonomyCreateWithoutNamespaceRefInput, TaxonomyUncheckedCreateWithoutNamespaceRefInput>
  }

  export type TaxonomyCreateManyNamespaceRefInputEnvelope = {
    data: TaxonomyCreateManyNamespaceRefInput | TaxonomyCreateManyNamespaceRefInput[]
    skipDuplicates?: boolean
  }

  export type TaxonomyUpsertWithWhereUniqueWithoutNamespaceRefInput = {
    where: TaxonomyWhereUniqueInput
    update: XOR<TaxonomyUpdateWithoutNamespaceRefInput, TaxonomyUncheckedUpdateWithoutNamespaceRefInput>
    create: XOR<TaxonomyCreateWithoutNamespaceRefInput, TaxonomyUncheckedCreateWithoutNamespaceRefInput>
  }

  export type TaxonomyUpdateWithWhereUniqueWithoutNamespaceRefInput = {
    where: TaxonomyWhereUniqueInput
    data: XOR<TaxonomyUpdateWithoutNamespaceRefInput, TaxonomyUncheckedUpdateWithoutNamespaceRefInput>
  }

  export type TaxonomyUpdateManyWithWhereWithoutNamespaceRefInput = {
    where: TaxonomyScalarWhereInput
    data: XOR<TaxonomyUpdateManyMutationInput, TaxonomyUncheckedUpdateManyWithoutNamespaceRefInput>
  }

  export type TaxonomyScalarWhereInput = {
    AND?: TaxonomyScalarWhereInput | TaxonomyScalarWhereInput[]
    OR?: TaxonomyScalarWhereInput[]
    NOT?: TaxonomyScalarWhereInput | TaxonomyScalarWhereInput[]
    id?: UuidFilter<"Taxonomy"> | string
    tenantId?: UuidFilter<"Taxonomy"> | string
    namespace?: StringFilter<"Taxonomy"> | string
    entityType?: StringFilter<"Taxonomy"> | string
    name?: StringFilter<"Taxonomy"> | string
    description?: StringNullableFilter<"Taxonomy"> | string | null
    status?: EnumTaxonomyStatusFilter<"Taxonomy"> | $Enums.TaxonomyStatus
    metadata?: JsonFilter<"Taxonomy">
    createdAt?: DateTimeFilter<"Taxonomy"> | Date | string
    updatedAt?: DateTimeFilter<"Taxonomy"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Taxonomy"> | Date | string | null
    version?: IntFilter<"Taxonomy"> | number
    createdBy?: UuidNullableFilter<"Taxonomy"> | string | null
    updatedBy?: UuidNullableFilter<"Taxonomy"> | string | null
  }

  export type NamespaceCreateWithoutTaxonomiesInput = {
    id?: string
    name: string
    description?: string | null
    type: $Enums.NamespaceType
    editable?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type NamespaceUncheckedCreateWithoutTaxonomiesInput = {
    id?: string
    name: string
    description?: string | null
    type: $Enums.NamespaceType
    editable?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type NamespaceCreateOrConnectWithoutTaxonomiesInput = {
    where: NamespaceWhereUniqueInput
    create: XOR<NamespaceCreateWithoutTaxonomiesInput, NamespaceUncheckedCreateWithoutTaxonomiesInput>
  }

  export type CategoryCreateWithoutTaxonomyInput = {
    id?: string
    tenantId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    parent?: CategoryCreateNestedOneWithoutChildrenInput
    children?: CategoryCreateNestedManyWithoutParentInput
    classifications?: ClassificationCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateWithoutTaxonomyInput = {
    id?: string
    tenantId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    children?: CategoryUncheckedCreateNestedManyWithoutParentInput
    classifications?: ClassificationUncheckedCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryCreateOrConnectWithoutTaxonomyInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutTaxonomyInput, CategoryUncheckedCreateWithoutTaxonomyInput>
  }

  export type CategoryCreateManyTaxonomyInputEnvelope = {
    data: CategoryCreateManyTaxonomyInput | CategoryCreateManyTaxonomyInput[]
    skipDuplicates?: boolean
  }

  export type TaxonomyHealthMetricCreateWithoutTaxonomyInput = {
    id?: string
    tenantId: string
    totalCategories?: number
    activeCategories?: number
    deprecatedCategories?: number
    maxDepth?: number
    avgCategoriesPerLevel?: Decimal | DecimalJsLike | number | string
    totalClassifications?: number
    aiClassificationsPct?: Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string
    pendingClassifications?: number
    orphanedCategories?: number
    duplicateNames?: number
    emptyCategories?: number
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput = {
    id?: string
    tenantId: string
    totalCategories?: number
    activeCategories?: number
    deprecatedCategories?: number
    maxDepth?: number
    avgCategoriesPerLevel?: Decimal | DecimalJsLike | number | string
    totalClassifications?: number
    aiClassificationsPct?: Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string
    pendingClassifications?: number
    orphanedCategories?: number
    duplicateNames?: number
    emptyCategories?: number
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type TaxonomyHealthMetricCreateOrConnectWithoutTaxonomyInput = {
    where: TaxonomyHealthMetricWhereUniqueInput
    create: XOR<TaxonomyHealthMetricCreateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput>
  }

  export type TaxonomyHealthMetricCreateManyTaxonomyInputEnvelope = {
    data: TaxonomyHealthMetricCreateManyTaxonomyInput | TaxonomyHealthMetricCreateManyTaxonomyInput[]
    skipDuplicates?: boolean
  }

  export type NamespaceUpsertWithoutTaxonomiesInput = {
    update: XOR<NamespaceUpdateWithoutTaxonomiesInput, NamespaceUncheckedUpdateWithoutTaxonomiesInput>
    create: XOR<NamespaceCreateWithoutTaxonomiesInput, NamespaceUncheckedCreateWithoutTaxonomiesInput>
    where?: NamespaceWhereInput
  }

  export type NamespaceUpdateToOneWithWhereWithoutTaxonomiesInput = {
    where?: NamespaceWhereInput
    data: XOR<NamespaceUpdateWithoutTaxonomiesInput, NamespaceUncheckedUpdateWithoutTaxonomiesInput>
  }

  export type NamespaceUpdateWithoutTaxonomiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumNamespaceTypeFieldUpdateOperationsInput | $Enums.NamespaceType
    editable?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type NamespaceUncheckedUpdateWithoutTaxonomiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumNamespaceTypeFieldUpdateOperationsInput | $Enums.NamespaceType
    editable?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CategoryUpsertWithWhereUniqueWithoutTaxonomyInput = {
    where: CategoryWhereUniqueInput
    update: XOR<CategoryUpdateWithoutTaxonomyInput, CategoryUncheckedUpdateWithoutTaxonomyInput>
    create: XOR<CategoryCreateWithoutTaxonomyInput, CategoryUncheckedCreateWithoutTaxonomyInput>
  }

  export type CategoryUpdateWithWhereUniqueWithoutTaxonomyInput = {
    where: CategoryWhereUniqueInput
    data: XOR<CategoryUpdateWithoutTaxonomyInput, CategoryUncheckedUpdateWithoutTaxonomyInput>
  }

  export type CategoryUpdateManyWithWhereWithoutTaxonomyInput = {
    where: CategoryScalarWhereInput
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyWithoutTaxonomyInput>
  }

  export type CategoryScalarWhereInput = {
    AND?: CategoryScalarWhereInput | CategoryScalarWhereInput[]
    OR?: CategoryScalarWhereInput[]
    NOT?: CategoryScalarWhereInput | CategoryScalarWhereInput[]
    id?: UuidFilter<"Category"> | string
    tenantId?: UuidFilter<"Category"> | string
    taxonomyId?: UuidFilter<"Category"> | string
    parentId?: UuidNullableFilter<"Category"> | string | null
    name?: StringFilter<"Category"> | string
    slug?: StringFilter<"Category"> | string
    description?: StringNullableFilter<"Category"> | string | null
    level?: IntFilter<"Category"> | number
    path?: StringFilter<"Category"> | string
    sortOrder?: IntFilter<"Category"> | number
    isLeaf?: BoolFilter<"Category"> | boolean
    metadata?: JsonFilter<"Category">
    iconUrl?: StringNullableFilter<"Category"> | string | null
    color?: StringNullableFilter<"Category"> | string | null
    synonyms?: StringNullableListFilter<"Category">
    aiGenerated?: BoolFilter<"Category"> | boolean
    confidenceScore?: DecimalNullableFilter<"Category"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"Category"> | Date | string
    updatedAt?: DateTimeFilter<"Category"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Category"> | Date | string | null
    version?: IntFilter<"Category"> | number
    createdBy?: UuidNullableFilter<"Category"> | string | null
    updatedBy?: UuidNullableFilter<"Category"> | string | null
  }

  export type TaxonomyHealthMetricUpsertWithWhereUniqueWithoutTaxonomyInput = {
    where: TaxonomyHealthMetricWhereUniqueInput
    update: XOR<TaxonomyHealthMetricUpdateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedUpdateWithoutTaxonomyInput>
    create: XOR<TaxonomyHealthMetricCreateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedCreateWithoutTaxonomyInput>
  }

  export type TaxonomyHealthMetricUpdateWithWhereUniqueWithoutTaxonomyInput = {
    where: TaxonomyHealthMetricWhereUniqueInput
    data: XOR<TaxonomyHealthMetricUpdateWithoutTaxonomyInput, TaxonomyHealthMetricUncheckedUpdateWithoutTaxonomyInput>
  }

  export type TaxonomyHealthMetricUpdateManyWithWhereWithoutTaxonomyInput = {
    where: TaxonomyHealthMetricScalarWhereInput
    data: XOR<TaxonomyHealthMetricUpdateManyMutationInput, TaxonomyHealthMetricUncheckedUpdateManyWithoutTaxonomyInput>
  }

  export type TaxonomyHealthMetricScalarWhereInput = {
    AND?: TaxonomyHealthMetricScalarWhereInput | TaxonomyHealthMetricScalarWhereInput[]
    OR?: TaxonomyHealthMetricScalarWhereInput[]
    NOT?: TaxonomyHealthMetricScalarWhereInput | TaxonomyHealthMetricScalarWhereInput[]
    id?: UuidFilter<"TaxonomyHealthMetric"> | string
    tenantId?: UuidFilter<"TaxonomyHealthMetric"> | string
    taxonomyId?: UuidFilter<"TaxonomyHealthMetric"> | string
    totalCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    activeCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    deprecatedCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    maxDepth?: IntFilter<"TaxonomyHealthMetric"> | number
    avgCategoriesPerLevel?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFilter<"TaxonomyHealthMetric"> | number
    aiClassificationsPct?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFilter<"TaxonomyHealthMetric"> | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFilter<"TaxonomyHealthMetric"> | number
    orphanedCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    duplicateNames?: IntFilter<"TaxonomyHealthMetric"> | number
    emptyCategories?: IntFilter<"TaxonomyHealthMetric"> | number
    calculatedAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    createdAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
    updatedAt?: DateTimeFilter<"TaxonomyHealthMetric"> | Date | string
  }

  export type TaxonomyCreateWithoutCategoriesInput = {
    id?: string
    tenantId: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    namespaceRef: NamespaceCreateNestedOneWithoutTaxonomiesInput
    healthMetrics?: TaxonomyHealthMetricCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyUncheckedCreateWithoutCategoriesInput = {
    id?: string
    tenantId: string
    namespace: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    healthMetrics?: TaxonomyHealthMetricUncheckedCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyCreateOrConnectWithoutCategoriesInput = {
    where: TaxonomyWhereUniqueInput
    create: XOR<TaxonomyCreateWithoutCategoriesInput, TaxonomyUncheckedCreateWithoutCategoriesInput>
  }

  export type CategoryCreateWithoutChildrenInput = {
    id?: string
    tenantId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomy: TaxonomyCreateNestedOneWithoutCategoriesInput
    parent?: CategoryCreateNestedOneWithoutChildrenInput
    classifications?: ClassificationCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateWithoutChildrenInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    classifications?: ClassificationUncheckedCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryCreateOrConnectWithoutChildrenInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutChildrenInput, CategoryUncheckedCreateWithoutChildrenInput>
  }

  export type CategoryCreateWithoutParentInput = {
    id?: string
    tenantId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomy: TaxonomyCreateNestedOneWithoutCategoriesInput
    children?: CategoryCreateNestedManyWithoutParentInput
    classifications?: ClassificationCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateWithoutParentInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    children?: CategoryUncheckedCreateNestedManyWithoutParentInput
    classifications?: ClassificationUncheckedCreateNestedManyWithoutCategoryInput
    usageStats?: CategoryUsageStatUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryCreateOrConnectWithoutParentInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutParentInput, CategoryUncheckedCreateWithoutParentInput>
  }

  export type CategoryCreateManyParentInputEnvelope = {
    data: CategoryCreateManyParentInput | CategoryCreateManyParentInput[]
    skipDuplicates?: boolean
  }

  export type ClassificationCreateWithoutCategoryInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    history?: ClassificationHistoryCreateNestedManyWithoutClassificationInput
  }

  export type ClassificationUncheckedCreateWithoutCategoryInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    history?: ClassificationHistoryUncheckedCreateNestedManyWithoutClassificationInput
  }

  export type ClassificationCreateOrConnectWithoutCategoryInput = {
    where: ClassificationWhereUniqueInput
    create: XOR<ClassificationCreateWithoutCategoryInput, ClassificationUncheckedCreateWithoutCategoryInput>
  }

  export type ClassificationCreateManyCategoryInputEnvelope = {
    data: ClassificationCreateManyCategoryInput | ClassificationCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type CategoryUsageStatCreateWithoutCategoryInput = {
    id?: string
    tenantId: string
    totalClassifications?: number
    activeClassifications?: number
    last30Days?: number
    trendingScore?: Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: Decimal | DecimalJsLike | number | string | null
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUsageStatUncheckedCreateWithoutCategoryInput = {
    id?: string
    tenantId: string
    totalClassifications?: number
    activeClassifications?: number
    last30Days?: number
    trendingScore?: Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: Decimal | DecimalJsLike | number | string | null
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUsageStatCreateOrConnectWithoutCategoryInput = {
    where: CategoryUsageStatWhereUniqueInput
    create: XOR<CategoryUsageStatCreateWithoutCategoryInput, CategoryUsageStatUncheckedCreateWithoutCategoryInput>
  }

  export type CategoryUsageStatCreateManyCategoryInputEnvelope = {
    data: CategoryUsageStatCreateManyCategoryInput | CategoryUsageStatCreateManyCategoryInput[]
    skipDuplicates?: boolean
  }

  export type TaxonomyUpsertWithoutCategoriesInput = {
    update: XOR<TaxonomyUpdateWithoutCategoriesInput, TaxonomyUncheckedUpdateWithoutCategoriesInput>
    create: XOR<TaxonomyCreateWithoutCategoriesInput, TaxonomyUncheckedCreateWithoutCategoriesInput>
    where?: TaxonomyWhereInput
  }

  export type TaxonomyUpdateToOneWithWhereWithoutCategoriesInput = {
    where?: TaxonomyWhereInput
    data: XOR<TaxonomyUpdateWithoutCategoriesInput, TaxonomyUncheckedUpdateWithoutCategoriesInput>
  }

  export type TaxonomyUpdateWithoutCategoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    namespaceRef?: NamespaceUpdateOneRequiredWithoutTaxonomiesNestedInput
    healthMetrics?: TaxonomyHealthMetricUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyUncheckedUpdateWithoutCategoriesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    namespace?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    healthMetrics?: TaxonomyHealthMetricUncheckedUpdateManyWithoutTaxonomyNestedInput
  }

  export type CategoryUpsertWithoutChildrenInput = {
    update: XOR<CategoryUpdateWithoutChildrenInput, CategoryUncheckedUpdateWithoutChildrenInput>
    create: XOR<CategoryCreateWithoutChildrenInput, CategoryUncheckedCreateWithoutChildrenInput>
    where?: CategoryWhereInput
  }

  export type CategoryUpdateToOneWithWhereWithoutChildrenInput = {
    where?: CategoryWhereInput
    data: XOR<CategoryUpdateWithoutChildrenInput, CategoryUncheckedUpdateWithoutChildrenInput>
  }

  export type CategoryUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomy?: TaxonomyUpdateOneRequiredWithoutCategoriesNestedInput
    parent?: CategoryUpdateOneWithoutChildrenNestedInput
    classifications?: ClassificationUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    classifications?: ClassificationUncheckedUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUpsertWithWhereUniqueWithoutParentInput = {
    where: CategoryWhereUniqueInput
    update: XOR<CategoryUpdateWithoutParentInput, CategoryUncheckedUpdateWithoutParentInput>
    create: XOR<CategoryCreateWithoutParentInput, CategoryUncheckedCreateWithoutParentInput>
  }

  export type CategoryUpdateWithWhereUniqueWithoutParentInput = {
    where: CategoryWhereUniqueInput
    data: XOR<CategoryUpdateWithoutParentInput, CategoryUncheckedUpdateWithoutParentInput>
  }

  export type CategoryUpdateManyWithWhereWithoutParentInput = {
    where: CategoryScalarWhereInput
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyWithoutParentInput>
  }

  export type ClassificationUpsertWithWhereUniqueWithoutCategoryInput = {
    where: ClassificationWhereUniqueInput
    update: XOR<ClassificationUpdateWithoutCategoryInput, ClassificationUncheckedUpdateWithoutCategoryInput>
    create: XOR<ClassificationCreateWithoutCategoryInput, ClassificationUncheckedCreateWithoutCategoryInput>
  }

  export type ClassificationUpdateWithWhereUniqueWithoutCategoryInput = {
    where: ClassificationWhereUniqueInput
    data: XOR<ClassificationUpdateWithoutCategoryInput, ClassificationUncheckedUpdateWithoutCategoryInput>
  }

  export type ClassificationUpdateManyWithWhereWithoutCategoryInput = {
    where: ClassificationScalarWhereInput
    data: XOR<ClassificationUpdateManyMutationInput, ClassificationUncheckedUpdateManyWithoutCategoryInput>
  }

  export type ClassificationScalarWhereInput = {
    AND?: ClassificationScalarWhereInput | ClassificationScalarWhereInput[]
    OR?: ClassificationScalarWhereInput[]
    NOT?: ClassificationScalarWhereInput | ClassificationScalarWhereInput[]
    id?: UuidFilter<"Classification"> | string
    tenantId?: UuidFilter<"Classification"> | string
    entityType?: StringFilter<"Classification"> | string
    entityId?: UuidFilter<"Classification"> | string
    categoryId?: UuidFilter<"Classification"> | string
    confidenceScore?: DecimalFilter<"Classification"> | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFilter<"Classification"> | $Enums.ClassificationSource
    assignmentContext?: JsonFilter<"Classification">
    status?: EnumClassificationStatusFilter<"Classification"> | $Enums.ClassificationStatus
    expiresAt?: DateTimeNullableFilter<"Classification"> | Date | string | null
    createdAt?: DateTimeFilter<"Classification"> | Date | string
    updatedAt?: DateTimeFilter<"Classification"> | Date | string
    deletedAt?: DateTimeNullableFilter<"Classification"> | Date | string | null
    version?: IntFilter<"Classification"> | number
    createdBy?: UuidNullableFilter<"Classification"> | string | null
    updatedBy?: UuidNullableFilter<"Classification"> | string | null
  }

  export type CategoryUsageStatUpsertWithWhereUniqueWithoutCategoryInput = {
    where: CategoryUsageStatWhereUniqueInput
    update: XOR<CategoryUsageStatUpdateWithoutCategoryInput, CategoryUsageStatUncheckedUpdateWithoutCategoryInput>
    create: XOR<CategoryUsageStatCreateWithoutCategoryInput, CategoryUsageStatUncheckedCreateWithoutCategoryInput>
  }

  export type CategoryUsageStatUpdateWithWhereUniqueWithoutCategoryInput = {
    where: CategoryUsageStatWhereUniqueInput
    data: XOR<CategoryUsageStatUpdateWithoutCategoryInput, CategoryUsageStatUncheckedUpdateWithoutCategoryInput>
  }

  export type CategoryUsageStatUpdateManyWithWhereWithoutCategoryInput = {
    where: CategoryUsageStatScalarWhereInput
    data: XOR<CategoryUsageStatUpdateManyMutationInput, CategoryUsageStatUncheckedUpdateManyWithoutCategoryInput>
  }

  export type CategoryUsageStatScalarWhereInput = {
    AND?: CategoryUsageStatScalarWhereInput | CategoryUsageStatScalarWhereInput[]
    OR?: CategoryUsageStatScalarWhereInput[]
    NOT?: CategoryUsageStatScalarWhereInput | CategoryUsageStatScalarWhereInput[]
    id?: UuidFilter<"CategoryUsageStat"> | string
    tenantId?: UuidFilter<"CategoryUsageStat"> | string
    categoryId?: UuidFilter<"CategoryUsageStat"> | string
    totalClassifications?: IntFilter<"CategoryUsageStat"> | number
    activeClassifications?: IntFilter<"CategoryUsageStat"> | number
    last30Days?: IntFilter<"CategoryUsageStat"> | number
    trendingScore?: DecimalFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonFilter<"CategoryUsageStat">
    avgConfidenceScore?: DecimalNullableFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: DecimalNullableFilter<"CategoryUsageStat"> | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    createdAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
    updatedAt?: DateTimeFilter<"CategoryUsageStat"> | Date | string
  }

  export type CategoryCreateWithoutClassificationsInput = {
    id?: string
    tenantId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomy: TaxonomyCreateNestedOneWithoutCategoriesInput
    parent?: CategoryCreateNestedOneWithoutChildrenInput
    children?: CategoryCreateNestedManyWithoutParentInput
    usageStats?: CategoryUsageStatCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateWithoutClassificationsInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    children?: CategoryUncheckedCreateNestedManyWithoutParentInput
    usageStats?: CategoryUsageStatUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryCreateOrConnectWithoutClassificationsInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutClassificationsInput, CategoryUncheckedCreateWithoutClassificationsInput>
  }

  export type ClassificationHistoryCreateWithoutClassificationInput = {
    id?: string
    tenantId: string
    changeType: string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: string | null
    changeReason?: string | null
    confidenceDelta?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type ClassificationHistoryUncheckedCreateWithoutClassificationInput = {
    id?: string
    tenantId: string
    changeType: string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: string | null
    changeReason?: string | null
    confidenceDelta?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type ClassificationHistoryCreateOrConnectWithoutClassificationInput = {
    where: ClassificationHistoryWhereUniqueInput
    create: XOR<ClassificationHistoryCreateWithoutClassificationInput, ClassificationHistoryUncheckedCreateWithoutClassificationInput>
  }

  export type ClassificationHistoryCreateManyClassificationInputEnvelope = {
    data: ClassificationHistoryCreateManyClassificationInput | ClassificationHistoryCreateManyClassificationInput[]
    skipDuplicates?: boolean
  }

  export type CategoryUpsertWithoutClassificationsInput = {
    update: XOR<CategoryUpdateWithoutClassificationsInput, CategoryUncheckedUpdateWithoutClassificationsInput>
    create: XOR<CategoryCreateWithoutClassificationsInput, CategoryUncheckedCreateWithoutClassificationsInput>
    where?: CategoryWhereInput
  }

  export type CategoryUpdateToOneWithWhereWithoutClassificationsInput = {
    where?: CategoryWhereInput
    data: XOR<CategoryUpdateWithoutClassificationsInput, CategoryUncheckedUpdateWithoutClassificationsInput>
  }

  export type CategoryUpdateWithoutClassificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomy?: TaxonomyUpdateOneRequiredWithoutCategoriesNestedInput
    parent?: CategoryUpdateOneWithoutChildrenNestedInput
    children?: CategoryUpdateManyWithoutParentNestedInput
    usageStats?: CategoryUsageStatUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateWithoutClassificationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    children?: CategoryUncheckedUpdateManyWithoutParentNestedInput
    usageStats?: CategoryUsageStatUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type ClassificationHistoryUpsertWithWhereUniqueWithoutClassificationInput = {
    where: ClassificationHistoryWhereUniqueInput
    update: XOR<ClassificationHistoryUpdateWithoutClassificationInput, ClassificationHistoryUncheckedUpdateWithoutClassificationInput>
    create: XOR<ClassificationHistoryCreateWithoutClassificationInput, ClassificationHistoryUncheckedCreateWithoutClassificationInput>
  }

  export type ClassificationHistoryUpdateWithWhereUniqueWithoutClassificationInput = {
    where: ClassificationHistoryWhereUniqueInput
    data: XOR<ClassificationHistoryUpdateWithoutClassificationInput, ClassificationHistoryUncheckedUpdateWithoutClassificationInput>
  }

  export type ClassificationHistoryUpdateManyWithWhereWithoutClassificationInput = {
    where: ClassificationHistoryScalarWhereInput
    data: XOR<ClassificationHistoryUpdateManyMutationInput, ClassificationHistoryUncheckedUpdateManyWithoutClassificationInput>
  }

  export type ClassificationHistoryScalarWhereInput = {
    AND?: ClassificationHistoryScalarWhereInput | ClassificationHistoryScalarWhereInput[]
    OR?: ClassificationHistoryScalarWhereInput[]
    NOT?: ClassificationHistoryScalarWhereInput | ClassificationHistoryScalarWhereInput[]
    id?: UuidFilter<"ClassificationHistory"> | string
    tenantId?: UuidFilter<"ClassificationHistory"> | string
    classificationId?: UuidFilter<"ClassificationHistory"> | string
    changeType?: StringFilter<"ClassificationHistory"> | string
    previousValues?: JsonNullableFilter<"ClassificationHistory">
    newValues?: JsonNullableFilter<"ClassificationHistory">
    changedBy?: UuidNullableFilter<"ClassificationHistory"> | string | null
    changeReason?: StringNullableFilter<"ClassificationHistory"> | string | null
    confidenceDelta?: DecimalNullableFilter<"ClassificationHistory"> | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFilter<"ClassificationHistory"> | Date | string
  }

  export type ClassificationCreateWithoutHistoryInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    category: CategoryCreateNestedOneWithoutClassificationsInput
  }

  export type ClassificationUncheckedCreateWithoutHistoryInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    categoryId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type ClassificationCreateOrConnectWithoutHistoryInput = {
    where: ClassificationWhereUniqueInput
    create: XOR<ClassificationCreateWithoutHistoryInput, ClassificationUncheckedCreateWithoutHistoryInput>
  }

  export type ClassificationUpsertWithoutHistoryInput = {
    update: XOR<ClassificationUpdateWithoutHistoryInput, ClassificationUncheckedUpdateWithoutHistoryInput>
    create: XOR<ClassificationCreateWithoutHistoryInput, ClassificationUncheckedCreateWithoutHistoryInput>
    where?: ClassificationWhereInput
  }

  export type ClassificationUpdateToOneWithWhereWithoutHistoryInput = {
    where?: ClassificationWhereInput
    data: XOR<ClassificationUpdateWithoutHistoryInput, ClassificationUncheckedUpdateWithoutHistoryInput>
  }

  export type ClassificationUpdateWithoutHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    category?: CategoryUpdateOneRequiredWithoutClassificationsNestedInput
  }

  export type ClassificationUncheckedUpdateWithoutHistoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    categoryId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CategoryCreateWithoutUsageStatsInput = {
    id?: string
    tenantId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    taxonomy: TaxonomyCreateNestedOneWithoutCategoriesInput
    parent?: CategoryCreateNestedOneWithoutChildrenInput
    children?: CategoryCreateNestedManyWithoutParentInput
    classifications?: ClassificationCreateNestedManyWithoutCategoryInput
  }

  export type CategoryUncheckedCreateWithoutUsageStatsInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    children?: CategoryUncheckedCreateNestedManyWithoutParentInput
    classifications?: ClassificationUncheckedCreateNestedManyWithoutCategoryInput
  }

  export type CategoryCreateOrConnectWithoutUsageStatsInput = {
    where: CategoryWhereUniqueInput
    create: XOR<CategoryCreateWithoutUsageStatsInput, CategoryUncheckedCreateWithoutUsageStatsInput>
  }

  export type CategoryUpsertWithoutUsageStatsInput = {
    update: XOR<CategoryUpdateWithoutUsageStatsInput, CategoryUncheckedUpdateWithoutUsageStatsInput>
    create: XOR<CategoryCreateWithoutUsageStatsInput, CategoryUncheckedCreateWithoutUsageStatsInput>
    where?: CategoryWhereInput
  }

  export type CategoryUpdateToOneWithWhereWithoutUsageStatsInput = {
    where?: CategoryWhereInput
    data: XOR<CategoryUpdateWithoutUsageStatsInput, CategoryUncheckedUpdateWithoutUsageStatsInput>
  }

  export type CategoryUpdateWithoutUsageStatsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomy?: TaxonomyUpdateOneRequiredWithoutCategoriesNestedInput
    parent?: CategoryUpdateOneWithoutChildrenNestedInput
    children?: CategoryUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateWithoutUsageStatsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    children?: CategoryUncheckedUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type TaxonomyCreateWithoutHealthMetricsInput = {
    id?: string
    tenantId: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    namespaceRef: NamespaceCreateNestedOneWithoutTaxonomiesInput
    categories?: CategoryCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyUncheckedCreateWithoutHealthMetricsInput = {
    id?: string
    tenantId: string
    namespace: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
    categories?: CategoryUncheckedCreateNestedManyWithoutTaxonomyInput
  }

  export type TaxonomyCreateOrConnectWithoutHealthMetricsInput = {
    where: TaxonomyWhereUniqueInput
    create: XOR<TaxonomyCreateWithoutHealthMetricsInput, TaxonomyUncheckedCreateWithoutHealthMetricsInput>
  }

  export type TaxonomyUpsertWithoutHealthMetricsInput = {
    update: XOR<TaxonomyUpdateWithoutHealthMetricsInput, TaxonomyUncheckedUpdateWithoutHealthMetricsInput>
    create: XOR<TaxonomyCreateWithoutHealthMetricsInput, TaxonomyUncheckedCreateWithoutHealthMetricsInput>
    where?: TaxonomyWhereInput
  }

  export type TaxonomyUpdateToOneWithWhereWithoutHealthMetricsInput = {
    where?: TaxonomyWhereInput
    data: XOR<TaxonomyUpdateWithoutHealthMetricsInput, TaxonomyUncheckedUpdateWithoutHealthMetricsInput>
  }

  export type TaxonomyUpdateWithoutHealthMetricsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    namespaceRef?: NamespaceUpdateOneRequiredWithoutTaxonomiesNestedInput
    categories?: CategoryUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyUncheckedUpdateWithoutHealthMetricsInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    namespace?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    categories?: CategoryUncheckedUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyCreateManyNamespaceRefInput = {
    id?: string
    tenantId: string
    entityType: string
    name: string
    description?: string | null
    status?: $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type TaxonomyUpdateWithoutNamespaceRefInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    categories?: CategoryUpdateManyWithoutTaxonomyNestedInput
    healthMetrics?: TaxonomyHealthMetricUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyUncheckedUpdateWithoutNamespaceRefInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    categories?: CategoryUncheckedUpdateManyWithoutTaxonomyNestedInput
    healthMetrics?: TaxonomyHealthMetricUncheckedUpdateManyWithoutTaxonomyNestedInput
  }

  export type TaxonomyUncheckedUpdateManyWithoutNamespaceRefInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    status?: EnumTaxonomyStatusFieldUpdateOperationsInput | $Enums.TaxonomyStatus
    metadata?: JsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CategoryCreateManyTaxonomyInput = {
    id?: string
    tenantId: string
    parentId?: string | null
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type TaxonomyHealthMetricCreateManyTaxonomyInput = {
    id?: string
    tenantId: string
    totalCategories?: number
    activeCategories?: number
    deprecatedCategories?: number
    maxDepth?: number
    avgCategoriesPerLevel?: Decimal | DecimalJsLike | number | string
    totalClassifications?: number
    aiClassificationsPct?: Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string
    pendingClassifications?: number
    orphanedCategories?: number
    duplicateNames?: number
    emptyCategories?: number
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUpdateWithoutTaxonomyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    parent?: CategoryUpdateOneWithoutChildrenNestedInput
    children?: CategoryUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateWithoutTaxonomyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    children?: CategoryUncheckedUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUncheckedUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateManyWithoutTaxonomyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    parentId?: NullableStringFieldUpdateOperationsInput | string | null
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type TaxonomyHealthMetricUpdateWithoutTaxonomyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyHealthMetricUncheckedUpdateWithoutTaxonomyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TaxonomyHealthMetricUncheckedUpdateManyWithoutTaxonomyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalCategories?: IntFieldUpdateOperationsInput | number
    activeCategories?: IntFieldUpdateOperationsInput | number
    deprecatedCategories?: IntFieldUpdateOperationsInput | number
    maxDepth?: IntFieldUpdateOperationsInput | number
    avgCategoriesPerLevel?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    aiClassificationsPct?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    avgConfidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    pendingClassifications?: IntFieldUpdateOperationsInput | number
    orphanedCategories?: IntFieldUpdateOperationsInput | number
    duplicateNames?: IntFieldUpdateOperationsInput | number
    emptyCategories?: IntFieldUpdateOperationsInput | number
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryCreateManyParentInput = {
    id?: string
    tenantId: string
    taxonomyId: string
    name: string
    slug: string
    description?: string | null
    level?: number
    path: string
    sortOrder?: number
    isLeaf?: boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: string | null
    color?: string | null
    synonyms?: CategoryCreatesynonymsInput | string[]
    aiGenerated?: boolean
    confidenceScore?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type ClassificationCreateManyCategoryInput = {
    id?: string
    tenantId: string
    entityType: string
    entityId: string
    confidenceScore?: Decimal | DecimalJsLike | number | string
    assignedBy?: $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: $Enums.ClassificationStatus
    expiresAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    deletedAt?: Date | string | null
    version?: number
    createdBy?: string | null
    updatedBy?: string | null
  }

  export type CategoryUsageStatCreateManyCategoryInput = {
    id?: string
    tenantId: string
    totalClassifications?: number
    activeClassifications?: number
    last30Days?: number
    trendingScore?: Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: Decimal | DecimalJsLike | number | string | null
    calculatedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type CategoryUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    taxonomy?: TaxonomyUpdateOneRequiredWithoutCategoriesNestedInput
    children?: CategoryUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    children?: CategoryUncheckedUpdateManyWithoutParentNestedInput
    classifications?: ClassificationUncheckedUpdateManyWithoutCategoryNestedInput
    usageStats?: CategoryUsageStatUncheckedUpdateManyWithoutCategoryNestedInput
  }

  export type CategoryUncheckedUpdateManyWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    taxonomyId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    slug?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    level?: IntFieldUpdateOperationsInput | number
    path?: StringFieldUpdateOperationsInput | string
    sortOrder?: IntFieldUpdateOperationsInput | number
    isLeaf?: BoolFieldUpdateOperationsInput | boolean
    metadata?: JsonNullValueInput | InputJsonValue
    iconUrl?: NullableStringFieldUpdateOperationsInput | string | null
    color?: NullableStringFieldUpdateOperationsInput | string | null
    synonyms?: CategoryUpdatesynonymsInput | string[]
    aiGenerated?: BoolFieldUpdateOperationsInput | boolean
    confidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type ClassificationUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    history?: ClassificationHistoryUpdateManyWithoutClassificationNestedInput
  }

  export type ClassificationUncheckedUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
    history?: ClassificationHistoryUncheckedUpdateManyWithoutClassificationNestedInput
  }

  export type ClassificationUncheckedUpdateManyWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    confidenceScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    assignedBy?: EnumClassificationSourceFieldUpdateOperationsInput | $Enums.ClassificationSource
    assignmentContext?: JsonNullValueInput | InputJsonValue
    status?: EnumClassificationStatusFieldUpdateOperationsInput | $Enums.ClassificationStatus
    expiresAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    version?: IntFieldUpdateOperationsInput | number
    createdBy?: NullableStringFieldUpdateOperationsInput | string | null
    updatedBy?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type CategoryUsageStatUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUsageStatUncheckedUpdateWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUsageStatUncheckedUpdateManyWithoutCategoryInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    totalClassifications?: IntFieldUpdateOperationsInput | number
    activeClassifications?: IntFieldUpdateOperationsInput | number
    last30Days?: IntFieldUpdateOperationsInput | number
    trendingScore?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    entityTypeCounts?: JsonNullValueInput | InputJsonValue
    avgConfidenceScore?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    aiClassificationRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    calculatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClassificationHistoryCreateManyClassificationInput = {
    id?: string
    tenantId: string
    changeType: string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: string | null
    changeReason?: string | null
    confidenceDelta?: Decimal | DecimalJsLike | number | string | null
    createdAt?: Date | string
  }

  export type ClassificationHistoryUpdateWithoutClassificationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClassificationHistoryUncheckedUpdateWithoutClassificationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ClassificationHistoryUncheckedUpdateManyWithoutClassificationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tenantId?: StringFieldUpdateOperationsInput | string
    changeType?: StringFieldUpdateOperationsInput | string
    previousValues?: NullableJsonNullValueInput | InputJsonValue
    newValues?: NullableJsonNullValueInput | InputJsonValue
    changedBy?: NullableStringFieldUpdateOperationsInput | string | null
    changeReason?: NullableStringFieldUpdateOperationsInput | string | null
    confidenceDelta?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use NamespaceCountOutputTypeDefaultArgs instead
     */
    export type NamespaceCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = NamespaceCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TaxonomyCountOutputTypeDefaultArgs instead
     */
    export type TaxonomyCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TaxonomyCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CategoryCountOutputTypeDefaultArgs instead
     */
    export type CategoryCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CategoryCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ClassificationCountOutputTypeDefaultArgs instead
     */
    export type ClassificationCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ClassificationCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use NamespaceDefaultArgs instead
     */
    export type NamespaceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = NamespaceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TaxonomyDefaultArgs instead
     */
    export type TaxonomyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TaxonomyDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CategoryDefaultArgs instead
     */
    export type CategoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CategoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ClassificationDefaultArgs instead
     */
    export type ClassificationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ClassificationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ClassificationHistoryDefaultArgs instead
     */
    export type ClassificationHistoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ClassificationHistoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CategoryUsageStatDefaultArgs instead
     */
    export type CategoryUsageStatArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CategoryUsageStatDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TaxonomyHealthMetricDefaultArgs instead
     */
    export type TaxonomyHealthMetricArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TaxonomyHealthMetricDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}
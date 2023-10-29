
/**
 * Client
**/

import * as runtime from './runtime/library';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Log
 * 
 */
export type Log = $Result.DefaultSelection<Prisma.$LogPayload>
/**
 * Model LoggedRequest
 * 
 */
export type LoggedRequest = $Result.DefaultSelection<Prisma.$LoggedRequestPayload>
/**
 * Model LoggedResponse
 * 
 */
export type LoggedResponse = $Result.DefaultSelection<Prisma.$LoggedResponsePayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Logs
 * const logs = await prisma.log.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  T extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof T ? T['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<T['log']> : never : never,
  ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Logs
   * const logs = await prisma.log.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<T, Prisma.PrismaClientOptions>);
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


  $extends: $Extensions.ExtendsHook<'extends', Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.log`: Exposes CRUD operations for the **Log** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Logs
    * const logs = await prisma.log.findMany()
    * ```
    */
  get log(): Prisma.LogDelegate<ExtArgs>;

  /**
   * `prisma.loggedRequest`: Exposes CRUD operations for the **LoggedRequest** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LoggedRequests
    * const loggedRequests = await prisma.loggedRequest.findMany()
    * ```
    */
  get loggedRequest(): Prisma.LoggedRequestDelegate<ExtArgs>;

  /**
   * `prisma.loggedResponse`: Exposes CRUD operations for the **LoggedResponse** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LoggedResponses
    * const loggedResponses = await prisma.loggedResponse.findMany()
    * ```
    */
  get loggedResponse(): Prisma.LoggedResponseDelegate<ExtArgs>;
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
   * Prisma Client JS version: 5.3.1
   * Query Engine version: 61e140623197a131c2a6189271ffee05a7aa9a59
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */

  /**
   * From https://github.com/sindresorhus/type-fest/
   * Matches a JSON object.
   * This type can be useful to enforce some input to be JSON-compatible or as a super-type to be extended from. 
   */
  export type JsonObject = {[Key in string]?: JsonValue}

  /**
   * From https://github.com/sindresorhus/type-fest/
   * Matches a JSON array.
   */
  export interface JsonArray extends Array<JsonValue> {}

  /**
   * From https://github.com/sindresorhus/type-fest/
   * Matches any valid JSON value.
   */
  export type JsonValue = string | number | boolean | JsonObject | JsonArray | null

  /**
   * Matches a JSON object.
   * Unlike `JsonObject`, this type allows undefined and read-only properties.
   */
  export type InputJsonObject = {readonly [Key in string]?: InputJsonValue | null}

  /**
   * Matches a JSON array.
   * Unlike `JsonArray`, readonly arrays are assignable to this type.
   */
  export interface InputJsonArray extends ReadonlyArray<InputJsonValue | null> {}

  /**
   * Matches any valid value that can be used as an input for operations like
   * create and update as the value of a JSON field. Unlike `JsonValue`, this
   * type allows read-only arrays and read-only object properties and disallows
   * `null` at the top level.
   *
   * `null` cannot be used as the value of a JSON field because its meaning
   * would be ambiguous. Use `Prisma.JsonNull` to store the JSON null value or
   * `Prisma.DbNull` to clear the JSON value and set the field to the database
   * NULL value instead.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-by-null-values
   */
  export type InputJsonValue = string | number | boolean | InputJsonObject | InputJsonArray | { toJSON(): unknown }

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
    Log: 'Log',
    LoggedRequest: 'LoggedRequest',
    LoggedResponse: 'LoggedResponse'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }


  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.Args}, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs']>
  }

  export type TypeMap<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    meta: {
      modelProps: 'log' | 'loggedRequest' | 'loggedResponse'
      txIsolationLevel: Prisma.TransactionIsolationLevel
    },
    model: {
      Log: {
        payload: Prisma.$LogPayload<ExtArgs>
        fields: Prisma.LogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LogFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LogFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>
          }
          findFirst: {
            args: Prisma.LogFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LogFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>
          }
          findMany: {
            args: Prisma.LogFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>[]
          }
          create: {
            args: Prisma.LogCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>
          }
          createMany: {
            args: Prisma.LogCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.LogDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>
          }
          update: {
            args: Prisma.LogUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>
          }
          deleteMany: {
            args: Prisma.LogDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.LogUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.LogUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LogPayload>
          }
          aggregate: {
            args: Prisma.LogAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateLog>
          }
          groupBy: {
            args: Prisma.LogGroupByArgs<ExtArgs>,
            result: $Utils.Optional<LogGroupByOutputType>[]
          }
          count: {
            args: Prisma.LogCountArgs<ExtArgs>,
            result: $Utils.Optional<LogCountAggregateOutputType> | number
          }
        }
      }
      LoggedRequest: {
        payload: Prisma.$LoggedRequestPayload<ExtArgs>
        fields: Prisma.LoggedRequestFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LoggedRequestFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LoggedRequestFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>
          }
          findFirst: {
            args: Prisma.LoggedRequestFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LoggedRequestFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>
          }
          findMany: {
            args: Prisma.LoggedRequestFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>[]
          }
          create: {
            args: Prisma.LoggedRequestCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>
          }
          createMany: {
            args: Prisma.LoggedRequestCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.LoggedRequestDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>
          }
          update: {
            args: Prisma.LoggedRequestUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>
          }
          deleteMany: {
            args: Prisma.LoggedRequestDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.LoggedRequestUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.LoggedRequestUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedRequestPayload>
          }
          aggregate: {
            args: Prisma.LoggedRequestAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateLoggedRequest>
          }
          groupBy: {
            args: Prisma.LoggedRequestGroupByArgs<ExtArgs>,
            result: $Utils.Optional<LoggedRequestGroupByOutputType>[]
          }
          count: {
            args: Prisma.LoggedRequestCountArgs<ExtArgs>,
            result: $Utils.Optional<LoggedRequestCountAggregateOutputType> | number
          }
        }
      }
      LoggedResponse: {
        payload: Prisma.$LoggedResponsePayload<ExtArgs>
        fields: Prisma.LoggedResponseFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LoggedResponseFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LoggedResponseFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>
          }
          findFirst: {
            args: Prisma.LoggedResponseFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LoggedResponseFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>
          }
          findMany: {
            args: Prisma.LoggedResponseFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>[]
          }
          create: {
            args: Prisma.LoggedResponseCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>
          }
          createMany: {
            args: Prisma.LoggedResponseCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.LoggedResponseDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>
          }
          update: {
            args: Prisma.LoggedResponseUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>
          }
          deleteMany: {
            args: Prisma.LoggedResponseDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.LoggedResponseUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.LoggedResponseUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$LoggedResponsePayload>
          }
          aggregate: {
            args: Prisma.LoggedResponseAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateLoggedResponse>
          }
          groupBy: {
            args: Prisma.LoggedResponseGroupByArgs<ExtArgs>,
            result: $Utils.Optional<LoggedResponseGroupByOutputType>[]
          }
          count: {
            args: Prisma.LoggedResponseCountArgs<ExtArgs>,
            result: $Utils.Optional<LoggedResponseCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<'define', Prisma.TypeMapCb, $Extensions.DefaultArgs>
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
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: Array<LogLevel | LogDefinition>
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
   * Count Type LoggedResponseCountOutputType
   */

  export type LoggedResponseCountOutputType = {
    Log: number
  }

  export type LoggedResponseCountOutputTypeSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    Log?: boolean | LoggedResponseCountOutputTypeCountLogArgs
  }

  // Custom InputTypes

  /**
   * LoggedResponseCountOutputType without action
   */
  export type LoggedResponseCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponseCountOutputType
     */
    select?: LoggedResponseCountOutputTypeSelect<ExtArgs> | null
  }


  /**
   * LoggedResponseCountOutputType without action
   */
  export type LoggedResponseCountOutputTypeCountLogArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: LogWhereInput
  }



  /**
   * Models
   */

  /**
   * Model Log
   */

  export type AggregateLog = {
    _count: LogCountAggregateOutputType | null
    _avg: LogAvgAggregateOutputType | null
    _sum: LogSumAggregateOutputType | null
    _min: LogMinAggregateOutputType | null
    _max: LogMaxAggregateOutputType | null
  }

  export type LogAvgAggregateOutputType = {
    id: number | null
    requestId: number | null
    responseId: number | null
  }

  export type LogSumAggregateOutputType = {
    id: number | null
    requestId: number | null
    responseId: number | null
  }

  export type LogMinAggregateOutputType = {
    id: number | null
    ip: string | null
    requestId: number | null
    responseId: number | null
    createdAT: Date | null
  }

  export type LogMaxAggregateOutputType = {
    id: number | null
    ip: string | null
    requestId: number | null
    responseId: number | null
    createdAT: Date | null
  }

  export type LogCountAggregateOutputType = {
    id: number
    ip: number
    requestId: number
    responseId: number
    createdAT: number
    _all: number
  }


  export type LogAvgAggregateInputType = {
    id?: true
    requestId?: true
    responseId?: true
  }

  export type LogSumAggregateInputType = {
    id?: true
    requestId?: true
    responseId?: true
  }

  export type LogMinAggregateInputType = {
    id?: true
    ip?: true
    requestId?: true
    responseId?: true
    createdAT?: true
  }

  export type LogMaxAggregateInputType = {
    id?: true
    ip?: true
    requestId?: true
    responseId?: true
    createdAT?: true
  }

  export type LogCountAggregateInputType = {
    id?: true
    ip?: true
    requestId?: true
    responseId?: true
    createdAT?: true
    _all?: true
  }

  export type LogAggregateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which Log to aggregate.
     */
    where?: LogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Logs to fetch.
     */
    orderBy?: LogOrderByWithRelationInput | LogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Logs
    **/
    _count?: true | LogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LogMaxAggregateInputType
  }

  export type GetLogAggregateType<T extends LogAggregateArgs> = {
        [P in keyof T & keyof AggregateLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLog[P]>
      : GetScalarType<T[P], AggregateLog[P]>
  }




  export type LogGroupByArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: LogWhereInput
    orderBy?: LogOrderByWithAggregationInput | LogOrderByWithAggregationInput[]
    by: LogScalarFieldEnum[] | LogScalarFieldEnum
    having?: LogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LogCountAggregateInputType | true
    _avg?: LogAvgAggregateInputType
    _sum?: LogSumAggregateInputType
    _min?: LogMinAggregateInputType
    _max?: LogMaxAggregateInputType
  }

  export type LogGroupByOutputType = {
    id: number
    ip: string
    requestId: number
    responseId: number
    createdAT: Date
    _count: LogCountAggregateOutputType | null
    _avg: LogAvgAggregateOutputType | null
    _sum: LogSumAggregateOutputType | null
    _min: LogMinAggregateOutputType | null
    _max: LogMaxAggregateOutputType | null
  }

  type GetLogGroupByPayload<T extends LogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LogGroupByOutputType[P]>
            : GetScalarType<T[P], LogGroupByOutputType[P]>
        }
      >
    >


  export type LogSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ip?: boolean
    requestId?: boolean
    responseId?: boolean
    createdAT?: boolean
    request?: boolean | LoggedRequestDefaultArgs<ExtArgs>
    response?: boolean | LoggedResponseDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["log"]>

  export type LogSelectScalar = {
    id?: boolean
    ip?: boolean
    requestId?: boolean
    responseId?: boolean
    createdAT?: boolean
  }

  export type LogInclude<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    request?: boolean | LoggedRequestDefaultArgs<ExtArgs>
    response?: boolean | LoggedResponseDefaultArgs<ExtArgs>
  }


  export type $LogPayload<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    name: "Log"
    objects: {
      request: Prisma.$LoggedRequestPayload<ExtArgs>
      response: Prisma.$LoggedResponsePayload<ExtArgs>
    }
    scalars: $Extensions.GetResult<{
      id: number
      ip: string
      requestId: number
      responseId: number
      createdAT: Date
    }, ExtArgs["result"]["log"]>
    composites: {}
  }


  type LogGetPayload<S extends boolean | null | undefined | LogDefaultArgs> = $Result.GetResult<Prisma.$LogPayload, S>

  type LogCountArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = 
    Omit<LogFindManyArgs, 'select' | 'include'> & {
      select?: LogCountAggregateInputType | true
    }

  export interface LogDelegate<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Log'], meta: { name: 'Log' } }
    /**
     * Find zero or one Log that matches the filter.
     * @param {LogFindUniqueArgs} args - Arguments to find a Log
     * @example
     * // Get one Log
     * const log = await prisma.log.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends LogFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, LogFindUniqueArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one Log that matches the filter or throw an error  with `error.code='P2025'` 
     *     if no matches were found.
     * @param {LogFindUniqueOrThrowArgs} args - Arguments to find a Log
     * @example
     * // Get one Log
     * const log = await prisma.log.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends LogFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, LogFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first Log that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogFindFirstArgs} args - Arguments to find a Log
     * @example
     * // Get one Log
     * const log = await prisma.log.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends LogFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, LogFindFirstArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first Log that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogFindFirstOrThrowArgs} args - Arguments to find a Log
     * @example
     * // Get one Log
     * const log = await prisma.log.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends LogFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, LogFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more Logs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogFindManyArgs=} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Logs
     * const logs = await prisma.log.findMany()
     * 
     * // Get first 10 Logs
     * const logs = await prisma.log.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const logWithIdOnly = await prisma.log.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends LogFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LogFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a Log.
     * @param {LogCreateArgs} args - Arguments to create a Log.
     * @example
     * // Create one Log
     * const Log = await prisma.log.create({
     *   data: {
     *     // ... data to create a Log
     *   }
     * })
     * 
    **/
    create<T extends LogCreateArgs<ExtArgs>>(
      args: SelectSubset<T, LogCreateArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many Logs.
     *     @param {LogCreateManyArgs} args - Arguments to create many Logs.
     *     @example
     *     // Create many Logs
     *     const log = await prisma.log.createMany({
     *       data: {
     *         // ... provide data here
     *       }
     *     })
     *     
    **/
    createMany<T extends LogCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LogCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Log.
     * @param {LogDeleteArgs} args - Arguments to delete one Log.
     * @example
     * // Delete one Log
     * const Log = await prisma.log.delete({
     *   where: {
     *     // ... filter to delete one Log
     *   }
     * })
     * 
    **/
    delete<T extends LogDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, LogDeleteArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one Log.
     * @param {LogUpdateArgs} args - Arguments to update one Log.
     * @example
     * // Update one Log
     * const log = await prisma.log.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends LogUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, LogUpdateArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more Logs.
     * @param {LogDeleteManyArgs} args - Arguments to filter Logs to delete.
     * @example
     * // Delete a few Logs
     * const { count } = await prisma.log.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends LogDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LogDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Logs
     * const log = await prisma.log.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends LogUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, LogUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Log.
     * @param {LogUpsertArgs} args - Arguments to update or create a Log.
     * @example
     * // Update or create a Log
     * const log = await prisma.log.upsert({
     *   create: {
     *     // ... data to create a Log
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Log we want to update
     *   }
     * })
    **/
    upsert<T extends LogUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, LogUpsertArgs<ExtArgs>>
    ): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of Logs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogCountArgs} args - Arguments to filter Logs to count.
     * @example
     * // Count the number of Logs
     * const count = await prisma.log.count({
     *   where: {
     *     // ... the filter for the Logs we want to count
     *   }
     * })
    **/
    count<T extends LogCountArgs>(
      args?: Subset<T, LogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Log.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LogAggregateArgs>(args: Subset<T, LogAggregateArgs>): Prisma.PrismaPromise<GetLogAggregateType<T>>

    /**
     * Group by Log.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LogGroupByArgs} args - Group by arguments.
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
      T extends LogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LogGroupByArgs['orderBy'] }
        : { orderBy?: LogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Log model
   */
  readonly fields: LogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Log.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LogClient<T, Null = never, ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    request<T extends LoggedRequestDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LoggedRequestDefaultArgs<ExtArgs>>): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    response<T extends LoggedResponseDefaultArgs<ExtArgs> = {}>(args?: Subset<T, LoggedResponseDefaultArgs<ExtArgs>>): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'findUniqueOrThrow'> | Null, Null, ExtArgs>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the Log model
   */ 
  interface LogFieldRefs {
    readonly id: FieldRef<"Log", 'Int'>
    readonly ip: FieldRef<"Log", 'String'>
    readonly requestId: FieldRef<"Log", 'Int'>
    readonly responseId: FieldRef<"Log", 'Int'>
    readonly createdAT: FieldRef<"Log", 'DateTime'>
  }
    

  // Custom InputTypes

  /**
   * Log findUnique
   */
  export type LogFindUniqueArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * Filter, which Log to fetch.
     */
    where: LogWhereUniqueInput
  }


  /**
   * Log findUniqueOrThrow
   */
  export type LogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * Filter, which Log to fetch.
     */
    where: LogWhereUniqueInput
  }


  /**
   * Log findFirst
   */
  export type LogFindFirstArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * Filter, which Log to fetch.
     */
    where?: LogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Logs to fetch.
     */
    orderBy?: LogOrderByWithRelationInput | LogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Logs.
     */
    cursor?: LogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Logs.
     */
    distinct?: LogScalarFieldEnum | LogScalarFieldEnum[]
  }


  /**
   * Log findFirstOrThrow
   */
  export type LogFindFirstOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * Filter, which Log to fetch.
     */
    where?: LogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Logs to fetch.
     */
    orderBy?: LogOrderByWithRelationInput | LogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Logs.
     */
    cursor?: LogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Logs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Logs.
     */
    distinct?: LogScalarFieldEnum | LogScalarFieldEnum[]
  }


  /**
   * Log findMany
   */
  export type LogFindManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * Filter, which Logs to fetch.
     */
    where?: LogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Logs to fetch.
     */
    orderBy?: LogOrderByWithRelationInput | LogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Logs.
     */
    cursor?: LogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Logs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Logs.
     */
    skip?: number
    distinct?: LogScalarFieldEnum | LogScalarFieldEnum[]
  }


  /**
   * Log create
   */
  export type LogCreateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * The data needed to create a Log.
     */
    data: XOR<LogCreateInput, LogUncheckedCreateInput>
  }


  /**
   * Log createMany
   */
  export type LogCreateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Logs.
     */
    data: LogCreateManyInput | LogCreateManyInput[]
    skipDuplicates?: boolean
  }


  /**
   * Log update
   */
  export type LogUpdateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * The data needed to update a Log.
     */
    data: XOR<LogUpdateInput, LogUncheckedUpdateInput>
    /**
     * Choose, which Log to update.
     */
    where: LogWhereUniqueInput
  }


  /**
   * Log updateMany
   */
  export type LogUpdateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Logs.
     */
    data: XOR<LogUpdateManyMutationInput, LogUncheckedUpdateManyInput>
    /**
     * Filter which Logs to update
     */
    where?: LogWhereInput
  }


  /**
   * Log upsert
   */
  export type LogUpsertArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * The filter to search for the Log to update in case it exists.
     */
    where: LogWhereUniqueInput
    /**
     * In case the Log found by the `where` argument doesn't exist, create a new Log with this data.
     */
    create: XOR<LogCreateInput, LogUncheckedCreateInput>
    /**
     * In case the Log was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LogUpdateInput, LogUncheckedUpdateInput>
  }


  /**
   * Log delete
   */
  export type LogDeleteArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    /**
     * Filter which Log to delete.
     */
    where: LogWhereUniqueInput
  }


  /**
   * Log deleteMany
   */
  export type LogDeleteManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which Logs to delete
     */
    where?: LogWhereInput
  }


  /**
   * Log without action
   */
  export type LogDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
  }



  /**
   * Model LoggedRequest
   */

  export type AggregateLoggedRequest = {
    _count: LoggedRequestCountAggregateOutputType | null
    _avg: LoggedRequestAvgAggregateOutputType | null
    _sum: LoggedRequestSumAggregateOutputType | null
    _min: LoggedRequestMinAggregateOutputType | null
    _max: LoggedRequestMaxAggregateOutputType | null
  }

  export type LoggedRequestAvgAggregateOutputType = {
    id: number | null
  }

  export type LoggedRequestSumAggregateOutputType = {
    id: number | null
  }

  export type LoggedRequestMinAggregateOutputType = {
    id: number | null
    ipAddress: string | null
    agent: string | null
    method: string | null
    url: string | null
    createdAT: Date | null
  }

  export type LoggedRequestMaxAggregateOutputType = {
    id: number | null
    ipAddress: string | null
    agent: string | null
    method: string | null
    url: string | null
    createdAT: Date | null
  }

  export type LoggedRequestCountAggregateOutputType = {
    id: number
    ipAddress: number
    agent: number
    method: number
    url: number
    queryParameters: number
    requestHeaders: number
    requestBody: number
    requestCookies: number
    createdAT: number
    _all: number
  }


  export type LoggedRequestAvgAggregateInputType = {
    id?: true
  }

  export type LoggedRequestSumAggregateInputType = {
    id?: true
  }

  export type LoggedRequestMinAggregateInputType = {
    id?: true
    ipAddress?: true
    agent?: true
    method?: true
    url?: true
    createdAT?: true
  }

  export type LoggedRequestMaxAggregateInputType = {
    id?: true
    ipAddress?: true
    agent?: true
    method?: true
    url?: true
    createdAT?: true
  }

  export type LoggedRequestCountAggregateInputType = {
    id?: true
    ipAddress?: true
    agent?: true
    method?: true
    url?: true
    queryParameters?: true
    requestHeaders?: true
    requestBody?: true
    requestCookies?: true
    createdAT?: true
    _all?: true
  }

  export type LoggedRequestAggregateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which LoggedRequest to aggregate.
     */
    where?: LoggedRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedRequests to fetch.
     */
    orderBy?: LoggedRequestOrderByWithRelationInput | LoggedRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LoggedRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LoggedRequests
    **/
    _count?: true | LoggedRequestCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LoggedRequestAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LoggedRequestSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LoggedRequestMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LoggedRequestMaxAggregateInputType
  }

  export type GetLoggedRequestAggregateType<T extends LoggedRequestAggregateArgs> = {
        [P in keyof T & keyof AggregateLoggedRequest]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLoggedRequest[P]>
      : GetScalarType<T[P], AggregateLoggedRequest[P]>
  }




  export type LoggedRequestGroupByArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: LoggedRequestWhereInput
    orderBy?: LoggedRequestOrderByWithAggregationInput | LoggedRequestOrderByWithAggregationInput[]
    by: LoggedRequestScalarFieldEnum[] | LoggedRequestScalarFieldEnum
    having?: LoggedRequestScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LoggedRequestCountAggregateInputType | true
    _avg?: LoggedRequestAvgAggregateInputType
    _sum?: LoggedRequestSumAggregateInputType
    _min?: LoggedRequestMinAggregateInputType
    _max?: LoggedRequestMaxAggregateInputType
  }

  export type LoggedRequestGroupByOutputType = {
    id: number
    ipAddress: string
    agent: string
    method: string
    url: string
    queryParameters: JsonValue | null
    requestHeaders: JsonValue | null
    requestBody: JsonValue | null
    requestCookies: JsonValue | null
    createdAT: Date
    _count: LoggedRequestCountAggregateOutputType | null
    _avg: LoggedRequestAvgAggregateOutputType | null
    _sum: LoggedRequestSumAggregateOutputType | null
    _min: LoggedRequestMinAggregateOutputType | null
    _max: LoggedRequestMaxAggregateOutputType | null
  }

  type GetLoggedRequestGroupByPayload<T extends LoggedRequestGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LoggedRequestGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LoggedRequestGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LoggedRequestGroupByOutputType[P]>
            : GetScalarType<T[P], LoggedRequestGroupByOutputType[P]>
        }
      >
    >


  export type LoggedRequestSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ipAddress?: boolean
    agent?: boolean
    method?: boolean
    url?: boolean
    queryParameters?: boolean
    requestHeaders?: boolean
    requestBody?: boolean
    requestCookies?: boolean
    createdAT?: boolean
    Log?: boolean | LoggedRequest$LogArgs<ExtArgs>
  }, ExtArgs["result"]["loggedRequest"]>

  export type LoggedRequestSelectScalar = {
    id?: boolean
    ipAddress?: boolean
    agent?: boolean
    method?: boolean
    url?: boolean
    queryParameters?: boolean
    requestHeaders?: boolean
    requestBody?: boolean
    requestCookies?: boolean
    createdAT?: boolean
  }

  export type LoggedRequestInclude<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    Log?: boolean | LoggedRequest$LogArgs<ExtArgs>
  }


  export type $LoggedRequestPayload<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    name: "LoggedRequest"
    objects: {
      Log: Prisma.$LogPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetResult<{
      id: number
      ipAddress: string
      agent: string
      method: string
      url: string
      queryParameters: Prisma.JsonValue | null
      requestHeaders: Prisma.JsonValue | null
      requestBody: Prisma.JsonValue | null
      requestCookies: Prisma.JsonValue | null
      createdAT: Date
    }, ExtArgs["result"]["loggedRequest"]>
    composites: {}
  }


  type LoggedRequestGetPayload<S extends boolean | null | undefined | LoggedRequestDefaultArgs> = $Result.GetResult<Prisma.$LoggedRequestPayload, S>

  type LoggedRequestCountArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = 
    Omit<LoggedRequestFindManyArgs, 'select' | 'include'> & {
      select?: LoggedRequestCountAggregateInputType | true
    }

  export interface LoggedRequestDelegate<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LoggedRequest'], meta: { name: 'LoggedRequest' } }
    /**
     * Find zero or one LoggedRequest that matches the filter.
     * @param {LoggedRequestFindUniqueArgs} args - Arguments to find a LoggedRequest
     * @example
     * // Get one LoggedRequest
     * const loggedRequest = await prisma.loggedRequest.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends LoggedRequestFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedRequestFindUniqueArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one LoggedRequest that matches the filter or throw an error  with `error.code='P2025'` 
     *     if no matches were found.
     * @param {LoggedRequestFindUniqueOrThrowArgs} args - Arguments to find a LoggedRequest
     * @example
     * // Get one LoggedRequest
     * const loggedRequest = await prisma.loggedRequest.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends LoggedRequestFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedRequestFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first LoggedRequest that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestFindFirstArgs} args - Arguments to find a LoggedRequest
     * @example
     * // Get one LoggedRequest
     * const loggedRequest = await prisma.loggedRequest.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends LoggedRequestFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedRequestFindFirstArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first LoggedRequest that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestFindFirstOrThrowArgs} args - Arguments to find a LoggedRequest
     * @example
     * // Get one LoggedRequest
     * const loggedRequest = await prisma.loggedRequest.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends LoggedRequestFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedRequestFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more LoggedRequests that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestFindManyArgs=} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LoggedRequests
     * const loggedRequests = await prisma.loggedRequest.findMany()
     * 
     * // Get first 10 LoggedRequests
     * const loggedRequests = await prisma.loggedRequest.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const loggedRequestWithIdOnly = await prisma.loggedRequest.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends LoggedRequestFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedRequestFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a LoggedRequest.
     * @param {LoggedRequestCreateArgs} args - Arguments to create a LoggedRequest.
     * @example
     * // Create one LoggedRequest
     * const LoggedRequest = await prisma.loggedRequest.create({
     *   data: {
     *     // ... data to create a LoggedRequest
     *   }
     * })
     * 
    **/
    create<T extends LoggedRequestCreateArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedRequestCreateArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many LoggedRequests.
     *     @param {LoggedRequestCreateManyArgs} args - Arguments to create many LoggedRequests.
     *     @example
     *     // Create many LoggedRequests
     *     const loggedRequest = await prisma.loggedRequest.createMany({
     *       data: {
     *         // ... provide data here
     *       }
     *     })
     *     
    **/
    createMany<T extends LoggedRequestCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedRequestCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a LoggedRequest.
     * @param {LoggedRequestDeleteArgs} args - Arguments to delete one LoggedRequest.
     * @example
     * // Delete one LoggedRequest
     * const LoggedRequest = await prisma.loggedRequest.delete({
     *   where: {
     *     // ... filter to delete one LoggedRequest
     *   }
     * })
     * 
    **/
    delete<T extends LoggedRequestDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedRequestDeleteArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one LoggedRequest.
     * @param {LoggedRequestUpdateArgs} args - Arguments to update one LoggedRequest.
     * @example
     * // Update one LoggedRequest
     * const loggedRequest = await prisma.loggedRequest.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends LoggedRequestUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedRequestUpdateArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more LoggedRequests.
     * @param {LoggedRequestDeleteManyArgs} args - Arguments to filter LoggedRequests to delete.
     * @example
     * // Delete a few LoggedRequests
     * const { count } = await prisma.loggedRequest.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends LoggedRequestDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedRequestDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LoggedRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LoggedRequests
     * const loggedRequest = await prisma.loggedRequest.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends LoggedRequestUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedRequestUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LoggedRequest.
     * @param {LoggedRequestUpsertArgs} args - Arguments to update or create a LoggedRequest.
     * @example
     * // Update or create a LoggedRequest
     * const loggedRequest = await prisma.loggedRequest.upsert({
     *   create: {
     *     // ... data to create a LoggedRequest
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LoggedRequest we want to update
     *   }
     * })
    **/
    upsert<T extends LoggedRequestUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedRequestUpsertArgs<ExtArgs>>
    ): Prisma__LoggedRequestClient<$Result.GetResult<Prisma.$LoggedRequestPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of LoggedRequests.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestCountArgs} args - Arguments to filter LoggedRequests to count.
     * @example
     * // Count the number of LoggedRequests
     * const count = await prisma.loggedRequest.count({
     *   where: {
     *     // ... the filter for the LoggedRequests we want to count
     *   }
     * })
    **/
    count<T extends LoggedRequestCountArgs>(
      args?: Subset<T, LoggedRequestCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LoggedRequestCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LoggedRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LoggedRequestAggregateArgs>(args: Subset<T, LoggedRequestAggregateArgs>): Prisma.PrismaPromise<GetLoggedRequestAggregateType<T>>

    /**
     * Group by LoggedRequest.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedRequestGroupByArgs} args - Group by arguments.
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
      T extends LoggedRequestGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LoggedRequestGroupByArgs['orderBy'] }
        : { orderBy?: LoggedRequestGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LoggedRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLoggedRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LoggedRequest model
   */
  readonly fields: LoggedRequestFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LoggedRequest.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LoggedRequestClient<T, Null = never, ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    Log<T extends LoggedRequest$LogArgs<ExtArgs> = {}>(args?: Subset<T, LoggedRequest$LogArgs<ExtArgs>>): Prisma__LogClient<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findUniqueOrThrow'> | null, null, ExtArgs>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the LoggedRequest model
   */ 
  interface LoggedRequestFieldRefs {
    readonly id: FieldRef<"LoggedRequest", 'Int'>
    readonly ipAddress: FieldRef<"LoggedRequest", 'String'>
    readonly agent: FieldRef<"LoggedRequest", 'String'>
    readonly method: FieldRef<"LoggedRequest", 'String'>
    readonly url: FieldRef<"LoggedRequest", 'String'>
    readonly queryParameters: FieldRef<"LoggedRequest", 'Json'>
    readonly requestHeaders: FieldRef<"LoggedRequest", 'Json'>
    readonly requestBody: FieldRef<"LoggedRequest", 'Json'>
    readonly requestCookies: FieldRef<"LoggedRequest", 'Json'>
    readonly createdAT: FieldRef<"LoggedRequest", 'DateTime'>
  }
    

  // Custom InputTypes

  /**
   * LoggedRequest findUnique
   */
  export type LoggedRequestFindUniqueArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * Filter, which LoggedRequest to fetch.
     */
    where: LoggedRequestWhereUniqueInput
  }


  /**
   * LoggedRequest findUniqueOrThrow
   */
  export type LoggedRequestFindUniqueOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * Filter, which LoggedRequest to fetch.
     */
    where: LoggedRequestWhereUniqueInput
  }


  /**
   * LoggedRequest findFirst
   */
  export type LoggedRequestFindFirstArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * Filter, which LoggedRequest to fetch.
     */
    where?: LoggedRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedRequests to fetch.
     */
    orderBy?: LoggedRequestOrderByWithRelationInput | LoggedRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LoggedRequests.
     */
    cursor?: LoggedRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LoggedRequests.
     */
    distinct?: LoggedRequestScalarFieldEnum | LoggedRequestScalarFieldEnum[]
  }


  /**
   * LoggedRequest findFirstOrThrow
   */
  export type LoggedRequestFindFirstOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * Filter, which LoggedRequest to fetch.
     */
    where?: LoggedRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedRequests to fetch.
     */
    orderBy?: LoggedRequestOrderByWithRelationInput | LoggedRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LoggedRequests.
     */
    cursor?: LoggedRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedRequests.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LoggedRequests.
     */
    distinct?: LoggedRequestScalarFieldEnum | LoggedRequestScalarFieldEnum[]
  }


  /**
   * LoggedRequest findMany
   */
  export type LoggedRequestFindManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * Filter, which LoggedRequests to fetch.
     */
    where?: LoggedRequestWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedRequests to fetch.
     */
    orderBy?: LoggedRequestOrderByWithRelationInput | LoggedRequestOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LoggedRequests.
     */
    cursor?: LoggedRequestWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedRequests from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedRequests.
     */
    skip?: number
    distinct?: LoggedRequestScalarFieldEnum | LoggedRequestScalarFieldEnum[]
  }


  /**
   * LoggedRequest create
   */
  export type LoggedRequestCreateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * The data needed to create a LoggedRequest.
     */
    data?: XOR<LoggedRequestCreateInput, LoggedRequestUncheckedCreateInput>
  }


  /**
   * LoggedRequest createMany
   */
  export type LoggedRequestCreateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LoggedRequests.
     */
    data: LoggedRequestCreateManyInput | LoggedRequestCreateManyInput[]
    skipDuplicates?: boolean
  }


  /**
   * LoggedRequest update
   */
  export type LoggedRequestUpdateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * The data needed to update a LoggedRequest.
     */
    data: XOR<LoggedRequestUpdateInput, LoggedRequestUncheckedUpdateInput>
    /**
     * Choose, which LoggedRequest to update.
     */
    where: LoggedRequestWhereUniqueInput
  }


  /**
   * LoggedRequest updateMany
   */
  export type LoggedRequestUpdateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LoggedRequests.
     */
    data: XOR<LoggedRequestUpdateManyMutationInput, LoggedRequestUncheckedUpdateManyInput>
    /**
     * Filter which LoggedRequests to update
     */
    where?: LoggedRequestWhereInput
  }


  /**
   * LoggedRequest upsert
   */
  export type LoggedRequestUpsertArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * The filter to search for the LoggedRequest to update in case it exists.
     */
    where: LoggedRequestWhereUniqueInput
    /**
     * In case the LoggedRequest found by the `where` argument doesn't exist, create a new LoggedRequest with this data.
     */
    create: XOR<LoggedRequestCreateInput, LoggedRequestUncheckedCreateInput>
    /**
     * In case the LoggedRequest was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LoggedRequestUpdateInput, LoggedRequestUncheckedUpdateInput>
  }


  /**
   * LoggedRequest delete
   */
  export type LoggedRequestDeleteArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
    /**
     * Filter which LoggedRequest to delete.
     */
    where: LoggedRequestWhereUniqueInput
  }


  /**
   * LoggedRequest deleteMany
   */
  export type LoggedRequestDeleteManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which LoggedRequests to delete
     */
    where?: LoggedRequestWhereInput
  }


  /**
   * LoggedRequest.Log
   */
  export type LoggedRequest$LogArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    where?: LogWhereInput
  }


  /**
   * LoggedRequest without action
   */
  export type LoggedRequestDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedRequest
     */
    select?: LoggedRequestSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedRequestInclude<ExtArgs> | null
  }



  /**
   * Model LoggedResponse
   */

  export type AggregateLoggedResponse = {
    _count: LoggedResponseCountAggregateOutputType | null
    _avg: LoggedResponseAvgAggregateOutputType | null
    _sum: LoggedResponseSumAggregateOutputType | null
    _min: LoggedResponseMinAggregateOutputType | null
    _max: LoggedResponseMaxAggregateOutputType | null
  }

  export type LoggedResponseAvgAggregateOutputType = {
    id: number | null
    responseStatusCode: number | null
    responseTime: number | null
  }

  export type LoggedResponseSumAggregateOutputType = {
    id: number | null
    responseStatusCode: number | null
    responseTime: number | null
  }

  export type LoggedResponseMinAggregateOutputType = {
    id: number | null
    responseStatusCode: number | null
    responseTime: number | null
    createdAT: Date | null
  }

  export type LoggedResponseMaxAggregateOutputType = {
    id: number | null
    responseStatusCode: number | null
    responseTime: number | null
    createdAT: Date | null
  }

  export type LoggedResponseCountAggregateOutputType = {
    id: number
    responseStatusCode: number
    responseHeaders: number
    responseBody: number
    responseTime: number
    createdAT: number
    _all: number
  }


  export type LoggedResponseAvgAggregateInputType = {
    id?: true
    responseStatusCode?: true
    responseTime?: true
  }

  export type LoggedResponseSumAggregateInputType = {
    id?: true
    responseStatusCode?: true
    responseTime?: true
  }

  export type LoggedResponseMinAggregateInputType = {
    id?: true
    responseStatusCode?: true
    responseTime?: true
    createdAT?: true
  }

  export type LoggedResponseMaxAggregateInputType = {
    id?: true
    responseStatusCode?: true
    responseTime?: true
    createdAT?: true
  }

  export type LoggedResponseCountAggregateInputType = {
    id?: true
    responseStatusCode?: true
    responseHeaders?: true
    responseBody?: true
    responseTime?: true
    createdAT?: true
    _all?: true
  }

  export type LoggedResponseAggregateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which LoggedResponse to aggregate.
     */
    where?: LoggedResponseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedResponses to fetch.
     */
    orderBy?: LoggedResponseOrderByWithRelationInput | LoggedResponseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LoggedResponseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedResponses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedResponses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LoggedResponses
    **/
    _count?: true | LoggedResponseCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LoggedResponseAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LoggedResponseSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LoggedResponseMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LoggedResponseMaxAggregateInputType
  }

  export type GetLoggedResponseAggregateType<T extends LoggedResponseAggregateArgs> = {
        [P in keyof T & keyof AggregateLoggedResponse]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLoggedResponse[P]>
      : GetScalarType<T[P], AggregateLoggedResponse[P]>
  }




  export type LoggedResponseGroupByArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: LoggedResponseWhereInput
    orderBy?: LoggedResponseOrderByWithAggregationInput | LoggedResponseOrderByWithAggregationInput[]
    by: LoggedResponseScalarFieldEnum[] | LoggedResponseScalarFieldEnum
    having?: LoggedResponseScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LoggedResponseCountAggregateInputType | true
    _avg?: LoggedResponseAvgAggregateInputType
    _sum?: LoggedResponseSumAggregateInputType
    _min?: LoggedResponseMinAggregateInputType
    _max?: LoggedResponseMaxAggregateInputType
  }

  export type LoggedResponseGroupByOutputType = {
    id: number
    responseStatusCode: number
    responseHeaders: JsonValue | null
    responseBody: JsonValue | null
    responseTime: number
    createdAT: Date
    _count: LoggedResponseCountAggregateOutputType | null
    _avg: LoggedResponseAvgAggregateOutputType | null
    _sum: LoggedResponseSumAggregateOutputType | null
    _min: LoggedResponseMinAggregateOutputType | null
    _max: LoggedResponseMaxAggregateOutputType | null
  }

  type GetLoggedResponseGroupByPayload<T extends LoggedResponseGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LoggedResponseGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LoggedResponseGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LoggedResponseGroupByOutputType[P]>
            : GetScalarType<T[P], LoggedResponseGroupByOutputType[P]>
        }
      >
    >


  export type LoggedResponseSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    responseStatusCode?: boolean
    responseHeaders?: boolean
    responseBody?: boolean
    responseTime?: boolean
    createdAT?: boolean
    Log?: boolean | LoggedResponse$LogArgs<ExtArgs>
    _count?: boolean | LoggedResponseCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["loggedResponse"]>

  export type LoggedResponseSelectScalar = {
    id?: boolean
    responseStatusCode?: boolean
    responseHeaders?: boolean
    responseBody?: boolean
    responseTime?: boolean
    createdAT?: boolean
  }

  export type LoggedResponseInclude<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    Log?: boolean | LoggedResponse$LogArgs<ExtArgs>
    _count?: boolean | LoggedResponseCountOutputTypeDefaultArgs<ExtArgs>
  }


  export type $LoggedResponsePayload<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    name: "LoggedResponse"
    objects: {
      Log: Prisma.$LogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetResult<{
      id: number
      responseStatusCode: number
      responseHeaders: Prisma.JsonValue | null
      responseBody: Prisma.JsonValue | null
      responseTime: number
      createdAT: Date
    }, ExtArgs["result"]["loggedResponse"]>
    composites: {}
  }


  type LoggedResponseGetPayload<S extends boolean | null | undefined | LoggedResponseDefaultArgs> = $Result.GetResult<Prisma.$LoggedResponsePayload, S>

  type LoggedResponseCountArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = 
    Omit<LoggedResponseFindManyArgs, 'select' | 'include'> & {
      select?: LoggedResponseCountAggregateInputType | true
    }

  export interface LoggedResponseDelegate<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LoggedResponse'], meta: { name: 'LoggedResponse' } }
    /**
     * Find zero or one LoggedResponse that matches the filter.
     * @param {LoggedResponseFindUniqueArgs} args - Arguments to find a LoggedResponse
     * @example
     * // Get one LoggedResponse
     * const loggedResponse = await prisma.loggedResponse.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends LoggedResponseFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedResponseFindUniqueArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one LoggedResponse that matches the filter or throw an error  with `error.code='P2025'` 
     *     if no matches were found.
     * @param {LoggedResponseFindUniqueOrThrowArgs} args - Arguments to find a LoggedResponse
     * @example
     * // Get one LoggedResponse
     * const loggedResponse = await prisma.loggedResponse.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends LoggedResponseFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedResponseFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first LoggedResponse that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseFindFirstArgs} args - Arguments to find a LoggedResponse
     * @example
     * // Get one LoggedResponse
     * const loggedResponse = await prisma.loggedResponse.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends LoggedResponseFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedResponseFindFirstArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first LoggedResponse that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseFindFirstOrThrowArgs} args - Arguments to find a LoggedResponse
     * @example
     * // Get one LoggedResponse
     * const loggedResponse = await prisma.loggedResponse.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends LoggedResponseFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedResponseFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more LoggedResponses that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseFindManyArgs=} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LoggedResponses
     * const loggedResponses = await prisma.loggedResponse.findMany()
     * 
     * // Get first 10 LoggedResponses
     * const loggedResponses = await prisma.loggedResponse.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const loggedResponseWithIdOnly = await prisma.loggedResponse.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends LoggedResponseFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedResponseFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a LoggedResponse.
     * @param {LoggedResponseCreateArgs} args - Arguments to create a LoggedResponse.
     * @example
     * // Create one LoggedResponse
     * const LoggedResponse = await prisma.loggedResponse.create({
     *   data: {
     *     // ... data to create a LoggedResponse
     *   }
     * })
     * 
    **/
    create<T extends LoggedResponseCreateArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedResponseCreateArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many LoggedResponses.
     *     @param {LoggedResponseCreateManyArgs} args - Arguments to create many LoggedResponses.
     *     @example
     *     // Create many LoggedResponses
     *     const loggedResponse = await prisma.loggedResponse.createMany({
     *       data: {
     *         // ... provide data here
     *       }
     *     })
     *     
    **/
    createMany<T extends LoggedResponseCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedResponseCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a LoggedResponse.
     * @param {LoggedResponseDeleteArgs} args - Arguments to delete one LoggedResponse.
     * @example
     * // Delete one LoggedResponse
     * const LoggedResponse = await prisma.loggedResponse.delete({
     *   where: {
     *     // ... filter to delete one LoggedResponse
     *   }
     * })
     * 
    **/
    delete<T extends LoggedResponseDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedResponseDeleteArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one LoggedResponse.
     * @param {LoggedResponseUpdateArgs} args - Arguments to update one LoggedResponse.
     * @example
     * // Update one LoggedResponse
     * const loggedResponse = await prisma.loggedResponse.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends LoggedResponseUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedResponseUpdateArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more LoggedResponses.
     * @param {LoggedResponseDeleteManyArgs} args - Arguments to filter LoggedResponses to delete.
     * @example
     * // Delete a few LoggedResponses
     * const { count } = await prisma.loggedResponse.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends LoggedResponseDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, LoggedResponseDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LoggedResponses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LoggedResponses
     * const loggedResponse = await prisma.loggedResponse.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends LoggedResponseUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedResponseUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LoggedResponse.
     * @param {LoggedResponseUpsertArgs} args - Arguments to update or create a LoggedResponse.
     * @example
     * // Update or create a LoggedResponse
     * const loggedResponse = await prisma.loggedResponse.upsert({
     *   create: {
     *     // ... data to create a LoggedResponse
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LoggedResponse we want to update
     *   }
     * })
    **/
    upsert<T extends LoggedResponseUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, LoggedResponseUpsertArgs<ExtArgs>>
    ): Prisma__LoggedResponseClient<$Result.GetResult<Prisma.$LoggedResponsePayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of LoggedResponses.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseCountArgs} args - Arguments to filter LoggedResponses to count.
     * @example
     * // Count the number of LoggedResponses
     * const count = await prisma.loggedResponse.count({
     *   where: {
     *     // ... the filter for the LoggedResponses we want to count
     *   }
     * })
    **/
    count<T extends LoggedResponseCountArgs>(
      args?: Subset<T, LoggedResponseCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LoggedResponseCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LoggedResponse.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends LoggedResponseAggregateArgs>(args: Subset<T, LoggedResponseAggregateArgs>): Prisma.PrismaPromise<GetLoggedResponseAggregateType<T>>

    /**
     * Group by LoggedResponse.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LoggedResponseGroupByArgs} args - Group by arguments.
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
      T extends LoggedResponseGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LoggedResponseGroupByArgs['orderBy'] }
        : { orderBy?: LoggedResponseGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, LoggedResponseGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLoggedResponseGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LoggedResponse model
   */
  readonly fields: LoggedResponseFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LoggedResponse.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LoggedResponseClient<T, Null = never, ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    Log<T extends LoggedResponse$LogArgs<ExtArgs> = {}>(args?: Subset<T, LoggedResponse$LogArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LogPayload<ExtArgs>, T, 'findMany'> | Null>;

    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }



  /**
   * Fields of the LoggedResponse model
   */ 
  interface LoggedResponseFieldRefs {
    readonly id: FieldRef<"LoggedResponse", 'Int'>
    readonly responseStatusCode: FieldRef<"LoggedResponse", 'Int'>
    readonly responseHeaders: FieldRef<"LoggedResponse", 'Json'>
    readonly responseBody: FieldRef<"LoggedResponse", 'Json'>
    readonly responseTime: FieldRef<"LoggedResponse", 'Int'>
    readonly createdAT: FieldRef<"LoggedResponse", 'DateTime'>
  }
    

  // Custom InputTypes

  /**
   * LoggedResponse findUnique
   */
  export type LoggedResponseFindUniqueArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * Filter, which LoggedResponse to fetch.
     */
    where: LoggedResponseWhereUniqueInput
  }


  /**
   * LoggedResponse findUniqueOrThrow
   */
  export type LoggedResponseFindUniqueOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * Filter, which LoggedResponse to fetch.
     */
    where: LoggedResponseWhereUniqueInput
  }


  /**
   * LoggedResponse findFirst
   */
  export type LoggedResponseFindFirstArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * Filter, which LoggedResponse to fetch.
     */
    where?: LoggedResponseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedResponses to fetch.
     */
    orderBy?: LoggedResponseOrderByWithRelationInput | LoggedResponseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LoggedResponses.
     */
    cursor?: LoggedResponseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedResponses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedResponses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LoggedResponses.
     */
    distinct?: LoggedResponseScalarFieldEnum | LoggedResponseScalarFieldEnum[]
  }


  /**
   * LoggedResponse findFirstOrThrow
   */
  export type LoggedResponseFindFirstOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * Filter, which LoggedResponse to fetch.
     */
    where?: LoggedResponseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedResponses to fetch.
     */
    orderBy?: LoggedResponseOrderByWithRelationInput | LoggedResponseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LoggedResponses.
     */
    cursor?: LoggedResponseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedResponses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedResponses.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LoggedResponses.
     */
    distinct?: LoggedResponseScalarFieldEnum | LoggedResponseScalarFieldEnum[]
  }


  /**
   * LoggedResponse findMany
   */
  export type LoggedResponseFindManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * Filter, which LoggedResponses to fetch.
     */
    where?: LoggedResponseWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LoggedResponses to fetch.
     */
    orderBy?: LoggedResponseOrderByWithRelationInput | LoggedResponseOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LoggedResponses.
     */
    cursor?: LoggedResponseWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LoggedResponses from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LoggedResponses.
     */
    skip?: number
    distinct?: LoggedResponseScalarFieldEnum | LoggedResponseScalarFieldEnum[]
  }


  /**
   * LoggedResponse create
   */
  export type LoggedResponseCreateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * The data needed to create a LoggedResponse.
     */
    data?: XOR<LoggedResponseCreateInput, LoggedResponseUncheckedCreateInput>
  }


  /**
   * LoggedResponse createMany
   */
  export type LoggedResponseCreateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LoggedResponses.
     */
    data: LoggedResponseCreateManyInput | LoggedResponseCreateManyInput[]
    skipDuplicates?: boolean
  }


  /**
   * LoggedResponse update
   */
  export type LoggedResponseUpdateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * The data needed to update a LoggedResponse.
     */
    data: XOR<LoggedResponseUpdateInput, LoggedResponseUncheckedUpdateInput>
    /**
     * Choose, which LoggedResponse to update.
     */
    where: LoggedResponseWhereUniqueInput
  }


  /**
   * LoggedResponse updateMany
   */
  export type LoggedResponseUpdateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LoggedResponses.
     */
    data: XOR<LoggedResponseUpdateManyMutationInput, LoggedResponseUncheckedUpdateManyInput>
    /**
     * Filter which LoggedResponses to update
     */
    where?: LoggedResponseWhereInput
  }


  /**
   * LoggedResponse upsert
   */
  export type LoggedResponseUpsertArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * The filter to search for the LoggedResponse to update in case it exists.
     */
    where: LoggedResponseWhereUniqueInput
    /**
     * In case the LoggedResponse found by the `where` argument doesn't exist, create a new LoggedResponse with this data.
     */
    create: XOR<LoggedResponseCreateInput, LoggedResponseUncheckedCreateInput>
    /**
     * In case the LoggedResponse was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LoggedResponseUpdateInput, LoggedResponseUncheckedUpdateInput>
  }


  /**
   * LoggedResponse delete
   */
  export type LoggedResponseDeleteArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
    /**
     * Filter which LoggedResponse to delete.
     */
    where: LoggedResponseWhereUniqueInput
  }


  /**
   * LoggedResponse deleteMany
   */
  export type LoggedResponseDeleteManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which LoggedResponses to delete
     */
    where?: LoggedResponseWhereInput
  }


  /**
   * LoggedResponse.Log
   */
  export type LoggedResponse$LogArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Log
     */
    select?: LogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LogInclude<ExtArgs> | null
    where?: LogWhereInput
    orderBy?: LogOrderByWithRelationInput | LogOrderByWithRelationInput[]
    cursor?: LogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: LogScalarFieldEnum | LogScalarFieldEnum[]
  }


  /**
   * LoggedResponse without action
   */
  export type LoggedResponseDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LoggedResponse
     */
    select?: LoggedResponseSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: LoggedResponseInclude<ExtArgs> | null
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


  export const LogScalarFieldEnum: {
    id: 'id',
    ip: 'ip',
    requestId: 'requestId',
    responseId: 'responseId',
    createdAT: 'createdAT'
  };

  export type LogScalarFieldEnum = (typeof LogScalarFieldEnum)[keyof typeof LogScalarFieldEnum]


  export const LoggedRequestScalarFieldEnum: {
    id: 'id',
    ipAddress: 'ipAddress',
    agent: 'agent',
    method: 'method',
    url: 'url',
    queryParameters: 'queryParameters',
    requestHeaders: 'requestHeaders',
    requestBody: 'requestBody',
    requestCookies: 'requestCookies',
    createdAT: 'createdAT'
  };

  export type LoggedRequestScalarFieldEnum = (typeof LoggedRequestScalarFieldEnum)[keyof typeof LoggedRequestScalarFieldEnum]


  export const LoggedResponseScalarFieldEnum: {
    id: 'id',
    responseStatusCode: 'responseStatusCode',
    responseHeaders: 'responseHeaders',
    responseBody: 'responseBody',
    responseTime: 'responseTime',
    createdAT: 'createdAT'
  };

  export type LoggedResponseScalarFieldEnum = (typeof LoggedResponseScalarFieldEnum)[keyof typeof LoggedResponseScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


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
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type LogWhereInput = {
    AND?: LogWhereInput | LogWhereInput[]
    OR?: LogWhereInput[]
    NOT?: LogWhereInput | LogWhereInput[]
    id?: IntFilter<"Log"> | number
    ip?: StringFilter<"Log"> | string
    requestId?: IntFilter<"Log"> | number
    responseId?: IntFilter<"Log"> | number
    createdAT?: DateTimeFilter<"Log"> | Date | string
    request?: XOR<LoggedRequestRelationFilter, LoggedRequestWhereInput>
    response?: XOR<LoggedResponseRelationFilter, LoggedResponseWhereInput>
  }

  export type LogOrderByWithRelationInput = {
    id?: SortOrder
    ip?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
    createdAT?: SortOrder
    request?: LoggedRequestOrderByWithRelationInput
    response?: LoggedResponseOrderByWithRelationInput
  }

  export type LogWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    requestId?: number
    responseId?: number
    AND?: LogWhereInput | LogWhereInput[]
    OR?: LogWhereInput[]
    NOT?: LogWhereInput | LogWhereInput[]
    ip?: StringFilter<"Log"> | string
    createdAT?: DateTimeFilter<"Log"> | Date | string
    request?: XOR<LoggedRequestRelationFilter, LoggedRequestWhereInput>
    response?: XOR<LoggedResponseRelationFilter, LoggedResponseWhereInput>
  }, "id" | "requestId" | "responseId">

  export type LogOrderByWithAggregationInput = {
    id?: SortOrder
    ip?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
    createdAT?: SortOrder
    _count?: LogCountOrderByAggregateInput
    _avg?: LogAvgOrderByAggregateInput
    _max?: LogMaxOrderByAggregateInput
    _min?: LogMinOrderByAggregateInput
    _sum?: LogSumOrderByAggregateInput
  }

  export type LogScalarWhereWithAggregatesInput = {
    AND?: LogScalarWhereWithAggregatesInput | LogScalarWhereWithAggregatesInput[]
    OR?: LogScalarWhereWithAggregatesInput[]
    NOT?: LogScalarWhereWithAggregatesInput | LogScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Log"> | number
    ip?: StringWithAggregatesFilter<"Log"> | string
    requestId?: IntWithAggregatesFilter<"Log"> | number
    responseId?: IntWithAggregatesFilter<"Log"> | number
    createdAT?: DateTimeWithAggregatesFilter<"Log"> | Date | string
  }

  export type LoggedRequestWhereInput = {
    AND?: LoggedRequestWhereInput | LoggedRequestWhereInput[]
    OR?: LoggedRequestWhereInput[]
    NOT?: LoggedRequestWhereInput | LoggedRequestWhereInput[]
    id?: IntFilter<"LoggedRequest"> | number
    ipAddress?: StringFilter<"LoggedRequest"> | string
    agent?: StringFilter<"LoggedRequest"> | string
    method?: StringFilter<"LoggedRequest"> | string
    url?: StringFilter<"LoggedRequest"> | string
    queryParameters?: JsonNullableFilter<"LoggedRequest">
    requestHeaders?: JsonNullableFilter<"LoggedRequest">
    requestBody?: JsonNullableFilter<"LoggedRequest">
    requestCookies?: JsonNullableFilter<"LoggedRequest">
    createdAT?: DateTimeFilter<"LoggedRequest"> | Date | string
    Log?: XOR<LogNullableRelationFilter, LogWhereInput> | null
  }

  export type LoggedRequestOrderByWithRelationInput = {
    id?: SortOrder
    ipAddress?: SortOrder
    agent?: SortOrder
    method?: SortOrder
    url?: SortOrder
    queryParameters?: SortOrderInput | SortOrder
    requestHeaders?: SortOrderInput | SortOrder
    requestBody?: SortOrderInput | SortOrder
    requestCookies?: SortOrderInput | SortOrder
    createdAT?: SortOrder
    Log?: LogOrderByWithRelationInput
  }

  export type LoggedRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: LoggedRequestWhereInput | LoggedRequestWhereInput[]
    OR?: LoggedRequestWhereInput[]
    NOT?: LoggedRequestWhereInput | LoggedRequestWhereInput[]
    ipAddress?: StringFilter<"LoggedRequest"> | string
    agent?: StringFilter<"LoggedRequest"> | string
    method?: StringFilter<"LoggedRequest"> | string
    url?: StringFilter<"LoggedRequest"> | string
    queryParameters?: JsonNullableFilter<"LoggedRequest">
    requestHeaders?: JsonNullableFilter<"LoggedRequest">
    requestBody?: JsonNullableFilter<"LoggedRequest">
    requestCookies?: JsonNullableFilter<"LoggedRequest">
    createdAT?: DateTimeFilter<"LoggedRequest"> | Date | string
    Log?: XOR<LogNullableRelationFilter, LogWhereInput> | null
  }, "id">

  export type LoggedRequestOrderByWithAggregationInput = {
    id?: SortOrder
    ipAddress?: SortOrder
    agent?: SortOrder
    method?: SortOrder
    url?: SortOrder
    queryParameters?: SortOrderInput | SortOrder
    requestHeaders?: SortOrderInput | SortOrder
    requestBody?: SortOrderInput | SortOrder
    requestCookies?: SortOrderInput | SortOrder
    createdAT?: SortOrder
    _count?: LoggedRequestCountOrderByAggregateInput
    _avg?: LoggedRequestAvgOrderByAggregateInput
    _max?: LoggedRequestMaxOrderByAggregateInput
    _min?: LoggedRequestMinOrderByAggregateInput
    _sum?: LoggedRequestSumOrderByAggregateInput
  }

  export type LoggedRequestScalarWhereWithAggregatesInput = {
    AND?: LoggedRequestScalarWhereWithAggregatesInput | LoggedRequestScalarWhereWithAggregatesInput[]
    OR?: LoggedRequestScalarWhereWithAggregatesInput[]
    NOT?: LoggedRequestScalarWhereWithAggregatesInput | LoggedRequestScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"LoggedRequest"> | number
    ipAddress?: StringWithAggregatesFilter<"LoggedRequest"> | string
    agent?: StringWithAggregatesFilter<"LoggedRequest"> | string
    method?: StringWithAggregatesFilter<"LoggedRequest"> | string
    url?: StringWithAggregatesFilter<"LoggedRequest"> | string
    queryParameters?: JsonNullableWithAggregatesFilter<"LoggedRequest">
    requestHeaders?: JsonNullableWithAggregatesFilter<"LoggedRequest">
    requestBody?: JsonNullableWithAggregatesFilter<"LoggedRequest">
    requestCookies?: JsonNullableWithAggregatesFilter<"LoggedRequest">
    createdAT?: DateTimeWithAggregatesFilter<"LoggedRequest"> | Date | string
  }

  export type LoggedResponseWhereInput = {
    AND?: LoggedResponseWhereInput | LoggedResponseWhereInput[]
    OR?: LoggedResponseWhereInput[]
    NOT?: LoggedResponseWhereInput | LoggedResponseWhereInput[]
    id?: IntFilter<"LoggedResponse"> | number
    responseStatusCode?: IntFilter<"LoggedResponse"> | number
    responseHeaders?: JsonNullableFilter<"LoggedResponse">
    responseBody?: JsonNullableFilter<"LoggedResponse">
    responseTime?: IntFilter<"LoggedResponse"> | number
    createdAT?: DateTimeFilter<"LoggedResponse"> | Date | string
    Log?: LogListRelationFilter
  }

  export type LoggedResponseOrderByWithRelationInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseHeaders?: SortOrderInput | SortOrder
    responseBody?: SortOrderInput | SortOrder
    responseTime?: SortOrder
    createdAT?: SortOrder
    Log?: LogOrderByRelationAggregateInput
  }

  export type LoggedResponseWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: LoggedResponseWhereInput | LoggedResponseWhereInput[]
    OR?: LoggedResponseWhereInput[]
    NOT?: LoggedResponseWhereInput | LoggedResponseWhereInput[]
    responseStatusCode?: IntFilter<"LoggedResponse"> | number
    responseHeaders?: JsonNullableFilter<"LoggedResponse">
    responseBody?: JsonNullableFilter<"LoggedResponse">
    responseTime?: IntFilter<"LoggedResponse"> | number
    createdAT?: DateTimeFilter<"LoggedResponse"> | Date | string
    Log?: LogListRelationFilter
  }, "id">

  export type LoggedResponseOrderByWithAggregationInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseHeaders?: SortOrderInput | SortOrder
    responseBody?: SortOrderInput | SortOrder
    responseTime?: SortOrder
    createdAT?: SortOrder
    _count?: LoggedResponseCountOrderByAggregateInput
    _avg?: LoggedResponseAvgOrderByAggregateInput
    _max?: LoggedResponseMaxOrderByAggregateInput
    _min?: LoggedResponseMinOrderByAggregateInput
    _sum?: LoggedResponseSumOrderByAggregateInput
  }

  export type LoggedResponseScalarWhereWithAggregatesInput = {
    AND?: LoggedResponseScalarWhereWithAggregatesInput | LoggedResponseScalarWhereWithAggregatesInput[]
    OR?: LoggedResponseScalarWhereWithAggregatesInput[]
    NOT?: LoggedResponseScalarWhereWithAggregatesInput | LoggedResponseScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"LoggedResponse"> | number
    responseStatusCode?: IntWithAggregatesFilter<"LoggedResponse"> | number
    responseHeaders?: JsonNullableWithAggregatesFilter<"LoggedResponse">
    responseBody?: JsonNullableWithAggregatesFilter<"LoggedResponse">
    responseTime?: IntWithAggregatesFilter<"LoggedResponse"> | number
    createdAT?: DateTimeWithAggregatesFilter<"LoggedResponse"> | Date | string
  }

  export type LogCreateInput = {
    ip?: string
    createdAT?: Date | string
    request: LoggedRequestCreateNestedOneWithoutLogInput
    response: LoggedResponseCreateNestedOneWithoutLogInput
  }

  export type LogUncheckedCreateInput = {
    id?: number
    ip?: string
    requestId: number
    responseId: number
    createdAT?: Date | string
  }

  export type LogUpdateInput = {
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    request?: LoggedRequestUpdateOneRequiredWithoutLogNestedInput
    response?: LoggedResponseUpdateOneRequiredWithoutLogNestedInput
  }

  export type LogUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
    requestId?: IntFieldUpdateOperationsInput | number
    responseId?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LogCreateManyInput = {
    id?: number
    ip?: string
    requestId: number
    responseId: number
    createdAT?: Date | string
  }

  export type LogUpdateManyMutationInput = {
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LogUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
    requestId?: IntFieldUpdateOperationsInput | number
    responseId?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedRequestCreateInput = {
    ipAddress?: string
    agent?: string
    method?: string
    url?: string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: Date | string
    Log?: LogCreateNestedOneWithoutRequestInput
  }

  export type LoggedRequestUncheckedCreateInput = {
    id?: number
    ipAddress?: string
    agent?: string
    method?: string
    url?: string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: Date | string
    Log?: LogUncheckedCreateNestedOneWithoutRequestInput
  }

  export type LoggedRequestUpdateInput = {
    ipAddress?: StringFieldUpdateOperationsInput | string
    agent?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    Log?: LogUpdateOneWithoutRequestNestedInput
  }

  export type LoggedRequestUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    ipAddress?: StringFieldUpdateOperationsInput | string
    agent?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    Log?: LogUncheckedUpdateOneWithoutRequestNestedInput
  }

  export type LoggedRequestCreateManyInput = {
    id?: number
    ipAddress?: string
    agent?: string
    method?: string
    url?: string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: Date | string
  }

  export type LoggedRequestUpdateManyMutationInput = {
    ipAddress?: StringFieldUpdateOperationsInput | string
    agent?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedRequestUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    ipAddress?: StringFieldUpdateOperationsInput | string
    agent?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedResponseCreateInput = {
    responseStatusCode?: number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: number
    createdAT?: Date | string
    Log?: LogCreateNestedManyWithoutResponseInput
  }

  export type LoggedResponseUncheckedCreateInput = {
    id?: number
    responseStatusCode?: number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: number
    createdAT?: Date | string
    Log?: LogUncheckedCreateNestedManyWithoutResponseInput
  }

  export type LoggedResponseUpdateInput = {
    responseStatusCode?: IntFieldUpdateOperationsInput | number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    Log?: LogUpdateManyWithoutResponseNestedInput
  }

  export type LoggedResponseUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    responseStatusCode?: IntFieldUpdateOperationsInput | number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    Log?: LogUncheckedUpdateManyWithoutResponseNestedInput
  }

  export type LoggedResponseCreateManyInput = {
    id?: number
    responseStatusCode?: number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: number
    createdAT?: Date | string
  }

  export type LoggedResponseUpdateManyMutationInput = {
    responseStatusCode?: IntFieldUpdateOperationsInput | number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedResponseUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    responseStatusCode?: IntFieldUpdateOperationsInput | number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type LoggedRequestRelationFilter = {
    is?: LoggedRequestWhereInput
    isNot?: LoggedRequestWhereInput
  }

  export type LoggedResponseRelationFilter = {
    is?: LoggedResponseWhereInput
    isNot?: LoggedResponseWhereInput
  }

  export type LogCountOrderByAggregateInput = {
    id?: SortOrder
    ip?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
    createdAT?: SortOrder
  }

  export type LogAvgOrderByAggregateInput = {
    id?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
  }

  export type LogMaxOrderByAggregateInput = {
    id?: SortOrder
    ip?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
    createdAT?: SortOrder
  }

  export type LogMinOrderByAggregateInput = {
    id?: SortOrder
    ip?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
    createdAT?: SortOrder
  }

  export type LogSumOrderByAggregateInput = {
    id?: SortOrder
    requestId?: SortOrder
    responseId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type LogNullableRelationFilter = {
    is?: LogWhereInput | null
    isNot?: LogWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type LoggedRequestCountOrderByAggregateInput = {
    id?: SortOrder
    ipAddress?: SortOrder
    agent?: SortOrder
    method?: SortOrder
    url?: SortOrder
    queryParameters?: SortOrder
    requestHeaders?: SortOrder
    requestBody?: SortOrder
    requestCookies?: SortOrder
    createdAT?: SortOrder
  }

  export type LoggedRequestAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type LoggedRequestMaxOrderByAggregateInput = {
    id?: SortOrder
    ipAddress?: SortOrder
    agent?: SortOrder
    method?: SortOrder
    url?: SortOrder
    createdAT?: SortOrder
  }

  export type LoggedRequestMinOrderByAggregateInput = {
    id?: SortOrder
    ipAddress?: SortOrder
    agent?: SortOrder
    method?: SortOrder
    url?: SortOrder
    createdAT?: SortOrder
  }

  export type LoggedRequestSumOrderByAggregateInput = {
    id?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type LogListRelationFilter = {
    every?: LogWhereInput
    some?: LogWhereInput
    none?: LogWhereInput
  }

  export type LogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type LoggedResponseCountOrderByAggregateInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseHeaders?: SortOrder
    responseBody?: SortOrder
    responseTime?: SortOrder
    createdAT?: SortOrder
  }

  export type LoggedResponseAvgOrderByAggregateInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseTime?: SortOrder
  }

  export type LoggedResponseMaxOrderByAggregateInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseTime?: SortOrder
    createdAT?: SortOrder
  }

  export type LoggedResponseMinOrderByAggregateInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseTime?: SortOrder
    createdAT?: SortOrder
  }

  export type LoggedResponseSumOrderByAggregateInput = {
    id?: SortOrder
    responseStatusCode?: SortOrder
    responseTime?: SortOrder
  }

  export type LoggedRequestCreateNestedOneWithoutLogInput = {
    create?: XOR<LoggedRequestCreateWithoutLogInput, LoggedRequestUncheckedCreateWithoutLogInput>
    connectOrCreate?: LoggedRequestCreateOrConnectWithoutLogInput
    connect?: LoggedRequestWhereUniqueInput
  }

  export type LoggedResponseCreateNestedOneWithoutLogInput = {
    create?: XOR<LoggedResponseCreateWithoutLogInput, LoggedResponseUncheckedCreateWithoutLogInput>
    connectOrCreate?: LoggedResponseCreateOrConnectWithoutLogInput
    connect?: LoggedResponseWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type LoggedRequestUpdateOneRequiredWithoutLogNestedInput = {
    create?: XOR<LoggedRequestCreateWithoutLogInput, LoggedRequestUncheckedCreateWithoutLogInput>
    connectOrCreate?: LoggedRequestCreateOrConnectWithoutLogInput
    upsert?: LoggedRequestUpsertWithoutLogInput
    connect?: LoggedRequestWhereUniqueInput
    update?: XOR<XOR<LoggedRequestUpdateToOneWithWhereWithoutLogInput, LoggedRequestUpdateWithoutLogInput>, LoggedRequestUncheckedUpdateWithoutLogInput>
  }

  export type LoggedResponseUpdateOneRequiredWithoutLogNestedInput = {
    create?: XOR<LoggedResponseCreateWithoutLogInput, LoggedResponseUncheckedCreateWithoutLogInput>
    connectOrCreate?: LoggedResponseCreateOrConnectWithoutLogInput
    upsert?: LoggedResponseUpsertWithoutLogInput
    connect?: LoggedResponseWhereUniqueInput
    update?: XOR<XOR<LoggedResponseUpdateToOneWithWhereWithoutLogInput, LoggedResponseUpdateWithoutLogInput>, LoggedResponseUncheckedUpdateWithoutLogInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type LogCreateNestedOneWithoutRequestInput = {
    create?: XOR<LogCreateWithoutRequestInput, LogUncheckedCreateWithoutRequestInput>
    connectOrCreate?: LogCreateOrConnectWithoutRequestInput
    connect?: LogWhereUniqueInput
  }

  export type LogUncheckedCreateNestedOneWithoutRequestInput = {
    create?: XOR<LogCreateWithoutRequestInput, LogUncheckedCreateWithoutRequestInput>
    connectOrCreate?: LogCreateOrConnectWithoutRequestInput
    connect?: LogWhereUniqueInput
  }

  export type LogUpdateOneWithoutRequestNestedInput = {
    create?: XOR<LogCreateWithoutRequestInput, LogUncheckedCreateWithoutRequestInput>
    connectOrCreate?: LogCreateOrConnectWithoutRequestInput
    upsert?: LogUpsertWithoutRequestInput
    disconnect?: LogWhereInput | boolean
    delete?: LogWhereInput | boolean
    connect?: LogWhereUniqueInput
    update?: XOR<XOR<LogUpdateToOneWithWhereWithoutRequestInput, LogUpdateWithoutRequestInput>, LogUncheckedUpdateWithoutRequestInput>
  }

  export type LogUncheckedUpdateOneWithoutRequestNestedInput = {
    create?: XOR<LogCreateWithoutRequestInput, LogUncheckedCreateWithoutRequestInput>
    connectOrCreate?: LogCreateOrConnectWithoutRequestInput
    upsert?: LogUpsertWithoutRequestInput
    disconnect?: LogWhereInput | boolean
    delete?: LogWhereInput | boolean
    connect?: LogWhereUniqueInput
    update?: XOR<XOR<LogUpdateToOneWithWhereWithoutRequestInput, LogUpdateWithoutRequestInput>, LogUncheckedUpdateWithoutRequestInput>
  }

  export type LogCreateNestedManyWithoutResponseInput = {
    create?: XOR<LogCreateWithoutResponseInput, LogUncheckedCreateWithoutResponseInput> | LogCreateWithoutResponseInput[] | LogUncheckedCreateWithoutResponseInput[]
    connectOrCreate?: LogCreateOrConnectWithoutResponseInput | LogCreateOrConnectWithoutResponseInput[]
    createMany?: LogCreateManyResponseInputEnvelope
    connect?: LogWhereUniqueInput | LogWhereUniqueInput[]
  }

  export type LogUncheckedCreateNestedManyWithoutResponseInput = {
    create?: XOR<LogCreateWithoutResponseInput, LogUncheckedCreateWithoutResponseInput> | LogCreateWithoutResponseInput[] | LogUncheckedCreateWithoutResponseInput[]
    connectOrCreate?: LogCreateOrConnectWithoutResponseInput | LogCreateOrConnectWithoutResponseInput[]
    createMany?: LogCreateManyResponseInputEnvelope
    connect?: LogWhereUniqueInput | LogWhereUniqueInput[]
  }

  export type LogUpdateManyWithoutResponseNestedInput = {
    create?: XOR<LogCreateWithoutResponseInput, LogUncheckedCreateWithoutResponseInput> | LogCreateWithoutResponseInput[] | LogUncheckedCreateWithoutResponseInput[]
    connectOrCreate?: LogCreateOrConnectWithoutResponseInput | LogCreateOrConnectWithoutResponseInput[]
    upsert?: LogUpsertWithWhereUniqueWithoutResponseInput | LogUpsertWithWhereUniqueWithoutResponseInput[]
    createMany?: LogCreateManyResponseInputEnvelope
    set?: LogWhereUniqueInput | LogWhereUniqueInput[]
    disconnect?: LogWhereUniqueInput | LogWhereUniqueInput[]
    delete?: LogWhereUniqueInput | LogWhereUniqueInput[]
    connect?: LogWhereUniqueInput | LogWhereUniqueInput[]
    update?: LogUpdateWithWhereUniqueWithoutResponseInput | LogUpdateWithWhereUniqueWithoutResponseInput[]
    updateMany?: LogUpdateManyWithWhereWithoutResponseInput | LogUpdateManyWithWhereWithoutResponseInput[]
    deleteMany?: LogScalarWhereInput | LogScalarWhereInput[]
  }

  export type LogUncheckedUpdateManyWithoutResponseNestedInput = {
    create?: XOR<LogCreateWithoutResponseInput, LogUncheckedCreateWithoutResponseInput> | LogCreateWithoutResponseInput[] | LogUncheckedCreateWithoutResponseInput[]
    connectOrCreate?: LogCreateOrConnectWithoutResponseInput | LogCreateOrConnectWithoutResponseInput[]
    upsert?: LogUpsertWithWhereUniqueWithoutResponseInput | LogUpsertWithWhereUniqueWithoutResponseInput[]
    createMany?: LogCreateManyResponseInputEnvelope
    set?: LogWhereUniqueInput | LogWhereUniqueInput[]
    disconnect?: LogWhereUniqueInput | LogWhereUniqueInput[]
    delete?: LogWhereUniqueInput | LogWhereUniqueInput[]
    connect?: LogWhereUniqueInput | LogWhereUniqueInput[]
    update?: LogUpdateWithWhereUniqueWithoutResponseInput | LogUpdateWithWhereUniqueWithoutResponseInput[]
    updateMany?: LogUpdateManyWithWhereWithoutResponseInput | LogUpdateManyWithWhereWithoutResponseInput[]
    deleteMany?: LogScalarWhereInput | LogScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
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
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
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

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type LoggedRequestCreateWithoutLogInput = {
    ipAddress?: string
    agent?: string
    method?: string
    url?: string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: Date | string
  }

  export type LoggedRequestUncheckedCreateWithoutLogInput = {
    id?: number
    ipAddress?: string
    agent?: string
    method?: string
    url?: string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: Date | string
  }

  export type LoggedRequestCreateOrConnectWithoutLogInput = {
    where: LoggedRequestWhereUniqueInput
    create: XOR<LoggedRequestCreateWithoutLogInput, LoggedRequestUncheckedCreateWithoutLogInput>
  }

  export type LoggedResponseCreateWithoutLogInput = {
    responseStatusCode?: number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: number
    createdAT?: Date | string
  }

  export type LoggedResponseUncheckedCreateWithoutLogInput = {
    id?: number
    responseStatusCode?: number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: number
    createdAT?: Date | string
  }

  export type LoggedResponseCreateOrConnectWithoutLogInput = {
    where: LoggedResponseWhereUniqueInput
    create: XOR<LoggedResponseCreateWithoutLogInput, LoggedResponseUncheckedCreateWithoutLogInput>
  }

  export type LoggedRequestUpsertWithoutLogInput = {
    update: XOR<LoggedRequestUpdateWithoutLogInput, LoggedRequestUncheckedUpdateWithoutLogInput>
    create: XOR<LoggedRequestCreateWithoutLogInput, LoggedRequestUncheckedCreateWithoutLogInput>
    where?: LoggedRequestWhereInput
  }

  export type LoggedRequestUpdateToOneWithWhereWithoutLogInput = {
    where?: LoggedRequestWhereInput
    data: XOR<LoggedRequestUpdateWithoutLogInput, LoggedRequestUncheckedUpdateWithoutLogInput>
  }

  export type LoggedRequestUpdateWithoutLogInput = {
    ipAddress?: StringFieldUpdateOperationsInput | string
    agent?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedRequestUncheckedUpdateWithoutLogInput = {
    id?: IntFieldUpdateOperationsInput | number
    ipAddress?: StringFieldUpdateOperationsInput | string
    agent?: StringFieldUpdateOperationsInput | string
    method?: StringFieldUpdateOperationsInput | string
    url?: StringFieldUpdateOperationsInput | string
    queryParameters?: NullableJsonNullValueInput | InputJsonValue
    requestHeaders?: NullableJsonNullValueInput | InputJsonValue
    requestBody?: NullableJsonNullValueInput | InputJsonValue
    requestCookies?: NullableJsonNullValueInput | InputJsonValue
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedResponseUpsertWithoutLogInput = {
    update: XOR<LoggedResponseUpdateWithoutLogInput, LoggedResponseUncheckedUpdateWithoutLogInput>
    create: XOR<LoggedResponseCreateWithoutLogInput, LoggedResponseUncheckedCreateWithoutLogInput>
    where?: LoggedResponseWhereInput
  }

  export type LoggedResponseUpdateToOneWithWhereWithoutLogInput = {
    where?: LoggedResponseWhereInput
    data: XOR<LoggedResponseUpdateWithoutLogInput, LoggedResponseUncheckedUpdateWithoutLogInput>
  }

  export type LoggedResponseUpdateWithoutLogInput = {
    responseStatusCode?: IntFieldUpdateOperationsInput | number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LoggedResponseUncheckedUpdateWithoutLogInput = {
    id?: IntFieldUpdateOperationsInput | number
    responseStatusCode?: IntFieldUpdateOperationsInput | number
    responseHeaders?: NullableJsonNullValueInput | InputJsonValue
    responseBody?: NullableJsonNullValueInput | InputJsonValue
    responseTime?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LogCreateWithoutRequestInput = {
    ip?: string
    createdAT?: Date | string
    response: LoggedResponseCreateNestedOneWithoutLogInput
  }

  export type LogUncheckedCreateWithoutRequestInput = {
    id?: number
    ip?: string
    responseId: number
    createdAT?: Date | string
  }

  export type LogCreateOrConnectWithoutRequestInput = {
    where: LogWhereUniqueInput
    create: XOR<LogCreateWithoutRequestInput, LogUncheckedCreateWithoutRequestInput>
  }

  export type LogUpsertWithoutRequestInput = {
    update: XOR<LogUpdateWithoutRequestInput, LogUncheckedUpdateWithoutRequestInput>
    create: XOR<LogCreateWithoutRequestInput, LogUncheckedCreateWithoutRequestInput>
    where?: LogWhereInput
  }

  export type LogUpdateToOneWithWhereWithoutRequestInput = {
    where?: LogWhereInput
    data: XOR<LogUpdateWithoutRequestInput, LogUncheckedUpdateWithoutRequestInput>
  }

  export type LogUpdateWithoutRequestInput = {
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    response?: LoggedResponseUpdateOneRequiredWithoutLogNestedInput
  }

  export type LogUncheckedUpdateWithoutRequestInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
    responseId?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LogCreateWithoutResponseInput = {
    ip?: string
    createdAT?: Date | string
    request: LoggedRequestCreateNestedOneWithoutLogInput
  }

  export type LogUncheckedCreateWithoutResponseInput = {
    id?: number
    ip?: string
    requestId: number
    createdAT?: Date | string
  }

  export type LogCreateOrConnectWithoutResponseInput = {
    where: LogWhereUniqueInput
    create: XOR<LogCreateWithoutResponseInput, LogUncheckedCreateWithoutResponseInput>
  }

  export type LogCreateManyResponseInputEnvelope = {
    data: LogCreateManyResponseInput | LogCreateManyResponseInput[]
    skipDuplicates?: boolean
  }

  export type LogUpsertWithWhereUniqueWithoutResponseInput = {
    where: LogWhereUniqueInput
    update: XOR<LogUpdateWithoutResponseInput, LogUncheckedUpdateWithoutResponseInput>
    create: XOR<LogCreateWithoutResponseInput, LogUncheckedCreateWithoutResponseInput>
  }

  export type LogUpdateWithWhereUniqueWithoutResponseInput = {
    where: LogWhereUniqueInput
    data: XOR<LogUpdateWithoutResponseInput, LogUncheckedUpdateWithoutResponseInput>
  }

  export type LogUpdateManyWithWhereWithoutResponseInput = {
    where: LogScalarWhereInput
    data: XOR<LogUpdateManyMutationInput, LogUncheckedUpdateManyWithoutResponseInput>
  }

  export type LogScalarWhereInput = {
    AND?: LogScalarWhereInput | LogScalarWhereInput[]
    OR?: LogScalarWhereInput[]
    NOT?: LogScalarWhereInput | LogScalarWhereInput[]
    id?: IntFilter<"Log"> | number
    ip?: StringFilter<"Log"> | string
    requestId?: IntFilter<"Log"> | number
    responseId?: IntFilter<"Log"> | number
    createdAT?: DateTimeFilter<"Log"> | Date | string
  }

  export type LogCreateManyResponseInput = {
    id?: number
    ip?: string
    requestId: number
    createdAT?: Date | string
  }

  export type LogUpdateWithoutResponseInput = {
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    request?: LoggedRequestUpdateOneRequiredWithoutLogNestedInput
  }

  export type LogUncheckedUpdateWithoutResponseInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
    requestId?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LogUncheckedUpdateManyWithoutResponseInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
    requestId?: IntFieldUpdateOperationsInput | number
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use LoggedResponseCountOutputTypeDefaultArgs instead
     */
    export type LoggedResponseCountOutputTypeArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = LoggedResponseCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LogDefaultArgs instead
     */
    export type LogArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = LogDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LoggedRequestDefaultArgs instead
     */
    export type LoggedRequestArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = LoggedRequestDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LoggedResponseDefaultArgs instead
     */
    export type LoggedResponseArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = LoggedResponseDefaultArgs<ExtArgs>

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
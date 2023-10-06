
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
 * Model UserApplication
 * 
 */
export type UserApplication = $Result.DefaultSelection<Prisma.$UserApplicationPayload>
/**
 * Model Privilege
 * 
 */
export type Privilege = $Result.DefaultSelection<Prisma.$PrivilegePayload>
/**
 * Model AuthorizedIp
 * 
 */
export type AuthorizedIp = $Result.DefaultSelection<Prisma.$AuthorizedIpPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more UserApplications
 * const userApplications = await prisma.userApplication.findMany()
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
   * // Fetch zero or more UserApplications
   * const userApplications = await prisma.userApplication.findMany()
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
   * `prisma.userApplication`: Exposes CRUD operations for the **UserApplication** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserApplications
    * const userApplications = await prisma.userApplication.findMany()
    * ```
    */
  get userApplication(): Prisma.UserApplicationDelegate<ExtArgs>;

  /**
   * `prisma.privilege`: Exposes CRUD operations for the **Privilege** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Privileges
    * const privileges = await prisma.privilege.findMany()
    * ```
    */
  get privilege(): Prisma.PrivilegeDelegate<ExtArgs>;

  /**
   * `prisma.authorizedIp`: Exposes CRUD operations for the **AuthorizedIp** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuthorizedIps
    * const authorizedIps = await prisma.authorizedIp.findMany()
    * ```
    */
  get authorizedIp(): Prisma.AuthorizedIpDelegate<ExtArgs>;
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
    UserApplication: 'UserApplication',
    Privilege: 'Privilege',
    AuthorizedIp: 'AuthorizedIp'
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
      modelProps: 'userApplication' | 'privilege' | 'authorizedIp'
      txIsolationLevel: Prisma.TransactionIsolationLevel
    },
    model: {
      UserApplication: {
        payload: Prisma.$UserApplicationPayload<ExtArgs>
        fields: Prisma.UserApplicationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserApplicationFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserApplicationFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>
          }
          findFirst: {
            args: Prisma.UserApplicationFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserApplicationFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>
          }
          findMany: {
            args: Prisma.UserApplicationFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>[]
          }
          create: {
            args: Prisma.UserApplicationCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>
          }
          createMany: {
            args: Prisma.UserApplicationCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.UserApplicationDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>
          }
          update: {
            args: Prisma.UserApplicationUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>
          }
          deleteMany: {
            args: Prisma.UserApplicationDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.UserApplicationUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.UserApplicationUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$UserApplicationPayload>
          }
          aggregate: {
            args: Prisma.UserApplicationAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateUserApplication>
          }
          groupBy: {
            args: Prisma.UserApplicationGroupByArgs<ExtArgs>,
            result: $Utils.Optional<UserApplicationGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserApplicationCountArgs<ExtArgs>,
            result: $Utils.Optional<UserApplicationCountAggregateOutputType> | number
          }
        }
      }
      Privilege: {
        payload: Prisma.$PrivilegePayload<ExtArgs>
        fields: Prisma.PrivilegeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PrivilegeFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PrivilegeFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>
          }
          findFirst: {
            args: Prisma.PrivilegeFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PrivilegeFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>
          }
          findMany: {
            args: Prisma.PrivilegeFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>[]
          }
          create: {
            args: Prisma.PrivilegeCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>
          }
          createMany: {
            args: Prisma.PrivilegeCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.PrivilegeDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>
          }
          update: {
            args: Prisma.PrivilegeUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>
          }
          deleteMany: {
            args: Prisma.PrivilegeDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.PrivilegeUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.PrivilegeUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$PrivilegePayload>
          }
          aggregate: {
            args: Prisma.PrivilegeAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregatePrivilege>
          }
          groupBy: {
            args: Prisma.PrivilegeGroupByArgs<ExtArgs>,
            result: $Utils.Optional<PrivilegeGroupByOutputType>[]
          }
          count: {
            args: Prisma.PrivilegeCountArgs<ExtArgs>,
            result: $Utils.Optional<PrivilegeCountAggregateOutputType> | number
          }
        }
      }
      AuthorizedIp: {
        payload: Prisma.$AuthorizedIpPayload<ExtArgs>
        fields: Prisma.AuthorizedIpFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuthorizedIpFindUniqueArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuthorizedIpFindUniqueOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>
          }
          findFirst: {
            args: Prisma.AuthorizedIpFindFirstArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuthorizedIpFindFirstOrThrowArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>
          }
          findMany: {
            args: Prisma.AuthorizedIpFindManyArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>[]
          }
          create: {
            args: Prisma.AuthorizedIpCreateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>
          }
          createMany: {
            args: Prisma.AuthorizedIpCreateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          delete: {
            args: Prisma.AuthorizedIpDeleteArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>
          }
          update: {
            args: Prisma.AuthorizedIpUpdateArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>
          }
          deleteMany: {
            args: Prisma.AuthorizedIpDeleteManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          updateMany: {
            args: Prisma.AuthorizedIpUpdateManyArgs<ExtArgs>,
            result: Prisma.BatchPayload
          }
          upsert: {
            args: Prisma.AuthorizedIpUpsertArgs<ExtArgs>,
            result: $Utils.PayloadToResult<Prisma.$AuthorizedIpPayload>
          }
          aggregate: {
            args: Prisma.AuthorizedIpAggregateArgs<ExtArgs>,
            result: $Utils.Optional<AggregateAuthorizedIp>
          }
          groupBy: {
            args: Prisma.AuthorizedIpGroupByArgs<ExtArgs>,
            result: $Utils.Optional<AuthorizedIpGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuthorizedIpCountArgs<ExtArgs>,
            result: $Utils.Optional<AuthorizedIpCountAggregateOutputType> | number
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
   * Count Type UserApplicationCountOutputType
   */

  export type UserApplicationCountOutputType = {
    privileges: number
  }

  export type UserApplicationCountOutputTypeSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    privileges?: boolean | UserApplicationCountOutputTypeCountPrivilegesArgs
  }

  // Custom InputTypes

  /**
   * UserApplicationCountOutputType without action
   */
  export type UserApplicationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplicationCountOutputType
     */
    select?: UserApplicationCountOutputTypeSelect<ExtArgs> | null
  }


  /**
   * UserApplicationCountOutputType without action
   */
  export type UserApplicationCountOutputTypeCountPrivilegesArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: PrivilegeWhereInput
  }



  /**
   * Count Type PrivilegeCountOutputType
   */

  export type PrivilegeCountOutputType = {
    userApplications: number
  }

  export type PrivilegeCountOutputTypeSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    userApplications?: boolean | PrivilegeCountOutputTypeCountUserApplicationsArgs
  }

  // Custom InputTypes

  /**
   * PrivilegeCountOutputType without action
   */
  export type PrivilegeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PrivilegeCountOutputType
     */
    select?: PrivilegeCountOutputTypeSelect<ExtArgs> | null
  }


  /**
   * PrivilegeCountOutputType without action
   */
  export type PrivilegeCountOutputTypeCountUserApplicationsArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: UserApplicationWhereInput
  }



  /**
   * Models
   */

  /**
   * Model UserApplication
   */

  export type AggregateUserApplication = {
    _count: UserApplicationCountAggregateOutputType | null
    _avg: UserApplicationAvgAggregateOutputType | null
    _sum: UserApplicationSumAggregateOutputType | null
    _min: UserApplicationMinAggregateOutputType | null
    _max: UserApplicationMaxAggregateOutputType | null
  }

  export type UserApplicationAvgAggregateOutputType = {
    id: number | null
  }

  export type UserApplicationSumAggregateOutputType = {
    id: number | null
  }

  export type UserApplicationMinAggregateOutputType = {
    id: number | null
    applicationId: string | null
    applicationSecret: string | null
    description: string | null
    createdAt: Date | null
  }

  export type UserApplicationMaxAggregateOutputType = {
    id: number | null
    applicationId: string | null
    applicationSecret: string | null
    description: string | null
    createdAt: Date | null
  }

  export type UserApplicationCountAggregateOutputType = {
    id: number
    applicationId: number
    applicationSecret: number
    description: number
    createdAt: number
    _all: number
  }


  export type UserApplicationAvgAggregateInputType = {
    id?: true
  }

  export type UserApplicationSumAggregateInputType = {
    id?: true
  }

  export type UserApplicationMinAggregateInputType = {
    id?: true
    applicationId?: true
    applicationSecret?: true
    description?: true
    createdAt?: true
  }

  export type UserApplicationMaxAggregateInputType = {
    id?: true
    applicationId?: true
    applicationSecret?: true
    description?: true
    createdAt?: true
  }

  export type UserApplicationCountAggregateInputType = {
    id?: true
    applicationId?: true
    applicationSecret?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type UserApplicationAggregateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserApplication to aggregate.
     */
    where?: UserApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserApplications to fetch.
     */
    orderBy?: UserApplicationOrderByWithRelationInput | UserApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserApplications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserApplications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserApplications
    **/
    _count?: true | UserApplicationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserApplicationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserApplicationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserApplicationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserApplicationMaxAggregateInputType
  }

  export type GetUserApplicationAggregateType<T extends UserApplicationAggregateArgs> = {
        [P in keyof T & keyof AggregateUserApplication]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserApplication[P]>
      : GetScalarType<T[P], AggregateUserApplication[P]>
  }




  export type UserApplicationGroupByArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: UserApplicationWhereInput
    orderBy?: UserApplicationOrderByWithAggregationInput | UserApplicationOrderByWithAggregationInput[]
    by: UserApplicationScalarFieldEnum[] | UserApplicationScalarFieldEnum
    having?: UserApplicationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserApplicationCountAggregateInputType | true
    _avg?: UserApplicationAvgAggregateInputType
    _sum?: UserApplicationSumAggregateInputType
    _min?: UserApplicationMinAggregateInputType
    _max?: UserApplicationMaxAggregateInputType
  }

  export type UserApplicationGroupByOutputType = {
    id: number
    applicationId: string
    applicationSecret: string
    description: string
    createdAt: Date
    _count: UserApplicationCountAggregateOutputType | null
    _avg: UserApplicationAvgAggregateOutputType | null
    _sum: UserApplicationSumAggregateOutputType | null
    _min: UserApplicationMinAggregateOutputType | null
    _max: UserApplicationMaxAggregateOutputType | null
  }

  type GetUserApplicationGroupByPayload<T extends UserApplicationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserApplicationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserApplicationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserApplicationGroupByOutputType[P]>
            : GetScalarType<T[P], UserApplicationGroupByOutputType[P]>
        }
      >
    >


  export type UserApplicationSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    applicationId?: boolean
    applicationSecret?: boolean
    description?: boolean
    createdAt?: boolean
    privileges?: boolean | UserApplication$privilegesArgs<ExtArgs>
    _count?: boolean | UserApplicationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userApplication"]>

  export type UserApplicationSelectScalar = {
    id?: boolean
    applicationId?: boolean
    applicationSecret?: boolean
    description?: boolean
    createdAt?: boolean
  }

  export type UserApplicationInclude<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    privileges?: boolean | UserApplication$privilegesArgs<ExtArgs>
    _count?: boolean | UserApplicationCountOutputTypeDefaultArgs<ExtArgs>
  }


  export type $UserApplicationPayload<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    name: "UserApplication"
    objects: {
      privileges: Prisma.$PrivilegePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetResult<{
      id: number
      applicationId: string
      applicationSecret: string
      description: string
      createdAt: Date
    }, ExtArgs["result"]["userApplication"]>
    composites: {}
  }


  type UserApplicationGetPayload<S extends boolean | null | undefined | UserApplicationDefaultArgs> = $Result.GetResult<Prisma.$UserApplicationPayload, S>

  type UserApplicationCountArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = 
    Omit<UserApplicationFindManyArgs, 'select' | 'include'> & {
      select?: UserApplicationCountAggregateInputType | true
    }

  export interface UserApplicationDelegate<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserApplication'], meta: { name: 'UserApplication' } }
    /**
     * Find zero or one UserApplication that matches the filter.
     * @param {UserApplicationFindUniqueArgs} args - Arguments to find a UserApplication
     * @example
     * // Get one UserApplication
     * const userApplication = await prisma.userApplication.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends UserApplicationFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, UserApplicationFindUniqueArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one UserApplication that matches the filter or throw an error  with `error.code='P2025'` 
     *     if no matches were found.
     * @param {UserApplicationFindUniqueOrThrowArgs} args - Arguments to find a UserApplication
     * @example
     * // Get one UserApplication
     * const userApplication = await prisma.userApplication.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends UserApplicationFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, UserApplicationFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first UserApplication that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationFindFirstArgs} args - Arguments to find a UserApplication
     * @example
     * // Get one UserApplication
     * const userApplication = await prisma.userApplication.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends UserApplicationFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, UserApplicationFindFirstArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first UserApplication that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationFindFirstOrThrowArgs} args - Arguments to find a UserApplication
     * @example
     * // Get one UserApplication
     * const userApplication = await prisma.userApplication.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends UserApplicationFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, UserApplicationFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more UserApplications that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationFindManyArgs=} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserApplications
     * const userApplications = await prisma.userApplication.findMany()
     * 
     * // Get first 10 UserApplications
     * const userApplications = await prisma.userApplication.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userApplicationWithIdOnly = await prisma.userApplication.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends UserApplicationFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, UserApplicationFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a UserApplication.
     * @param {UserApplicationCreateArgs} args - Arguments to create a UserApplication.
     * @example
     * // Create one UserApplication
     * const UserApplication = await prisma.userApplication.create({
     *   data: {
     *     // ... data to create a UserApplication
     *   }
     * })
     * 
    **/
    create<T extends UserApplicationCreateArgs<ExtArgs>>(
      args: SelectSubset<T, UserApplicationCreateArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many UserApplications.
     *     @param {UserApplicationCreateManyArgs} args - Arguments to create many UserApplications.
     *     @example
     *     // Create many UserApplications
     *     const userApplication = await prisma.userApplication.createMany({
     *       data: {
     *         // ... provide data here
     *       }
     *     })
     *     
    **/
    createMany<T extends UserApplicationCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, UserApplicationCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a UserApplication.
     * @param {UserApplicationDeleteArgs} args - Arguments to delete one UserApplication.
     * @example
     * // Delete one UserApplication
     * const UserApplication = await prisma.userApplication.delete({
     *   where: {
     *     // ... filter to delete one UserApplication
     *   }
     * })
     * 
    **/
    delete<T extends UserApplicationDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, UserApplicationDeleteArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one UserApplication.
     * @param {UserApplicationUpdateArgs} args - Arguments to update one UserApplication.
     * @example
     * // Update one UserApplication
     * const userApplication = await prisma.userApplication.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends UserApplicationUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, UserApplicationUpdateArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more UserApplications.
     * @param {UserApplicationDeleteManyArgs} args - Arguments to filter UserApplications to delete.
     * @example
     * // Delete a few UserApplications
     * const { count } = await prisma.userApplication.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends UserApplicationDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, UserApplicationDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserApplications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserApplications
     * const userApplication = await prisma.userApplication.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends UserApplicationUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, UserApplicationUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one UserApplication.
     * @param {UserApplicationUpsertArgs} args - Arguments to update or create a UserApplication.
     * @example
     * // Update or create a UserApplication
     * const userApplication = await prisma.userApplication.upsert({
     *   create: {
     *     // ... data to create a UserApplication
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserApplication we want to update
     *   }
     * })
    **/
    upsert<T extends UserApplicationUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, UserApplicationUpsertArgs<ExtArgs>>
    ): Prisma__UserApplicationClient<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of UserApplications.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationCountArgs} args - Arguments to filter UserApplications to count.
     * @example
     * // Count the number of UserApplications
     * const count = await prisma.userApplication.count({
     *   where: {
     *     // ... the filter for the UserApplications we want to count
     *   }
     * })
    **/
    count<T extends UserApplicationCountArgs>(
      args?: Subset<T, UserApplicationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserApplicationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserApplication.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UserApplicationAggregateArgs>(args: Subset<T, UserApplicationAggregateArgs>): Prisma.PrismaPromise<GetUserApplicationAggregateType<T>>

    /**
     * Group by UserApplication.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserApplicationGroupByArgs} args - Group by arguments.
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
      T extends UserApplicationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserApplicationGroupByArgs['orderBy'] }
        : { orderBy?: UserApplicationGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, UserApplicationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserApplicationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserApplication model
   */
  readonly fields: UserApplicationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserApplication.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserApplicationClient<T, Null = never, ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    privileges<T extends UserApplication$privilegesArgs<ExtArgs> = {}>(args?: Subset<T, UserApplication$privilegesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'findMany'> | Null>;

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
   * Fields of the UserApplication model
   */ 
  interface UserApplicationFieldRefs {
    readonly id: FieldRef<"UserApplication", 'Int'>
    readonly applicationId: FieldRef<"UserApplication", 'String'>
    readonly applicationSecret: FieldRef<"UserApplication", 'String'>
    readonly description: FieldRef<"UserApplication", 'String'>
    readonly createdAt: FieldRef<"UserApplication", 'DateTime'>
  }
    

  // Custom InputTypes

  /**
   * UserApplication findUnique
   */
  export type UserApplicationFindUniqueArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * Filter, which UserApplication to fetch.
     */
    where: UserApplicationWhereUniqueInput
  }


  /**
   * UserApplication findUniqueOrThrow
   */
  export type UserApplicationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * Filter, which UserApplication to fetch.
     */
    where: UserApplicationWhereUniqueInput
  }


  /**
   * UserApplication findFirst
   */
  export type UserApplicationFindFirstArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * Filter, which UserApplication to fetch.
     */
    where?: UserApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserApplications to fetch.
     */
    orderBy?: UserApplicationOrderByWithRelationInput | UserApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserApplications.
     */
    cursor?: UserApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserApplications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserApplications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserApplications.
     */
    distinct?: UserApplicationScalarFieldEnum | UserApplicationScalarFieldEnum[]
  }


  /**
   * UserApplication findFirstOrThrow
   */
  export type UserApplicationFindFirstOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * Filter, which UserApplication to fetch.
     */
    where?: UserApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserApplications to fetch.
     */
    orderBy?: UserApplicationOrderByWithRelationInput | UserApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserApplications.
     */
    cursor?: UserApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserApplications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserApplications.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserApplications.
     */
    distinct?: UserApplicationScalarFieldEnum | UserApplicationScalarFieldEnum[]
  }


  /**
   * UserApplication findMany
   */
  export type UserApplicationFindManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * Filter, which UserApplications to fetch.
     */
    where?: UserApplicationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserApplications to fetch.
     */
    orderBy?: UserApplicationOrderByWithRelationInput | UserApplicationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserApplications.
     */
    cursor?: UserApplicationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserApplications from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserApplications.
     */
    skip?: number
    distinct?: UserApplicationScalarFieldEnum | UserApplicationScalarFieldEnum[]
  }


  /**
   * UserApplication create
   */
  export type UserApplicationCreateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * The data needed to create a UserApplication.
     */
    data: XOR<UserApplicationCreateInput, UserApplicationUncheckedCreateInput>
  }


  /**
   * UserApplication createMany
   */
  export type UserApplicationCreateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserApplications.
     */
    data: UserApplicationCreateManyInput | UserApplicationCreateManyInput[]
    skipDuplicates?: boolean
  }


  /**
   * UserApplication update
   */
  export type UserApplicationUpdateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * The data needed to update a UserApplication.
     */
    data: XOR<UserApplicationUpdateInput, UserApplicationUncheckedUpdateInput>
    /**
     * Choose, which UserApplication to update.
     */
    where: UserApplicationWhereUniqueInput
  }


  /**
   * UserApplication updateMany
   */
  export type UserApplicationUpdateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserApplications.
     */
    data: XOR<UserApplicationUpdateManyMutationInput, UserApplicationUncheckedUpdateManyInput>
    /**
     * Filter which UserApplications to update
     */
    where?: UserApplicationWhereInput
  }


  /**
   * UserApplication upsert
   */
  export type UserApplicationUpsertArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * The filter to search for the UserApplication to update in case it exists.
     */
    where: UserApplicationWhereUniqueInput
    /**
     * In case the UserApplication found by the `where` argument doesn't exist, create a new UserApplication with this data.
     */
    create: XOR<UserApplicationCreateInput, UserApplicationUncheckedCreateInput>
    /**
     * In case the UserApplication was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserApplicationUpdateInput, UserApplicationUncheckedUpdateInput>
  }


  /**
   * UserApplication delete
   */
  export type UserApplicationDeleteArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    /**
     * Filter which UserApplication to delete.
     */
    where: UserApplicationWhereUniqueInput
  }


  /**
   * UserApplication deleteMany
   */
  export type UserApplicationDeleteManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserApplications to delete
     */
    where?: UserApplicationWhereInput
  }


  /**
   * UserApplication.privileges
   */
  export type UserApplication$privilegesArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    where?: PrivilegeWhereInput
    orderBy?: PrivilegeOrderByWithRelationInput | PrivilegeOrderByWithRelationInput[]
    cursor?: PrivilegeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PrivilegeScalarFieldEnum | PrivilegeScalarFieldEnum[]
  }


  /**
   * UserApplication without action
   */
  export type UserApplicationDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
  }



  /**
   * Model Privilege
   */

  export type AggregatePrivilege = {
    _count: PrivilegeCountAggregateOutputType | null
    _avg: PrivilegeAvgAggregateOutputType | null
    _sum: PrivilegeSumAggregateOutputType | null
    _min: PrivilegeMinAggregateOutputType | null
    _max: PrivilegeMaxAggregateOutputType | null
  }

  export type PrivilegeAvgAggregateOutputType = {
    id: number | null
  }

  export type PrivilegeSumAggregateOutputType = {
    id: number | null
  }

  export type PrivilegeMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAT: Date | null
  }

  export type PrivilegeMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAT: Date | null
  }

  export type PrivilegeCountAggregateOutputType = {
    id: number
    name: number
    createdAT: number
    _all: number
  }


  export type PrivilegeAvgAggregateInputType = {
    id?: true
  }

  export type PrivilegeSumAggregateInputType = {
    id?: true
  }

  export type PrivilegeMinAggregateInputType = {
    id?: true
    name?: true
    createdAT?: true
  }

  export type PrivilegeMaxAggregateInputType = {
    id?: true
    name?: true
    createdAT?: true
  }

  export type PrivilegeCountAggregateInputType = {
    id?: true
    name?: true
    createdAT?: true
    _all?: true
  }

  export type PrivilegeAggregateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which Privilege to aggregate.
     */
    where?: PrivilegeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Privileges to fetch.
     */
    orderBy?: PrivilegeOrderByWithRelationInput | PrivilegeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PrivilegeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Privileges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Privileges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Privileges
    **/
    _count?: true | PrivilegeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PrivilegeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PrivilegeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PrivilegeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PrivilegeMaxAggregateInputType
  }

  export type GetPrivilegeAggregateType<T extends PrivilegeAggregateArgs> = {
        [P in keyof T & keyof AggregatePrivilege]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePrivilege[P]>
      : GetScalarType<T[P], AggregatePrivilege[P]>
  }




  export type PrivilegeGroupByArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: PrivilegeWhereInput
    orderBy?: PrivilegeOrderByWithAggregationInput | PrivilegeOrderByWithAggregationInput[]
    by: PrivilegeScalarFieldEnum[] | PrivilegeScalarFieldEnum
    having?: PrivilegeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PrivilegeCountAggregateInputType | true
    _avg?: PrivilegeAvgAggregateInputType
    _sum?: PrivilegeSumAggregateInputType
    _min?: PrivilegeMinAggregateInputType
    _max?: PrivilegeMaxAggregateInputType
  }

  export type PrivilegeGroupByOutputType = {
    id: number
    name: string
    createdAT: Date
    _count: PrivilegeCountAggregateOutputType | null
    _avg: PrivilegeAvgAggregateOutputType | null
    _sum: PrivilegeSumAggregateOutputType | null
    _min: PrivilegeMinAggregateOutputType | null
    _max: PrivilegeMaxAggregateOutputType | null
  }

  type GetPrivilegeGroupByPayload<T extends PrivilegeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PrivilegeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PrivilegeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PrivilegeGroupByOutputType[P]>
            : GetScalarType<T[P], PrivilegeGroupByOutputType[P]>
        }
      >
    >


  export type PrivilegeSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAT?: boolean
    userApplications?: boolean | Privilege$userApplicationsArgs<ExtArgs>
    _count?: boolean | PrivilegeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["privilege"]>

  export type PrivilegeSelectScalar = {
    id?: boolean
    name?: boolean
    createdAT?: boolean
  }

  export type PrivilegeInclude<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    userApplications?: boolean | Privilege$userApplicationsArgs<ExtArgs>
    _count?: boolean | PrivilegeCountOutputTypeDefaultArgs<ExtArgs>
  }


  export type $PrivilegePayload<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    name: "Privilege"
    objects: {
      userApplications: Prisma.$UserApplicationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetResult<{
      id: number
      name: string
      createdAT: Date
    }, ExtArgs["result"]["privilege"]>
    composites: {}
  }


  type PrivilegeGetPayload<S extends boolean | null | undefined | PrivilegeDefaultArgs> = $Result.GetResult<Prisma.$PrivilegePayload, S>

  type PrivilegeCountArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = 
    Omit<PrivilegeFindManyArgs, 'select' | 'include'> & {
      select?: PrivilegeCountAggregateInputType | true
    }

  export interface PrivilegeDelegate<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Privilege'], meta: { name: 'Privilege' } }
    /**
     * Find zero or one Privilege that matches the filter.
     * @param {PrivilegeFindUniqueArgs} args - Arguments to find a Privilege
     * @example
     * // Get one Privilege
     * const privilege = await prisma.privilege.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends PrivilegeFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, PrivilegeFindUniqueArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one Privilege that matches the filter or throw an error  with `error.code='P2025'` 
     *     if no matches were found.
     * @param {PrivilegeFindUniqueOrThrowArgs} args - Arguments to find a Privilege
     * @example
     * // Get one Privilege
     * const privilege = await prisma.privilege.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends PrivilegeFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, PrivilegeFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first Privilege that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeFindFirstArgs} args - Arguments to find a Privilege
     * @example
     * // Get one Privilege
     * const privilege = await prisma.privilege.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends PrivilegeFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, PrivilegeFindFirstArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first Privilege that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeFindFirstOrThrowArgs} args - Arguments to find a Privilege
     * @example
     * // Get one Privilege
     * const privilege = await prisma.privilege.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends PrivilegeFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, PrivilegeFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more Privileges that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeFindManyArgs=} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Privileges
     * const privileges = await prisma.privilege.findMany()
     * 
     * // Get first 10 Privileges
     * const privileges = await prisma.privilege.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const privilegeWithIdOnly = await prisma.privilege.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends PrivilegeFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PrivilegeFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a Privilege.
     * @param {PrivilegeCreateArgs} args - Arguments to create a Privilege.
     * @example
     * // Create one Privilege
     * const Privilege = await prisma.privilege.create({
     *   data: {
     *     // ... data to create a Privilege
     *   }
     * })
     * 
    **/
    create<T extends PrivilegeCreateArgs<ExtArgs>>(
      args: SelectSubset<T, PrivilegeCreateArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many Privileges.
     *     @param {PrivilegeCreateManyArgs} args - Arguments to create many Privileges.
     *     @example
     *     // Create many Privileges
     *     const privilege = await prisma.privilege.createMany({
     *       data: {
     *         // ... provide data here
     *       }
     *     })
     *     
    **/
    createMany<T extends PrivilegeCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PrivilegeCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Privilege.
     * @param {PrivilegeDeleteArgs} args - Arguments to delete one Privilege.
     * @example
     * // Delete one Privilege
     * const Privilege = await prisma.privilege.delete({
     *   where: {
     *     // ... filter to delete one Privilege
     *   }
     * })
     * 
    **/
    delete<T extends PrivilegeDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, PrivilegeDeleteArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one Privilege.
     * @param {PrivilegeUpdateArgs} args - Arguments to update one Privilege.
     * @example
     * // Update one Privilege
     * const privilege = await prisma.privilege.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends PrivilegeUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, PrivilegeUpdateArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more Privileges.
     * @param {PrivilegeDeleteManyArgs} args - Arguments to filter Privileges to delete.
     * @example
     * // Delete a few Privileges
     * const { count } = await prisma.privilege.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends PrivilegeDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, PrivilegeDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Privileges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Privileges
     * const privilege = await prisma.privilege.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends PrivilegeUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, PrivilegeUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Privilege.
     * @param {PrivilegeUpsertArgs} args - Arguments to update or create a Privilege.
     * @example
     * // Update or create a Privilege
     * const privilege = await prisma.privilege.upsert({
     *   create: {
     *     // ... data to create a Privilege
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Privilege we want to update
     *   }
     * })
    **/
    upsert<T extends PrivilegeUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, PrivilegeUpsertArgs<ExtArgs>>
    ): Prisma__PrivilegeClient<$Result.GetResult<Prisma.$PrivilegePayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of Privileges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeCountArgs} args - Arguments to filter Privileges to count.
     * @example
     * // Count the number of Privileges
     * const count = await prisma.privilege.count({
     *   where: {
     *     // ... the filter for the Privileges we want to count
     *   }
     * })
    **/
    count<T extends PrivilegeCountArgs>(
      args?: Subset<T, PrivilegeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PrivilegeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Privilege.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PrivilegeAggregateArgs>(args: Subset<T, PrivilegeAggregateArgs>): Prisma.PrismaPromise<GetPrivilegeAggregateType<T>>

    /**
     * Group by Privilege.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PrivilegeGroupByArgs} args - Group by arguments.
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
      T extends PrivilegeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PrivilegeGroupByArgs['orderBy'] }
        : { orderBy?: PrivilegeGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PrivilegeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPrivilegeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Privilege model
   */
  readonly fields: PrivilegeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Privilege.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PrivilegeClient<T, Null = never, ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';

    userApplications<T extends Privilege$userApplicationsArgs<ExtArgs> = {}>(args?: Subset<T, Privilege$userApplicationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserApplicationPayload<ExtArgs>, T, 'findMany'> | Null>;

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
   * Fields of the Privilege model
   */ 
  interface PrivilegeFieldRefs {
    readonly id: FieldRef<"Privilege", 'Int'>
    readonly name: FieldRef<"Privilege", 'String'>
    readonly createdAT: FieldRef<"Privilege", 'DateTime'>
  }
    

  // Custom InputTypes

  /**
   * Privilege findUnique
   */
  export type PrivilegeFindUniqueArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * Filter, which Privilege to fetch.
     */
    where: PrivilegeWhereUniqueInput
  }


  /**
   * Privilege findUniqueOrThrow
   */
  export type PrivilegeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * Filter, which Privilege to fetch.
     */
    where: PrivilegeWhereUniqueInput
  }


  /**
   * Privilege findFirst
   */
  export type PrivilegeFindFirstArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * Filter, which Privilege to fetch.
     */
    where?: PrivilegeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Privileges to fetch.
     */
    orderBy?: PrivilegeOrderByWithRelationInput | PrivilegeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Privileges.
     */
    cursor?: PrivilegeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Privileges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Privileges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Privileges.
     */
    distinct?: PrivilegeScalarFieldEnum | PrivilegeScalarFieldEnum[]
  }


  /**
   * Privilege findFirstOrThrow
   */
  export type PrivilegeFindFirstOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * Filter, which Privilege to fetch.
     */
    where?: PrivilegeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Privileges to fetch.
     */
    orderBy?: PrivilegeOrderByWithRelationInput | PrivilegeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Privileges.
     */
    cursor?: PrivilegeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Privileges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Privileges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Privileges.
     */
    distinct?: PrivilegeScalarFieldEnum | PrivilegeScalarFieldEnum[]
  }


  /**
   * Privilege findMany
   */
  export type PrivilegeFindManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * Filter, which Privileges to fetch.
     */
    where?: PrivilegeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Privileges to fetch.
     */
    orderBy?: PrivilegeOrderByWithRelationInput | PrivilegeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Privileges.
     */
    cursor?: PrivilegeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Privileges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Privileges.
     */
    skip?: number
    distinct?: PrivilegeScalarFieldEnum | PrivilegeScalarFieldEnum[]
  }


  /**
   * Privilege create
   */
  export type PrivilegeCreateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * The data needed to create a Privilege.
     */
    data: XOR<PrivilegeCreateInput, PrivilegeUncheckedCreateInput>
  }


  /**
   * Privilege createMany
   */
  export type PrivilegeCreateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Privileges.
     */
    data: PrivilegeCreateManyInput | PrivilegeCreateManyInput[]
    skipDuplicates?: boolean
  }


  /**
   * Privilege update
   */
  export type PrivilegeUpdateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * The data needed to update a Privilege.
     */
    data: XOR<PrivilegeUpdateInput, PrivilegeUncheckedUpdateInput>
    /**
     * Choose, which Privilege to update.
     */
    where: PrivilegeWhereUniqueInput
  }


  /**
   * Privilege updateMany
   */
  export type PrivilegeUpdateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Privileges.
     */
    data: XOR<PrivilegeUpdateManyMutationInput, PrivilegeUncheckedUpdateManyInput>
    /**
     * Filter which Privileges to update
     */
    where?: PrivilegeWhereInput
  }


  /**
   * Privilege upsert
   */
  export type PrivilegeUpsertArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * The filter to search for the Privilege to update in case it exists.
     */
    where: PrivilegeWhereUniqueInput
    /**
     * In case the Privilege found by the `where` argument doesn't exist, create a new Privilege with this data.
     */
    create: XOR<PrivilegeCreateInput, PrivilegeUncheckedCreateInput>
    /**
     * In case the Privilege was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PrivilegeUpdateInput, PrivilegeUncheckedUpdateInput>
  }


  /**
   * Privilege delete
   */
  export type PrivilegeDeleteArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
    /**
     * Filter which Privilege to delete.
     */
    where: PrivilegeWhereUniqueInput
  }


  /**
   * Privilege deleteMany
   */
  export type PrivilegeDeleteManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which Privileges to delete
     */
    where?: PrivilegeWhereInput
  }


  /**
   * Privilege.userApplications
   */
  export type Privilege$userApplicationsArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserApplication
     */
    select?: UserApplicationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: UserApplicationInclude<ExtArgs> | null
    where?: UserApplicationWhereInput
    orderBy?: UserApplicationOrderByWithRelationInput | UserApplicationOrderByWithRelationInput[]
    cursor?: UserApplicationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserApplicationScalarFieldEnum | UserApplicationScalarFieldEnum[]
  }


  /**
   * Privilege without action
   */
  export type PrivilegeDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Privilege
     */
    select?: PrivilegeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well.
     */
    include?: PrivilegeInclude<ExtArgs> | null
  }



  /**
   * Model AuthorizedIp
   */

  export type AggregateAuthorizedIp = {
    _count: AuthorizedIpCountAggregateOutputType | null
    _avg: AuthorizedIpAvgAggregateOutputType | null
    _sum: AuthorizedIpSumAggregateOutputType | null
    _min: AuthorizedIpMinAggregateOutputType | null
    _max: AuthorizedIpMaxAggregateOutputType | null
  }

  export type AuthorizedIpAvgAggregateOutputType = {
    id: number | null
  }

  export type AuthorizedIpSumAggregateOutputType = {
    id: number | null
  }

  export type AuthorizedIpMinAggregateOutputType = {
    id: number | null
    ip: string | null
    createdAT: Date | null
  }

  export type AuthorizedIpMaxAggregateOutputType = {
    id: number | null
    ip: string | null
    createdAT: Date | null
  }

  export type AuthorizedIpCountAggregateOutputType = {
    id: number
    ip: number
    createdAT: number
    _all: number
  }


  export type AuthorizedIpAvgAggregateInputType = {
    id?: true
  }

  export type AuthorizedIpSumAggregateInputType = {
    id?: true
  }

  export type AuthorizedIpMinAggregateInputType = {
    id?: true
    ip?: true
    createdAT?: true
  }

  export type AuthorizedIpMaxAggregateInputType = {
    id?: true
    ip?: true
    createdAT?: true
  }

  export type AuthorizedIpCountAggregateInputType = {
    id?: true
    ip?: true
    createdAT?: true
    _all?: true
  }

  export type AuthorizedIpAggregateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuthorizedIp to aggregate.
     */
    where?: AuthorizedIpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthorizedIps to fetch.
     */
    orderBy?: AuthorizedIpOrderByWithRelationInput | AuthorizedIpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuthorizedIpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthorizedIps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthorizedIps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuthorizedIps
    **/
    _count?: true | AuthorizedIpCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AuthorizedIpAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AuthorizedIpSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuthorizedIpMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuthorizedIpMaxAggregateInputType
  }

  export type GetAuthorizedIpAggregateType<T extends AuthorizedIpAggregateArgs> = {
        [P in keyof T & keyof AggregateAuthorizedIp]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuthorizedIp[P]>
      : GetScalarType<T[P], AggregateAuthorizedIp[P]>
  }




  export type AuthorizedIpGroupByArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    where?: AuthorizedIpWhereInput
    orderBy?: AuthorizedIpOrderByWithAggregationInput | AuthorizedIpOrderByWithAggregationInput[]
    by: AuthorizedIpScalarFieldEnum[] | AuthorizedIpScalarFieldEnum
    having?: AuthorizedIpScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuthorizedIpCountAggregateInputType | true
    _avg?: AuthorizedIpAvgAggregateInputType
    _sum?: AuthorizedIpSumAggregateInputType
    _min?: AuthorizedIpMinAggregateInputType
    _max?: AuthorizedIpMaxAggregateInputType
  }

  export type AuthorizedIpGroupByOutputType = {
    id: number
    ip: string
    createdAT: Date
    _count: AuthorizedIpCountAggregateOutputType | null
    _avg: AuthorizedIpAvgAggregateOutputType | null
    _sum: AuthorizedIpSumAggregateOutputType | null
    _min: AuthorizedIpMinAggregateOutputType | null
    _max: AuthorizedIpMaxAggregateOutputType | null
  }

  type GetAuthorizedIpGroupByPayload<T extends AuthorizedIpGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuthorizedIpGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuthorizedIpGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuthorizedIpGroupByOutputType[P]>
            : GetScalarType<T[P], AuthorizedIpGroupByOutputType[P]>
        }
      >
    >


  export type AuthorizedIpSelect<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    ip?: boolean
    createdAT?: boolean
  }, ExtArgs["result"]["authorizedIp"]>

  export type AuthorizedIpSelectScalar = {
    id?: boolean
    ip?: boolean
    createdAT?: boolean
  }


  export type $AuthorizedIpPayload<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    name: "AuthorizedIp"
    objects: {}
    scalars: $Extensions.GetResult<{
      id: number
      ip: string
      createdAT: Date
    }, ExtArgs["result"]["authorizedIp"]>
    composites: {}
  }


  type AuthorizedIpGetPayload<S extends boolean | null | undefined | AuthorizedIpDefaultArgs> = $Result.GetResult<Prisma.$AuthorizedIpPayload, S>

  type AuthorizedIpCountArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = 
    Omit<AuthorizedIpFindManyArgs, 'select' | 'include'> & {
      select?: AuthorizedIpCountAggregateInputType | true
    }

  export interface AuthorizedIpDelegate<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuthorizedIp'], meta: { name: 'AuthorizedIp' } }
    /**
     * Find zero or one AuthorizedIp that matches the filter.
     * @param {AuthorizedIpFindUniqueArgs} args - Arguments to find a AuthorizedIp
     * @example
     * // Get one AuthorizedIp
     * const authorizedIp = await prisma.authorizedIp.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUnique<T extends AuthorizedIpFindUniqueArgs<ExtArgs>>(
      args: SelectSubset<T, AuthorizedIpFindUniqueArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'findUnique'> | null, null, ExtArgs>

    /**
     * Find one AuthorizedIp that matches the filter or throw an error  with `error.code='P2025'` 
     *     if no matches were found.
     * @param {AuthorizedIpFindUniqueOrThrowArgs} args - Arguments to find a AuthorizedIp
     * @example
     * // Get one AuthorizedIp
     * const authorizedIp = await prisma.authorizedIp.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findUniqueOrThrow<T extends AuthorizedIpFindUniqueOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, AuthorizedIpFindUniqueOrThrowArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'findUniqueOrThrow'>, never, ExtArgs>

    /**
     * Find the first AuthorizedIp that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpFindFirstArgs} args - Arguments to find a AuthorizedIp
     * @example
     * // Get one AuthorizedIp
     * const authorizedIp = await prisma.authorizedIp.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirst<T extends AuthorizedIpFindFirstArgs<ExtArgs>>(
      args?: SelectSubset<T, AuthorizedIpFindFirstArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'findFirst'> | null, null, ExtArgs>

    /**
     * Find the first AuthorizedIp that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpFindFirstOrThrowArgs} args - Arguments to find a AuthorizedIp
     * @example
     * // Get one AuthorizedIp
     * const authorizedIp = await prisma.authorizedIp.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
    **/
    findFirstOrThrow<T extends AuthorizedIpFindFirstOrThrowArgs<ExtArgs>>(
      args?: SelectSubset<T, AuthorizedIpFindFirstOrThrowArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'findFirstOrThrow'>, never, ExtArgs>

    /**
     * Find zero or more AuthorizedIps that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpFindManyArgs=} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuthorizedIps
     * const authorizedIps = await prisma.authorizedIp.findMany()
     * 
     * // Get first 10 AuthorizedIps
     * const authorizedIps = await prisma.authorizedIp.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const authorizedIpWithIdOnly = await prisma.authorizedIp.findMany({ select: { id: true } })
     * 
    **/
    findMany<T extends AuthorizedIpFindManyArgs<ExtArgs>>(
      args?: SelectSubset<T, AuthorizedIpFindManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'findMany'>>

    /**
     * Create a AuthorizedIp.
     * @param {AuthorizedIpCreateArgs} args - Arguments to create a AuthorizedIp.
     * @example
     * // Create one AuthorizedIp
     * const AuthorizedIp = await prisma.authorizedIp.create({
     *   data: {
     *     // ... data to create a AuthorizedIp
     *   }
     * })
     * 
    **/
    create<T extends AuthorizedIpCreateArgs<ExtArgs>>(
      args: SelectSubset<T, AuthorizedIpCreateArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'create'>, never, ExtArgs>

    /**
     * Create many AuthorizedIps.
     *     @param {AuthorizedIpCreateManyArgs} args - Arguments to create many AuthorizedIps.
     *     @example
     *     // Create many AuthorizedIps
     *     const authorizedIp = await prisma.authorizedIp.createMany({
     *       data: {
     *         // ... provide data here
     *       }
     *     })
     *     
    **/
    createMany<T extends AuthorizedIpCreateManyArgs<ExtArgs>>(
      args?: SelectSubset<T, AuthorizedIpCreateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a AuthorizedIp.
     * @param {AuthorizedIpDeleteArgs} args - Arguments to delete one AuthorizedIp.
     * @example
     * // Delete one AuthorizedIp
     * const AuthorizedIp = await prisma.authorizedIp.delete({
     *   where: {
     *     // ... filter to delete one AuthorizedIp
     *   }
     * })
     * 
    **/
    delete<T extends AuthorizedIpDeleteArgs<ExtArgs>>(
      args: SelectSubset<T, AuthorizedIpDeleteArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'delete'>, never, ExtArgs>

    /**
     * Update one AuthorizedIp.
     * @param {AuthorizedIpUpdateArgs} args - Arguments to update one AuthorizedIp.
     * @example
     * // Update one AuthorizedIp
     * const authorizedIp = await prisma.authorizedIp.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    update<T extends AuthorizedIpUpdateArgs<ExtArgs>>(
      args: SelectSubset<T, AuthorizedIpUpdateArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'update'>, never, ExtArgs>

    /**
     * Delete zero or more AuthorizedIps.
     * @param {AuthorizedIpDeleteManyArgs} args - Arguments to filter AuthorizedIps to delete.
     * @example
     * // Delete a few AuthorizedIps
     * const { count } = await prisma.authorizedIp.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
    **/
    deleteMany<T extends AuthorizedIpDeleteManyArgs<ExtArgs>>(
      args?: SelectSubset<T, AuthorizedIpDeleteManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuthorizedIps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuthorizedIps
     * const authorizedIp = await prisma.authorizedIp.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
    **/
    updateMany<T extends AuthorizedIpUpdateManyArgs<ExtArgs>>(
      args: SelectSubset<T, AuthorizedIpUpdateManyArgs<ExtArgs>>
    ): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuthorizedIp.
     * @param {AuthorizedIpUpsertArgs} args - Arguments to update or create a AuthorizedIp.
     * @example
     * // Update or create a AuthorizedIp
     * const authorizedIp = await prisma.authorizedIp.upsert({
     *   create: {
     *     // ... data to create a AuthorizedIp
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuthorizedIp we want to update
     *   }
     * })
    **/
    upsert<T extends AuthorizedIpUpsertArgs<ExtArgs>>(
      args: SelectSubset<T, AuthorizedIpUpsertArgs<ExtArgs>>
    ): Prisma__AuthorizedIpClient<$Result.GetResult<Prisma.$AuthorizedIpPayload<ExtArgs>, T, 'upsert'>, never, ExtArgs>

    /**
     * Count the number of AuthorizedIps.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpCountArgs} args - Arguments to filter AuthorizedIps to count.
     * @example
     * // Count the number of AuthorizedIps
     * const count = await prisma.authorizedIp.count({
     *   where: {
     *     // ... the filter for the AuthorizedIps we want to count
     *   }
     * })
    **/
    count<T extends AuthorizedIpCountArgs>(
      args?: Subset<T, AuthorizedIpCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuthorizedIpCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuthorizedIp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AuthorizedIpAggregateArgs>(args: Subset<T, AuthorizedIpAggregateArgs>): Prisma.PrismaPromise<GetAuthorizedIpAggregateType<T>>

    /**
     * Group by AuthorizedIp.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthorizedIpGroupByArgs} args - Group by arguments.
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
      T extends AuthorizedIpGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuthorizedIpGroupByArgs['orderBy'] }
        : { orderBy?: AuthorizedIpGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AuthorizedIpGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuthorizedIpGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuthorizedIp model
   */
  readonly fields: AuthorizedIpFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuthorizedIp.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuthorizedIpClient<T, Null = never, ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: 'PrismaPromise';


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
   * Fields of the AuthorizedIp model
   */ 
  interface AuthorizedIpFieldRefs {
    readonly id: FieldRef<"AuthorizedIp", 'Int'>
    readonly ip: FieldRef<"AuthorizedIp", 'String'>
    readonly createdAT: FieldRef<"AuthorizedIp", 'DateTime'>
  }
    

  // Custom InputTypes

  /**
   * AuthorizedIp findUnique
   */
  export type AuthorizedIpFindUniqueArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * Filter, which AuthorizedIp to fetch.
     */
    where: AuthorizedIpWhereUniqueInput
  }


  /**
   * AuthorizedIp findUniqueOrThrow
   */
  export type AuthorizedIpFindUniqueOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * Filter, which AuthorizedIp to fetch.
     */
    where: AuthorizedIpWhereUniqueInput
  }


  /**
   * AuthorizedIp findFirst
   */
  export type AuthorizedIpFindFirstArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * Filter, which AuthorizedIp to fetch.
     */
    where?: AuthorizedIpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthorizedIps to fetch.
     */
    orderBy?: AuthorizedIpOrderByWithRelationInput | AuthorizedIpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuthorizedIps.
     */
    cursor?: AuthorizedIpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthorizedIps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthorizedIps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuthorizedIps.
     */
    distinct?: AuthorizedIpScalarFieldEnum | AuthorizedIpScalarFieldEnum[]
  }


  /**
   * AuthorizedIp findFirstOrThrow
   */
  export type AuthorizedIpFindFirstOrThrowArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * Filter, which AuthorizedIp to fetch.
     */
    where?: AuthorizedIpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthorizedIps to fetch.
     */
    orderBy?: AuthorizedIpOrderByWithRelationInput | AuthorizedIpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuthorizedIps.
     */
    cursor?: AuthorizedIpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthorizedIps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthorizedIps.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuthorizedIps.
     */
    distinct?: AuthorizedIpScalarFieldEnum | AuthorizedIpScalarFieldEnum[]
  }


  /**
   * AuthorizedIp findMany
   */
  export type AuthorizedIpFindManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * Filter, which AuthorizedIps to fetch.
     */
    where?: AuthorizedIpWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthorizedIps to fetch.
     */
    orderBy?: AuthorizedIpOrderByWithRelationInput | AuthorizedIpOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuthorizedIps.
     */
    cursor?: AuthorizedIpWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthorizedIps from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthorizedIps.
     */
    skip?: number
    distinct?: AuthorizedIpScalarFieldEnum | AuthorizedIpScalarFieldEnum[]
  }


  /**
   * AuthorizedIp create
   */
  export type AuthorizedIpCreateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * The data needed to create a AuthorizedIp.
     */
    data: XOR<AuthorizedIpCreateInput, AuthorizedIpUncheckedCreateInput>
  }


  /**
   * AuthorizedIp createMany
   */
  export type AuthorizedIpCreateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuthorizedIps.
     */
    data: AuthorizedIpCreateManyInput | AuthorizedIpCreateManyInput[]
    skipDuplicates?: boolean
  }


  /**
   * AuthorizedIp update
   */
  export type AuthorizedIpUpdateArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * The data needed to update a AuthorizedIp.
     */
    data: XOR<AuthorizedIpUpdateInput, AuthorizedIpUncheckedUpdateInput>
    /**
     * Choose, which AuthorizedIp to update.
     */
    where: AuthorizedIpWhereUniqueInput
  }


  /**
   * AuthorizedIp updateMany
   */
  export type AuthorizedIpUpdateManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuthorizedIps.
     */
    data: XOR<AuthorizedIpUpdateManyMutationInput, AuthorizedIpUncheckedUpdateManyInput>
    /**
     * Filter which AuthorizedIps to update
     */
    where?: AuthorizedIpWhereInput
  }


  /**
   * AuthorizedIp upsert
   */
  export type AuthorizedIpUpsertArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * The filter to search for the AuthorizedIp to update in case it exists.
     */
    where: AuthorizedIpWhereUniqueInput
    /**
     * In case the AuthorizedIp found by the `where` argument doesn't exist, create a new AuthorizedIp with this data.
     */
    create: XOR<AuthorizedIpCreateInput, AuthorizedIpUncheckedCreateInput>
    /**
     * In case the AuthorizedIp was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuthorizedIpUpdateInput, AuthorizedIpUncheckedUpdateInput>
  }


  /**
   * AuthorizedIp delete
   */
  export type AuthorizedIpDeleteArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
    /**
     * Filter which AuthorizedIp to delete.
     */
    where: AuthorizedIpWhereUniqueInput
  }


  /**
   * AuthorizedIp deleteMany
   */
  export type AuthorizedIpDeleteManyArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuthorizedIps to delete
     */
    where?: AuthorizedIpWhereInput
  }


  /**
   * AuthorizedIp without action
   */
  export type AuthorizedIpDefaultArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthorizedIp
     */
    select?: AuthorizedIpSelect<ExtArgs> | null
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


  export const UserApplicationScalarFieldEnum: {
    id: 'id',
    applicationId: 'applicationId',
    applicationSecret: 'applicationSecret',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type UserApplicationScalarFieldEnum = (typeof UserApplicationScalarFieldEnum)[keyof typeof UserApplicationScalarFieldEnum]


  export const PrivilegeScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAT: 'createdAT'
  };

  export type PrivilegeScalarFieldEnum = (typeof PrivilegeScalarFieldEnum)[keyof typeof PrivilegeScalarFieldEnum]


  export const AuthorizedIpScalarFieldEnum: {
    id: 'id',
    ip: 'ip',
    createdAT: 'createdAT'
  };

  export type AuthorizedIpScalarFieldEnum = (typeof AuthorizedIpScalarFieldEnum)[keyof typeof AuthorizedIpScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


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
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserApplicationWhereInput = {
    AND?: UserApplicationWhereInput | UserApplicationWhereInput[]
    OR?: UserApplicationWhereInput[]
    NOT?: UserApplicationWhereInput | UserApplicationWhereInput[]
    id?: IntFilter<"UserApplication"> | number
    applicationId?: StringFilter<"UserApplication"> | string
    applicationSecret?: StringFilter<"UserApplication"> | string
    description?: StringFilter<"UserApplication"> | string
    createdAt?: DateTimeFilter<"UserApplication"> | Date | string
    privileges?: PrivilegeListRelationFilter
  }

  export type UserApplicationOrderByWithRelationInput = {
    id?: SortOrder
    applicationId?: SortOrder
    applicationSecret?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    privileges?: PrivilegeOrderByRelationAggregateInput
  }

  export type UserApplicationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    applicationId?: string
    AND?: UserApplicationWhereInput | UserApplicationWhereInput[]
    OR?: UserApplicationWhereInput[]
    NOT?: UserApplicationWhereInput | UserApplicationWhereInput[]
    applicationSecret?: StringFilter<"UserApplication"> | string
    description?: StringFilter<"UserApplication"> | string
    createdAt?: DateTimeFilter<"UserApplication"> | Date | string
    privileges?: PrivilegeListRelationFilter
  }, "id" | "applicationId">

  export type UserApplicationOrderByWithAggregationInput = {
    id?: SortOrder
    applicationId?: SortOrder
    applicationSecret?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    _count?: UserApplicationCountOrderByAggregateInput
    _avg?: UserApplicationAvgOrderByAggregateInput
    _max?: UserApplicationMaxOrderByAggregateInput
    _min?: UserApplicationMinOrderByAggregateInput
    _sum?: UserApplicationSumOrderByAggregateInput
  }

  export type UserApplicationScalarWhereWithAggregatesInput = {
    AND?: UserApplicationScalarWhereWithAggregatesInput | UserApplicationScalarWhereWithAggregatesInput[]
    OR?: UserApplicationScalarWhereWithAggregatesInput[]
    NOT?: UserApplicationScalarWhereWithAggregatesInput | UserApplicationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"UserApplication"> | number
    applicationId?: StringWithAggregatesFilter<"UserApplication"> | string
    applicationSecret?: StringWithAggregatesFilter<"UserApplication"> | string
    description?: StringWithAggregatesFilter<"UserApplication"> | string
    createdAt?: DateTimeWithAggregatesFilter<"UserApplication"> | Date | string
  }

  export type PrivilegeWhereInput = {
    AND?: PrivilegeWhereInput | PrivilegeWhereInput[]
    OR?: PrivilegeWhereInput[]
    NOT?: PrivilegeWhereInput | PrivilegeWhereInput[]
    id?: IntFilter<"Privilege"> | number
    name?: StringFilter<"Privilege"> | string
    createdAT?: DateTimeFilter<"Privilege"> | Date | string
    userApplications?: UserApplicationListRelationFilter
  }

  export type PrivilegeOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAT?: SortOrder
    userApplications?: UserApplicationOrderByRelationAggregateInput
  }

  export type PrivilegeWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: PrivilegeWhereInput | PrivilegeWhereInput[]
    OR?: PrivilegeWhereInput[]
    NOT?: PrivilegeWhereInput | PrivilegeWhereInput[]
    createdAT?: DateTimeFilter<"Privilege"> | Date | string
    userApplications?: UserApplicationListRelationFilter
  }, "id" | "name">

  export type PrivilegeOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAT?: SortOrder
    _count?: PrivilegeCountOrderByAggregateInput
    _avg?: PrivilegeAvgOrderByAggregateInput
    _max?: PrivilegeMaxOrderByAggregateInput
    _min?: PrivilegeMinOrderByAggregateInput
    _sum?: PrivilegeSumOrderByAggregateInput
  }

  export type PrivilegeScalarWhereWithAggregatesInput = {
    AND?: PrivilegeScalarWhereWithAggregatesInput | PrivilegeScalarWhereWithAggregatesInput[]
    OR?: PrivilegeScalarWhereWithAggregatesInput[]
    NOT?: PrivilegeScalarWhereWithAggregatesInput | PrivilegeScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Privilege"> | number
    name?: StringWithAggregatesFilter<"Privilege"> | string
    createdAT?: DateTimeWithAggregatesFilter<"Privilege"> | Date | string
  }

  export type AuthorizedIpWhereInput = {
    AND?: AuthorizedIpWhereInput | AuthorizedIpWhereInput[]
    OR?: AuthorizedIpWhereInput[]
    NOT?: AuthorizedIpWhereInput | AuthorizedIpWhereInput[]
    id?: IntFilter<"AuthorizedIp"> | number
    ip?: StringFilter<"AuthorizedIp"> | string
    createdAT?: DateTimeFilter<"AuthorizedIp"> | Date | string
  }

  export type AuthorizedIpOrderByWithRelationInput = {
    id?: SortOrder
    ip?: SortOrder
    createdAT?: SortOrder
  }

  export type AuthorizedIpWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    ip?: string
    AND?: AuthorizedIpWhereInput | AuthorizedIpWhereInput[]
    OR?: AuthorizedIpWhereInput[]
    NOT?: AuthorizedIpWhereInput | AuthorizedIpWhereInput[]
    createdAT?: DateTimeFilter<"AuthorizedIp"> | Date | string
  }, "id" | "ip">

  export type AuthorizedIpOrderByWithAggregationInput = {
    id?: SortOrder
    ip?: SortOrder
    createdAT?: SortOrder
    _count?: AuthorizedIpCountOrderByAggregateInput
    _avg?: AuthorizedIpAvgOrderByAggregateInput
    _max?: AuthorizedIpMaxOrderByAggregateInput
    _min?: AuthorizedIpMinOrderByAggregateInput
    _sum?: AuthorizedIpSumOrderByAggregateInput
  }

  export type AuthorizedIpScalarWhereWithAggregatesInput = {
    AND?: AuthorizedIpScalarWhereWithAggregatesInput | AuthorizedIpScalarWhereWithAggregatesInput[]
    OR?: AuthorizedIpScalarWhereWithAggregatesInput[]
    NOT?: AuthorizedIpScalarWhereWithAggregatesInput | AuthorizedIpScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AuthorizedIp"> | number
    ip?: StringWithAggregatesFilter<"AuthorizedIp"> | string
    createdAT?: DateTimeWithAggregatesFilter<"AuthorizedIp"> | Date | string
  }

  export type UserApplicationCreateInput = {
    applicationId: string
    applicationSecret?: string
    description?: string
    createdAt?: Date | string
    privileges?: PrivilegeCreateNestedManyWithoutUserApplicationsInput
  }

  export type UserApplicationUncheckedCreateInput = {
    id?: number
    applicationId: string
    applicationSecret?: string
    description?: string
    createdAt?: Date | string
    privileges?: PrivilegeUncheckedCreateNestedManyWithoutUserApplicationsInput
  }

  export type UserApplicationUpdateInput = {
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    privileges?: PrivilegeUpdateManyWithoutUserApplicationsNestedInput
  }

  export type UserApplicationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    privileges?: PrivilegeUncheckedUpdateManyWithoutUserApplicationsNestedInput
  }

  export type UserApplicationCreateManyInput = {
    id?: number
    applicationId: string
    applicationSecret?: string
    description?: string
    createdAt?: Date | string
  }

  export type UserApplicationUpdateManyMutationInput = {
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserApplicationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PrivilegeCreateInput = {
    name: string
    createdAT?: Date | string
    userApplications?: UserApplicationCreateNestedManyWithoutPrivilegesInput
  }

  export type PrivilegeUncheckedCreateInput = {
    id?: number
    name: string
    createdAT?: Date | string
    userApplications?: UserApplicationUncheckedCreateNestedManyWithoutPrivilegesInput
  }

  export type PrivilegeUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    userApplications?: UserApplicationUpdateManyWithoutPrivilegesNestedInput
  }

  export type PrivilegeUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
    userApplications?: UserApplicationUncheckedUpdateManyWithoutPrivilegesNestedInput
  }

  export type PrivilegeCreateManyInput = {
    id?: number
    name: string
    createdAT?: Date | string
  }

  export type PrivilegeUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PrivilegeUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthorizedIpCreateInput = {
    ip: string
    createdAT?: Date | string
  }

  export type AuthorizedIpUncheckedCreateInput = {
    id?: number
    ip: string
    createdAT?: Date | string
  }

  export type AuthorizedIpUpdateInput = {
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthorizedIpUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthorizedIpCreateManyInput = {
    id?: number
    ip: string
    createdAT?: Date | string
  }

  export type AuthorizedIpUpdateManyMutationInput = {
    ip?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthorizedIpUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    ip?: StringFieldUpdateOperationsInput | string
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

  export type PrivilegeListRelationFilter = {
    every?: PrivilegeWhereInput
    some?: PrivilegeWhereInput
    none?: PrivilegeWhereInput
  }

  export type PrivilegeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserApplicationCountOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    applicationSecret?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type UserApplicationAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserApplicationMaxOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    applicationSecret?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type UserApplicationMinOrderByAggregateInput = {
    id?: SortOrder
    applicationId?: SortOrder
    applicationSecret?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type UserApplicationSumOrderByAggregateInput = {
    id?: SortOrder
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

  export type UserApplicationListRelationFilter = {
    every?: UserApplicationWhereInput
    some?: UserApplicationWhereInput
    none?: UserApplicationWhereInput
  }

  export type UserApplicationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PrivilegeCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAT?: SortOrder
  }

  export type PrivilegeAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PrivilegeMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAT?: SortOrder
  }

  export type PrivilegeMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAT?: SortOrder
  }

  export type PrivilegeSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AuthorizedIpCountOrderByAggregateInput = {
    id?: SortOrder
    ip?: SortOrder
    createdAT?: SortOrder
  }

  export type AuthorizedIpAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type AuthorizedIpMaxOrderByAggregateInput = {
    id?: SortOrder
    ip?: SortOrder
    createdAT?: SortOrder
  }

  export type AuthorizedIpMinOrderByAggregateInput = {
    id?: SortOrder
    ip?: SortOrder
    createdAT?: SortOrder
  }

  export type AuthorizedIpSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type PrivilegeCreateNestedManyWithoutUserApplicationsInput = {
    create?: XOR<PrivilegeCreateWithoutUserApplicationsInput, PrivilegeUncheckedCreateWithoutUserApplicationsInput> | PrivilegeCreateWithoutUserApplicationsInput[] | PrivilegeUncheckedCreateWithoutUserApplicationsInput[]
    connectOrCreate?: PrivilegeCreateOrConnectWithoutUserApplicationsInput | PrivilegeCreateOrConnectWithoutUserApplicationsInput[]
    connect?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
  }

  export type PrivilegeUncheckedCreateNestedManyWithoutUserApplicationsInput = {
    create?: XOR<PrivilegeCreateWithoutUserApplicationsInput, PrivilegeUncheckedCreateWithoutUserApplicationsInput> | PrivilegeCreateWithoutUserApplicationsInput[] | PrivilegeUncheckedCreateWithoutUserApplicationsInput[]
    connectOrCreate?: PrivilegeCreateOrConnectWithoutUserApplicationsInput | PrivilegeCreateOrConnectWithoutUserApplicationsInput[]
    connect?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type PrivilegeUpdateManyWithoutUserApplicationsNestedInput = {
    create?: XOR<PrivilegeCreateWithoutUserApplicationsInput, PrivilegeUncheckedCreateWithoutUserApplicationsInput> | PrivilegeCreateWithoutUserApplicationsInput[] | PrivilegeUncheckedCreateWithoutUserApplicationsInput[]
    connectOrCreate?: PrivilegeCreateOrConnectWithoutUserApplicationsInput | PrivilegeCreateOrConnectWithoutUserApplicationsInput[]
    upsert?: PrivilegeUpsertWithWhereUniqueWithoutUserApplicationsInput | PrivilegeUpsertWithWhereUniqueWithoutUserApplicationsInput[]
    set?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    disconnect?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    delete?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    connect?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    update?: PrivilegeUpdateWithWhereUniqueWithoutUserApplicationsInput | PrivilegeUpdateWithWhereUniqueWithoutUserApplicationsInput[]
    updateMany?: PrivilegeUpdateManyWithWhereWithoutUserApplicationsInput | PrivilegeUpdateManyWithWhereWithoutUserApplicationsInput[]
    deleteMany?: PrivilegeScalarWhereInput | PrivilegeScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PrivilegeUncheckedUpdateManyWithoutUserApplicationsNestedInput = {
    create?: XOR<PrivilegeCreateWithoutUserApplicationsInput, PrivilegeUncheckedCreateWithoutUserApplicationsInput> | PrivilegeCreateWithoutUserApplicationsInput[] | PrivilegeUncheckedCreateWithoutUserApplicationsInput[]
    connectOrCreate?: PrivilegeCreateOrConnectWithoutUserApplicationsInput | PrivilegeCreateOrConnectWithoutUserApplicationsInput[]
    upsert?: PrivilegeUpsertWithWhereUniqueWithoutUserApplicationsInput | PrivilegeUpsertWithWhereUniqueWithoutUserApplicationsInput[]
    set?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    disconnect?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    delete?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    connect?: PrivilegeWhereUniqueInput | PrivilegeWhereUniqueInput[]
    update?: PrivilegeUpdateWithWhereUniqueWithoutUserApplicationsInput | PrivilegeUpdateWithWhereUniqueWithoutUserApplicationsInput[]
    updateMany?: PrivilegeUpdateManyWithWhereWithoutUserApplicationsInput | PrivilegeUpdateManyWithWhereWithoutUserApplicationsInput[]
    deleteMany?: PrivilegeScalarWhereInput | PrivilegeScalarWhereInput[]
  }

  export type UserApplicationCreateNestedManyWithoutPrivilegesInput = {
    create?: XOR<UserApplicationCreateWithoutPrivilegesInput, UserApplicationUncheckedCreateWithoutPrivilegesInput> | UserApplicationCreateWithoutPrivilegesInput[] | UserApplicationUncheckedCreateWithoutPrivilegesInput[]
    connectOrCreate?: UserApplicationCreateOrConnectWithoutPrivilegesInput | UserApplicationCreateOrConnectWithoutPrivilegesInput[]
    connect?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
  }

  export type UserApplicationUncheckedCreateNestedManyWithoutPrivilegesInput = {
    create?: XOR<UserApplicationCreateWithoutPrivilegesInput, UserApplicationUncheckedCreateWithoutPrivilegesInput> | UserApplicationCreateWithoutPrivilegesInput[] | UserApplicationUncheckedCreateWithoutPrivilegesInput[]
    connectOrCreate?: UserApplicationCreateOrConnectWithoutPrivilegesInput | UserApplicationCreateOrConnectWithoutPrivilegesInput[]
    connect?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
  }

  export type UserApplicationUpdateManyWithoutPrivilegesNestedInput = {
    create?: XOR<UserApplicationCreateWithoutPrivilegesInput, UserApplicationUncheckedCreateWithoutPrivilegesInput> | UserApplicationCreateWithoutPrivilegesInput[] | UserApplicationUncheckedCreateWithoutPrivilegesInput[]
    connectOrCreate?: UserApplicationCreateOrConnectWithoutPrivilegesInput | UserApplicationCreateOrConnectWithoutPrivilegesInput[]
    upsert?: UserApplicationUpsertWithWhereUniqueWithoutPrivilegesInput | UserApplicationUpsertWithWhereUniqueWithoutPrivilegesInput[]
    set?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    disconnect?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    delete?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    connect?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    update?: UserApplicationUpdateWithWhereUniqueWithoutPrivilegesInput | UserApplicationUpdateWithWhereUniqueWithoutPrivilegesInput[]
    updateMany?: UserApplicationUpdateManyWithWhereWithoutPrivilegesInput | UserApplicationUpdateManyWithWhereWithoutPrivilegesInput[]
    deleteMany?: UserApplicationScalarWhereInput | UserApplicationScalarWhereInput[]
  }

  export type UserApplicationUncheckedUpdateManyWithoutPrivilegesNestedInput = {
    create?: XOR<UserApplicationCreateWithoutPrivilegesInput, UserApplicationUncheckedCreateWithoutPrivilegesInput> | UserApplicationCreateWithoutPrivilegesInput[] | UserApplicationUncheckedCreateWithoutPrivilegesInput[]
    connectOrCreate?: UserApplicationCreateOrConnectWithoutPrivilegesInput | UserApplicationCreateOrConnectWithoutPrivilegesInput[]
    upsert?: UserApplicationUpsertWithWhereUniqueWithoutPrivilegesInput | UserApplicationUpsertWithWhereUniqueWithoutPrivilegesInput[]
    set?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    disconnect?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    delete?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    connect?: UserApplicationWhereUniqueInput | UserApplicationWhereUniqueInput[]
    update?: UserApplicationUpdateWithWhereUniqueWithoutPrivilegesInput | UserApplicationUpdateWithWhereUniqueWithoutPrivilegesInput[]
    updateMany?: UserApplicationUpdateManyWithWhereWithoutPrivilegesInput | UserApplicationUpdateManyWithWhereWithoutPrivilegesInput[]
    deleteMany?: UserApplicationScalarWhereInput | UserApplicationScalarWhereInput[]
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

  export type PrivilegeCreateWithoutUserApplicationsInput = {
    name: string
    createdAT?: Date | string
  }

  export type PrivilegeUncheckedCreateWithoutUserApplicationsInput = {
    id?: number
    name: string
    createdAT?: Date | string
  }

  export type PrivilegeCreateOrConnectWithoutUserApplicationsInput = {
    where: PrivilegeWhereUniqueInput
    create: XOR<PrivilegeCreateWithoutUserApplicationsInput, PrivilegeUncheckedCreateWithoutUserApplicationsInput>
  }

  export type PrivilegeUpsertWithWhereUniqueWithoutUserApplicationsInput = {
    where: PrivilegeWhereUniqueInput
    update: XOR<PrivilegeUpdateWithoutUserApplicationsInput, PrivilegeUncheckedUpdateWithoutUserApplicationsInput>
    create: XOR<PrivilegeCreateWithoutUserApplicationsInput, PrivilegeUncheckedCreateWithoutUserApplicationsInput>
  }

  export type PrivilegeUpdateWithWhereUniqueWithoutUserApplicationsInput = {
    where: PrivilegeWhereUniqueInput
    data: XOR<PrivilegeUpdateWithoutUserApplicationsInput, PrivilegeUncheckedUpdateWithoutUserApplicationsInput>
  }

  export type PrivilegeUpdateManyWithWhereWithoutUserApplicationsInput = {
    where: PrivilegeScalarWhereInput
    data: XOR<PrivilegeUpdateManyMutationInput, PrivilegeUncheckedUpdateManyWithoutUserApplicationsInput>
  }

  export type PrivilegeScalarWhereInput = {
    AND?: PrivilegeScalarWhereInput | PrivilegeScalarWhereInput[]
    OR?: PrivilegeScalarWhereInput[]
    NOT?: PrivilegeScalarWhereInput | PrivilegeScalarWhereInput[]
    id?: IntFilter<"Privilege"> | number
    name?: StringFilter<"Privilege"> | string
    createdAT?: DateTimeFilter<"Privilege"> | Date | string
  }

  export type UserApplicationCreateWithoutPrivilegesInput = {
    applicationId: string
    applicationSecret?: string
    description?: string
    createdAt?: Date | string
  }

  export type UserApplicationUncheckedCreateWithoutPrivilegesInput = {
    id?: number
    applicationId: string
    applicationSecret?: string
    description?: string
    createdAt?: Date | string
  }

  export type UserApplicationCreateOrConnectWithoutPrivilegesInput = {
    where: UserApplicationWhereUniqueInput
    create: XOR<UserApplicationCreateWithoutPrivilegesInput, UserApplicationUncheckedCreateWithoutPrivilegesInput>
  }

  export type UserApplicationUpsertWithWhereUniqueWithoutPrivilegesInput = {
    where: UserApplicationWhereUniqueInput
    update: XOR<UserApplicationUpdateWithoutPrivilegesInput, UserApplicationUncheckedUpdateWithoutPrivilegesInput>
    create: XOR<UserApplicationCreateWithoutPrivilegesInput, UserApplicationUncheckedCreateWithoutPrivilegesInput>
  }

  export type UserApplicationUpdateWithWhereUniqueWithoutPrivilegesInput = {
    where: UserApplicationWhereUniqueInput
    data: XOR<UserApplicationUpdateWithoutPrivilegesInput, UserApplicationUncheckedUpdateWithoutPrivilegesInput>
  }

  export type UserApplicationUpdateManyWithWhereWithoutPrivilegesInput = {
    where: UserApplicationScalarWhereInput
    data: XOR<UserApplicationUpdateManyMutationInput, UserApplicationUncheckedUpdateManyWithoutPrivilegesInput>
  }

  export type UserApplicationScalarWhereInput = {
    AND?: UserApplicationScalarWhereInput | UserApplicationScalarWhereInput[]
    OR?: UserApplicationScalarWhereInput[]
    NOT?: UserApplicationScalarWhereInput | UserApplicationScalarWhereInput[]
    id?: IntFilter<"UserApplication"> | number
    applicationId?: StringFilter<"UserApplication"> | string
    applicationSecret?: StringFilter<"UserApplication"> | string
    description?: StringFilter<"UserApplication"> | string
    createdAt?: DateTimeFilter<"UserApplication"> | Date | string
  }

  export type PrivilegeUpdateWithoutUserApplicationsInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PrivilegeUncheckedUpdateWithoutUserApplicationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PrivilegeUncheckedUpdateManyWithoutUserApplicationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAT?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserApplicationUpdateWithoutPrivilegesInput = {
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserApplicationUncheckedUpdateWithoutPrivilegesInput = {
    id?: IntFieldUpdateOperationsInput | number
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserApplicationUncheckedUpdateManyWithoutPrivilegesInput = {
    id?: IntFieldUpdateOperationsInput | number
    applicationId?: StringFieldUpdateOperationsInput | string
    applicationSecret?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use UserApplicationCountOutputTypeDefaultArgs instead
     */
    export type UserApplicationCountOutputTypeArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = UserApplicationCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PrivilegeCountOutputTypeDefaultArgs instead
     */
    export type PrivilegeCountOutputTypeArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = PrivilegeCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserApplicationDefaultArgs instead
     */
    export type UserApplicationArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = UserApplicationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PrivilegeDefaultArgs instead
     */
    export type PrivilegeArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = PrivilegeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AuthorizedIpDefaultArgs instead
     */
    export type AuthorizedIpArgs<ExtArgs extends $Extensions.Args = $Extensions.DefaultArgs> = AuthorizedIpDefaultArgs<ExtArgs>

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
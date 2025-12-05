import { GraphQLResolveInfo } from 'graphql';
import { Context } from '../index.js';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RequireFields<T, K extends keyof T> = Omit<T, K> & { [P in K]-?: NonNullable<T[P]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Cart = {
  __typename?: 'Cart';
  items: Array<CartItem>;
  owner: User;
};

export type CartItem = {
  __typename?: 'CartItem';
  count: Scalars['Int']['output'];
  product: Product;
};

export type CartUpdateError = {
  __typename?: 'CartUpdateError';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type CartUpdateResponse = CartUpdateError | CartUpdateSuccess;

export type CartUpdateSuccess = {
  __typename?: 'CartUpdateSuccess';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
  updatedCart: Cart;
};

export type LoginError = {
  __typename?: 'LoginError';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type LoginResponse = LoginError | LoginSuccess;

export type LoginSuccess = {
  __typename?: 'LoginSuccess';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
  token: Scalars['String']['output'];
  user: User;
};

export type Mutation = {
  __typename?: 'Mutation';
  addToCart?: Maybe<CartUpdateResponse>;
  changeEmail?: Maybe<UserUpdateResponse>;
  changeUsername?: Maybe<UserUpdateResponse>;
  clearCart?: Maybe<CartUpdateResponse>;
  login?: Maybe<LoginResponse>;
  removeFromCart?: Maybe<CartUpdateResponse>;
};


export type MutationAddToCartArgs = {
  count?: Scalars['Int']['input'];
  productId: Scalars['Int']['input'];
  userId: Scalars['Int']['input'];
};


export type MutationChangeEmailArgs = {
  newEmail: Scalars['String']['input'];
  userId: Scalars['Int']['input'];
};


export type MutationChangeUsernameArgs = {
  newUsername: Scalars['String']['input'];
  userId: Scalars['Int']['input'];
};


export type MutationClearCartArgs = {
  userId: Scalars['Int']['input'];
};


export type MutationLoginArgs = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationRemoveFromCartArgs = {
  count?: Scalars['Int']['input'];
  productId: Scalars['Int']['input'];
  userId: Scalars['Int']['input'];
};

export type Product = {
  __typename?: 'Product';
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  price: Scalars['Float']['output'];
};

export type Query = {
  __typename?: 'Query';
  cart?: Maybe<Cart>;
  product?: Maybe<Product>;
  products: Array<Product>;
  user?: Maybe<User>;
  users: Array<User>;
};


export type QueryCartArgs = {
  userId: Scalars['Int']['input'];
};


export type QueryProductArgs = {
  id: Scalars['Int']['input'];
};


export type QueryUserArgs = {
  id: Scalars['Int']['input'];
};

export type User = {
  __typename?: 'User';
  email: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
};

export type UserUpdateError = {
  __typename?: 'UserUpdateError';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
};

export type UserUpdateResponse = UserUpdateError | UserUpdateSuccess;

export type UserUpdateSuccess = {
  __typename?: 'UserUpdateSuccess';
  message: Scalars['String']['output'];
  success: Scalars['Boolean']['output'];
  updatedUser: User;
};



export type ResolverTypeWrapper<T> = Promise<T> | T;


export type ResolverWithResolve<TResult, TParent, TContext, TArgs> = {
  resolve: ResolverFn<TResult, TParent, TContext, TArgs>;
};
export type Resolver<TResult, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = ResolverFn<TResult, TParent, TContext, TArgs> | ResolverWithResolve<TResult, TParent, TContext, TArgs>;

export type ResolverFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => Promise<TResult> | TResult;

export type SubscriptionSubscribeFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => AsyncIterable<TResult> | Promise<AsyncIterable<TResult>>;

export type SubscriptionResolveFn<TResult, TParent, TContext, TArgs> = (
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;

export interface SubscriptionSubscriberObject<TResult, TKey extends string, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<{ [key in TKey]: TResult }, TParent, TContext, TArgs>;
  resolve?: SubscriptionResolveFn<TResult, { [key in TKey]: TResult }, TContext, TArgs>;
}

export interface SubscriptionResolverObject<TResult, TParent, TContext, TArgs> {
  subscribe: SubscriptionSubscribeFn<any, TParent, TContext, TArgs>;
  resolve: SubscriptionResolveFn<TResult, any, TContext, TArgs>;
}

export type SubscriptionObject<TResult, TKey extends string, TParent, TContext, TArgs> =
  | SubscriptionSubscriberObject<TResult, TKey, TParent, TContext, TArgs>
  | SubscriptionResolverObject<TResult, TParent, TContext, TArgs>;

export type SubscriptionResolver<TResult, TKey extends string, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> =
  | ((...args: any[]) => SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>)
  | SubscriptionObject<TResult, TKey, TParent, TContext, TArgs>;

export type TypeResolveFn<TTypes, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (
  parent: TParent,
  context: TContext,
  info: GraphQLResolveInfo
) => Maybe<TTypes> | Promise<Maybe<TTypes>>;

export type IsTypeOfResolverFn<T = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>> = (obj: T, context: TContext, info: GraphQLResolveInfo) => boolean | Promise<boolean>;

export type NextResolverFn<T> = () => Promise<T>;

export type DirectiveResolverFn<TResult = Record<PropertyKey, never>, TParent = Record<PropertyKey, never>, TContext = Record<PropertyKey, never>, TArgs = Record<PropertyKey, never>> = (
  next: NextResolverFn<TResult>,
  parent: TParent,
  args: TArgs,
  context: TContext,
  info: GraphQLResolveInfo
) => TResult | Promise<TResult>;



/** Mapping of union types */
export type ResolversUnionTypes<_RefType extends Record<string, unknown>> = {
  CartUpdateResponse:
    | ( CartUpdateError )
    | ( CartUpdateSuccess )
  ;
  LoginResponse:
    | ( LoginError )
    | ( LoginSuccess )
  ;
  UserUpdateResponse:
    | ( UserUpdateError )
    | ( UserUpdateSuccess )
  ;
};


/** Mapping between all available schema types and the resolvers types */
export type ResolversTypes = {
  Boolean: ResolverTypeWrapper<Scalars['Boolean']['output']>;
  Cart: ResolverTypeWrapper<Cart>;
  CartItem: ResolverTypeWrapper<CartItem>;
  CartUpdateError: ResolverTypeWrapper<CartUpdateError>;
  CartUpdateResponse: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['CartUpdateResponse']>;
  CartUpdateSuccess: ResolverTypeWrapper<CartUpdateSuccess>;
  Float: ResolverTypeWrapper<Scalars['Float']['output']>;
  Int: ResolverTypeWrapper<Scalars['Int']['output']>;
  LoginError: ResolverTypeWrapper<LoginError>;
  LoginResponse: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['LoginResponse']>;
  LoginSuccess: ResolverTypeWrapper<LoginSuccess>;
  Mutation: ResolverTypeWrapper<Record<PropertyKey, never>>;
  Product: ResolverTypeWrapper<Product>;
  Query: ResolverTypeWrapper<Record<PropertyKey, never>>;
  String: ResolverTypeWrapper<Scalars['String']['output']>;
  User: ResolverTypeWrapper<User>;
  UserUpdateError: ResolverTypeWrapper<UserUpdateError>;
  UserUpdateResponse: ResolverTypeWrapper<ResolversUnionTypes<ResolversTypes>['UserUpdateResponse']>;
  UserUpdateSuccess: ResolverTypeWrapper<UserUpdateSuccess>;
};

/** Mapping between all available schema types and the resolvers parents */
export type ResolversParentTypes = {
  Boolean: Scalars['Boolean']['output'];
  Cart: Cart;
  CartItem: CartItem;
  CartUpdateError: CartUpdateError;
  CartUpdateResponse: ResolversUnionTypes<ResolversParentTypes>['CartUpdateResponse'];
  CartUpdateSuccess: CartUpdateSuccess;
  Float: Scalars['Float']['output'];
  Int: Scalars['Int']['output'];
  LoginError: LoginError;
  LoginResponse: ResolversUnionTypes<ResolversParentTypes>['LoginResponse'];
  LoginSuccess: LoginSuccess;
  Mutation: Record<PropertyKey, never>;
  Product: Product;
  Query: Record<PropertyKey, never>;
  String: Scalars['String']['output'];
  User: User;
  UserUpdateError: UserUpdateError;
  UserUpdateResponse: ResolversUnionTypes<ResolversParentTypes>['UserUpdateResponse'];
  UserUpdateSuccess: UserUpdateSuccess;
};

export type CartResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Cart'] = ResolversParentTypes['Cart']> = {
  items?: Resolver<Array<ResolversTypes['CartItem']>, ParentType, ContextType>;
  owner?: Resolver<ResolversTypes['User'], ParentType, ContextType>;
};

export type CartItemResolvers<ContextType = Context, ParentType extends ResolversParentTypes['CartItem'] = ResolversParentTypes['CartItem']> = {
  count?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  product?: Resolver<ResolversTypes['Product'], ParentType, ContextType>;
};

export type CartUpdateErrorResolvers<ContextType = Context, ParentType extends ResolversParentTypes['CartUpdateError'] = ResolversParentTypes['CartUpdateError']> = {
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  success?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type CartUpdateResponseResolvers<ContextType = Context, ParentType extends ResolversParentTypes['CartUpdateResponse'] = ResolversParentTypes['CartUpdateResponse']> = {
  __resolveType: TypeResolveFn<'CartUpdateError' | 'CartUpdateSuccess', ParentType, ContextType>;
};

export type CartUpdateSuccessResolvers<ContextType = Context, ParentType extends ResolversParentTypes['CartUpdateSuccess'] = ResolversParentTypes['CartUpdateSuccess']> = {
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  success?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  updatedCart?: Resolver<ResolversTypes['Cart'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type LoginErrorResolvers<ContextType = Context, ParentType extends ResolversParentTypes['LoginError'] = ResolversParentTypes['LoginError']> = {
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  success?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type LoginResponseResolvers<ContextType = Context, ParentType extends ResolversParentTypes['LoginResponse'] = ResolversParentTypes['LoginResponse']> = {
  __resolveType: TypeResolveFn<'LoginError' | 'LoginSuccess', ParentType, ContextType>;
};

export type LoginSuccessResolvers<ContextType = Context, ParentType extends ResolversParentTypes['LoginSuccess'] = ResolversParentTypes['LoginSuccess']> = {
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  success?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  token?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  user?: Resolver<ResolversTypes['User'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type MutationResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Mutation'] = ResolversParentTypes['Mutation']> = {
  addToCart?: Resolver<Maybe<ResolversTypes['CartUpdateResponse']>, ParentType, ContextType, RequireFields<MutationAddToCartArgs, 'count' | 'productId' | 'userId'>>;
  changeEmail?: Resolver<Maybe<ResolversTypes['UserUpdateResponse']>, ParentType, ContextType, RequireFields<MutationChangeEmailArgs, 'newEmail' | 'userId'>>;
  changeUsername?: Resolver<Maybe<ResolversTypes['UserUpdateResponse']>, ParentType, ContextType, RequireFields<MutationChangeUsernameArgs, 'newUsername' | 'userId'>>;
  clearCart?: Resolver<Maybe<ResolversTypes['CartUpdateResponse']>, ParentType, ContextType, RequireFields<MutationClearCartArgs, 'userId'>>;
  login?: Resolver<Maybe<ResolversTypes['LoginResponse']>, ParentType, ContextType, RequireFields<MutationLoginArgs, 'email' | 'password'>>;
  removeFromCart?: Resolver<Maybe<ResolversTypes['CartUpdateResponse']>, ParentType, ContextType, RequireFields<MutationRemoveFromCartArgs, 'count' | 'productId' | 'userId'>>;
};

export type ProductResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Product'] = ResolversParentTypes['Product']> = {
  description?: Resolver<Maybe<ResolversTypes['String']>, ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  price?: Resolver<ResolversTypes['Float'], ParentType, ContextType>;
};

export type QueryResolvers<ContextType = Context, ParentType extends ResolversParentTypes['Query'] = ResolversParentTypes['Query']> = {
  cart?: Resolver<Maybe<ResolversTypes['Cart']>, ParentType, ContextType, RequireFields<QueryCartArgs, 'userId'>>;
  product?: Resolver<Maybe<ResolversTypes['Product']>, ParentType, ContextType, RequireFields<QueryProductArgs, 'id'>>;
  products?: Resolver<Array<ResolversTypes['Product']>, ParentType, ContextType>;
  user?: Resolver<Maybe<ResolversTypes['User']>, ParentType, ContextType, RequireFields<QueryUserArgs, 'id'>>;
  users?: Resolver<Array<ResolversTypes['User']>, ParentType, ContextType>;
};

export type UserResolvers<ContextType = Context, ParentType extends ResolversParentTypes['User'] = ResolversParentTypes['User']> = {
  email?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  id?: Resolver<ResolversTypes['Int'], ParentType, ContextType>;
  name?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
};

export type UserUpdateErrorResolvers<ContextType = Context, ParentType extends ResolversParentTypes['UserUpdateError'] = ResolversParentTypes['UserUpdateError']> = {
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  success?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type UserUpdateResponseResolvers<ContextType = Context, ParentType extends ResolversParentTypes['UserUpdateResponse'] = ResolversParentTypes['UserUpdateResponse']> = {
  __resolveType: TypeResolveFn<'UserUpdateError' | 'UserUpdateSuccess', ParentType, ContextType>;
};

export type UserUpdateSuccessResolvers<ContextType = Context, ParentType extends ResolversParentTypes['UserUpdateSuccess'] = ResolversParentTypes['UserUpdateSuccess']> = {
  message?: Resolver<ResolversTypes['String'], ParentType, ContextType>;
  success?: Resolver<ResolversTypes['Boolean'], ParentType, ContextType>;
  updatedUser?: Resolver<ResolversTypes['User'], ParentType, ContextType>;
  __isTypeOf?: IsTypeOfResolverFn<ParentType, ContextType>;
};

export type Resolvers<ContextType = Context> = {
  Cart?: CartResolvers<ContextType>;
  CartItem?: CartItemResolvers<ContextType>;
  CartUpdateError?: CartUpdateErrorResolvers<ContextType>;
  CartUpdateResponse?: CartUpdateResponseResolvers<ContextType>;
  CartUpdateSuccess?: CartUpdateSuccessResolvers<ContextType>;
  LoginError?: LoginErrorResolvers<ContextType>;
  LoginResponse?: LoginResponseResolvers<ContextType>;
  LoginSuccess?: LoginSuccessResolvers<ContextType>;
  Mutation?: MutationResolvers<ContextType>;
  Product?: ProductResolvers<ContextType>;
  Query?: QueryResolvers<ContextType>;
  User?: UserResolvers<ContextType>;
  UserUpdateError?: UserUpdateErrorResolvers<ContextType>;
  UserUpdateResponse?: UserUpdateResponseResolvers<ContextType>;
  UserUpdateSuccess?: UserUpdateSuccessResolvers<ContextType>;
};


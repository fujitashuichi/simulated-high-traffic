import { z } from 'zod';
import type { Prisma } from '../prisma/client';

/////////////////////////////////////////
// HELPER FUNCTIONS
/////////////////////////////////////////


/////////////////////////////////////////
// ENUMS
/////////////////////////////////////////

export const TransactionIsolationLevelSchema = z.enum(['ReadUncommitted','ReadCommitted','RepeatableRead','Serializable']);

export const ItemScalarFieldEnumSchema = z.enum(['id','title','category','status','score','body','createdAt']);

export const ItemCommentScalarFieldEnumSchema = z.enum(['id','itemId','authorName','content','createdAt']);

export const TicketEventScalarFieldEnumSchema = z.enum(['id','title','totalStock','remainingStock','version','updatedAt']);

export const TicketClaimScalarFieldEnumSchema = z.enum(['id','eventId','claimantKey','createdAt']);

export const EventLogScalarFieldEnumSchema = z.enum(['id','eventType','path','payload','createdAt']);

export const SortOrderSchema = z.enum(['asc','desc']);

export const QueryModeSchema = z.enum(['default','insensitive']);
/////////////////////////////////////////
// MODELS
/////////////////////////////////////////

/////////////////////////////////////////
// ITEM SCHEMA
/////////////////////////////////////////

export const ItemSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  category: z.string(),
  status: z.string(),
  score: z.number().int(),
  body: z.string(),
  createdAt: z.coerce.date(),
})

export type Item = z.infer<typeof ItemSchema>

/////////////////////////////////////////
// ITEM COMMENT SCHEMA
/////////////////////////////////////////

export const ItemCommentSchema = z.object({
  id: z.number().int(),
  itemId: z.number().int(),
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date(),
})

export type ItemComment = z.infer<typeof ItemCommentSchema>

/////////////////////////////////////////
// TICKET EVENT SCHEMA
/////////////////////////////////////////

export const TicketEventSchema = z.object({
  id: z.number().int(),
  title: z.string(),
  totalStock: z.number().int(),
  remainingStock: z.number().int(),
  version: z.number().int(),
  updatedAt: z.coerce.date(),
})

export type TicketEvent = z.infer<typeof TicketEventSchema>

/////////////////////////////////////////
// TICKET CLAIM SCHEMA
/////////////////////////////////////////

export const TicketClaimSchema = z.object({
  id: z.number().int(),
  eventId: z.number().int(),
  claimantKey: z.string(),
  createdAt: z.coerce.date(),
})

export type TicketClaim = z.infer<typeof TicketClaimSchema>

/////////////////////////////////////////
// EVENT LOG SCHEMA
/////////////////////////////////////////

export const EventLogSchema = z.object({
  id: z.number().int(),
  eventType: z.string(),
  path: z.string(),
  payload: z.string(),
  createdAt: z.coerce.date(),
})

export type EventLog = z.infer<typeof EventLogSchema>

/////////////////////////////////////////
// SELECT & INCLUDE
/////////////////////////////////////////

// ITEM
//------------------------------------------------------

export const ItemIncludeSchema: z.ZodType<Prisma.ItemInclude> = z.object({
  comments: z.union([z.boolean(),z.lazy(() => ItemCommentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ItemCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const ItemArgsSchema: z.ZodType<Prisma.ItemDefaultArgs> = z.object({
  select: z.lazy(() => ItemSelectSchema).optional(),
  include: z.lazy(() => ItemIncludeSchema).optional(),
}).strict();

export const ItemCountOutputTypeArgsSchema: z.ZodType<Prisma.ItemCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => ItemCountOutputTypeSelectSchema).nullish(),
}).strict();

export const ItemCountOutputTypeSelectSchema: z.ZodType<Prisma.ItemCountOutputTypeSelect> = z.object({
  comments: z.boolean().optional(),
}).strict();

export const ItemSelectSchema: z.ZodType<Prisma.ItemSelect> = z.object({
  id: z.boolean().optional(),
  title: z.boolean().optional(),
  category: z.boolean().optional(),
  status: z.boolean().optional(),
  score: z.boolean().optional(),
  body: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  comments: z.union([z.boolean(),z.lazy(() => ItemCommentFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => ItemCountOutputTypeArgsSchema)]).optional(),
}).strict()

// ITEM COMMENT
//------------------------------------------------------

export const ItemCommentIncludeSchema: z.ZodType<Prisma.ItemCommentInclude> = z.object({
  item: z.union([z.boolean(),z.lazy(() => ItemArgsSchema)]).optional(),
}).strict();

export const ItemCommentArgsSchema: z.ZodType<Prisma.ItemCommentDefaultArgs> = z.object({
  select: z.lazy(() => ItemCommentSelectSchema).optional(),
  include: z.lazy(() => ItemCommentIncludeSchema).optional(),
}).strict();

export const ItemCommentSelectSchema: z.ZodType<Prisma.ItemCommentSelect> = z.object({
  id: z.boolean().optional(),
  itemId: z.boolean().optional(),
  authorName: z.boolean().optional(),
  content: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  item: z.union([z.boolean(),z.lazy(() => ItemArgsSchema)]).optional(),
}).strict()

// TICKET EVENT
//------------------------------------------------------

export const TicketEventIncludeSchema: z.ZodType<Prisma.TicketEventInclude> = z.object({
  claims: z.union([z.boolean(),z.lazy(() => TicketClaimFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => TicketEventCountOutputTypeArgsSchema)]).optional(),
}).strict();

export const TicketEventArgsSchema: z.ZodType<Prisma.TicketEventDefaultArgs> = z.object({
  select: z.lazy(() => TicketEventSelectSchema).optional(),
  include: z.lazy(() => TicketEventIncludeSchema).optional(),
}).strict();

export const TicketEventCountOutputTypeArgsSchema: z.ZodType<Prisma.TicketEventCountOutputTypeDefaultArgs> = z.object({
  select: z.lazy(() => TicketEventCountOutputTypeSelectSchema).nullish(),
}).strict();

export const TicketEventCountOutputTypeSelectSchema: z.ZodType<Prisma.TicketEventCountOutputTypeSelect> = z.object({
  claims: z.boolean().optional(),
}).strict();

export const TicketEventSelectSchema: z.ZodType<Prisma.TicketEventSelect> = z.object({
  id: z.boolean().optional(),
  title: z.boolean().optional(),
  totalStock: z.boolean().optional(),
  remainingStock: z.boolean().optional(),
  version: z.boolean().optional(),
  updatedAt: z.boolean().optional(),
  claims: z.union([z.boolean(),z.lazy(() => TicketClaimFindManyArgsSchema)]).optional(),
  _count: z.union([z.boolean(),z.lazy(() => TicketEventCountOutputTypeArgsSchema)]).optional(),
}).strict()

// TICKET CLAIM
//------------------------------------------------------

export const TicketClaimIncludeSchema: z.ZodType<Prisma.TicketClaimInclude> = z.object({
  event: z.union([z.boolean(),z.lazy(() => TicketEventArgsSchema)]).optional(),
}).strict();

export const TicketClaimArgsSchema: z.ZodType<Prisma.TicketClaimDefaultArgs> = z.object({
  select: z.lazy(() => TicketClaimSelectSchema).optional(),
  include: z.lazy(() => TicketClaimIncludeSchema).optional(),
}).strict();

export const TicketClaimSelectSchema: z.ZodType<Prisma.TicketClaimSelect> = z.object({
  id: z.boolean().optional(),
  eventId: z.boolean().optional(),
  claimantKey: z.boolean().optional(),
  createdAt: z.boolean().optional(),
  event: z.union([z.boolean(),z.lazy(() => TicketEventArgsSchema)]).optional(),
}).strict()

// EVENT LOG
//------------------------------------------------------

export const EventLogSelectSchema: z.ZodType<Prisma.EventLogSelect> = z.object({
  id: z.boolean().optional(),
  eventType: z.boolean().optional(),
  path: z.boolean().optional(),
  payload: z.boolean().optional(),
  createdAt: z.boolean().optional(),
}).strict()


/////////////////////////////////////////
// INPUT TYPES
/////////////////////////////////////////

export const ItemWhereInputSchema: z.ZodType<Prisma.ItemWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ItemWhereInputSchema), z.lazy(() => ItemWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemWhereInputSchema), z.lazy(() => ItemWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  score: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  body: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  comments: z.lazy(() => ItemCommentListRelationFilterSchema).optional(),
});

export const ItemOrderByWithRelationInputSchema: z.ZodType<Prisma.ItemOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  body: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  comments: z.lazy(() => ItemCommentOrderByRelationAggregateInputSchema).optional(),
});

export const ItemWhereUniqueInputSchema: z.ZodType<Prisma.ItemWhereUniqueInput> = z.object({
  id: z.number().int(),
})
.and(z.strictObject({
  id: z.number().int().optional(),
  AND: z.union([ z.lazy(() => ItemWhereInputSchema), z.lazy(() => ItemWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemWhereInputSchema), z.lazy(() => ItemWhereInputSchema).array() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  score: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  body: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  comments: z.lazy(() => ItemCommentListRelationFilterSchema).optional(),
}));

export const ItemOrderByWithAggregationInputSchema: z.ZodType<Prisma.ItemOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  body: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => ItemCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => ItemAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ItemMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ItemMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => ItemSumOrderByAggregateInputSchema).optional(),
});

export const ItemScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ItemScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ItemScalarWhereWithAggregatesInputSchema), z.lazy(() => ItemScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemScalarWhereWithAggregatesInputSchema), z.lazy(() => ItemScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  category: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  status: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  score: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  body: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const ItemCommentWhereInputSchema: z.ZodType<Prisma.ItemCommentWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ItemCommentWhereInputSchema), z.lazy(() => ItemCommentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemCommentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemCommentWhereInputSchema), z.lazy(() => ItemCommentWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  itemId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  authorName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  content: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  item: z.union([ z.lazy(() => ItemScalarRelationFilterSchema), z.lazy(() => ItemWhereInputSchema) ]).optional(),
});

export const ItemCommentOrderByWithRelationInputSchema: z.ZodType<Prisma.ItemCommentOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
  authorName: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  item: z.lazy(() => ItemOrderByWithRelationInputSchema).optional(),
});

export const ItemCommentWhereUniqueInputSchema: z.ZodType<Prisma.ItemCommentWhereUniqueInput> = z.object({
  id: z.number().int(),
})
.and(z.strictObject({
  id: z.number().int().optional(),
  AND: z.union([ z.lazy(() => ItemCommentWhereInputSchema), z.lazy(() => ItemCommentWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemCommentWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemCommentWhereInputSchema), z.lazy(() => ItemCommentWhereInputSchema).array() ]).optional(),
  itemId: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  authorName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  content: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  item: z.union([ z.lazy(() => ItemScalarRelationFilterSchema), z.lazy(() => ItemWhereInputSchema) ]).optional(),
}));

export const ItemCommentOrderByWithAggregationInputSchema: z.ZodType<Prisma.ItemCommentOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
  authorName: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => ItemCommentCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => ItemCommentAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => ItemCommentMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => ItemCommentMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => ItemCommentSumOrderByAggregateInputSchema).optional(),
});

export const ItemCommentScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.ItemCommentScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ItemCommentScalarWhereWithAggregatesInputSchema), z.lazy(() => ItemCommentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemCommentScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemCommentScalarWhereWithAggregatesInputSchema), z.lazy(() => ItemCommentScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  itemId: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  authorName: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  content: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const TicketEventWhereInputSchema: z.ZodType<Prisma.TicketEventWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TicketEventWhereInputSchema), z.lazy(() => TicketEventWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketEventWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketEventWhereInputSchema), z.lazy(() => TicketEventWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  totalStock: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  remainingStock: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  version: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  claims: z.lazy(() => TicketClaimListRelationFilterSchema).optional(),
});

export const TicketEventOrderByWithRelationInputSchema: z.ZodType<Prisma.TicketEventOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  claims: z.lazy(() => TicketClaimOrderByRelationAggregateInputSchema).optional(),
});

export const TicketEventWhereUniqueInputSchema: z.ZodType<Prisma.TicketEventWhereUniqueInput> = z.object({
  id: z.number().int(),
})
.and(z.strictObject({
  id: z.number().int().optional(),
  AND: z.union([ z.lazy(() => TicketEventWhereInputSchema), z.lazy(() => TicketEventWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketEventWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketEventWhereInputSchema), z.lazy(() => TicketEventWhereInputSchema).array() ]).optional(),
  title: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  totalStock: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  remainingStock: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  version: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  claims: z.lazy(() => TicketClaimListRelationFilterSchema).optional(),
}));

export const TicketEventOrderByWithAggregationInputSchema: z.ZodType<Prisma.TicketEventOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => TicketEventCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => TicketEventAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => TicketEventMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => TicketEventMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => TicketEventSumOrderByAggregateInputSchema).optional(),
});

export const TicketEventScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.TicketEventScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TicketEventScalarWhereWithAggregatesInputSchema), z.lazy(() => TicketEventScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketEventScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketEventScalarWhereWithAggregatesInputSchema), z.lazy(() => TicketEventScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  title: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  totalStock: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  remainingStock: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  version: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  updatedAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const TicketClaimWhereInputSchema: z.ZodType<Prisma.TicketClaimWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TicketClaimWhereInputSchema), z.lazy(() => TicketClaimWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketClaimWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketClaimWhereInputSchema), z.lazy(() => TicketClaimWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  eventId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  claimantKey: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  event: z.union([ z.lazy(() => TicketEventScalarRelationFilterSchema), z.lazy(() => TicketEventWhereInputSchema) ]).optional(),
});

export const TicketClaimOrderByWithRelationInputSchema: z.ZodType<Prisma.TicketClaimOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
  claimantKey: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  event: z.lazy(() => TicketEventOrderByWithRelationInputSchema).optional(),
});

export const TicketClaimWhereUniqueInputSchema: z.ZodType<Prisma.TicketClaimWhereUniqueInput> = z.object({
  id: z.number().int(),
})
.and(z.strictObject({
  id: z.number().int().optional(),
  AND: z.union([ z.lazy(() => TicketClaimWhereInputSchema), z.lazy(() => TicketClaimWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketClaimWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketClaimWhereInputSchema), z.lazy(() => TicketClaimWhereInputSchema).array() ]).optional(),
  eventId: z.union([ z.lazy(() => IntFilterSchema), z.number().int() ]).optional(),
  claimantKey: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
  event: z.union([ z.lazy(() => TicketEventScalarRelationFilterSchema), z.lazy(() => TicketEventWhereInputSchema) ]).optional(),
}));

export const TicketClaimOrderByWithAggregationInputSchema: z.ZodType<Prisma.TicketClaimOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
  claimantKey: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => TicketClaimCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => TicketClaimAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => TicketClaimMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => TicketClaimMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => TicketClaimSumOrderByAggregateInputSchema).optional(),
});

export const TicketClaimScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.TicketClaimScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TicketClaimScalarWhereWithAggregatesInputSchema), z.lazy(() => TicketClaimScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketClaimScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketClaimScalarWhereWithAggregatesInputSchema), z.lazy(() => TicketClaimScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  eventId: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  claimantKey: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const EventLogWhereInputSchema: z.ZodType<Prisma.EventLogWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EventLogWhereInputSchema), z.lazy(() => EventLogWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EventLogWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EventLogWhereInputSchema), z.lazy(() => EventLogWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  eventType: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  path: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  payload: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const EventLogOrderByWithRelationInputSchema: z.ZodType<Prisma.EventLogOrderByWithRelationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventType: z.lazy(() => SortOrderSchema).optional(),
  path: z.lazy(() => SortOrderSchema).optional(),
  payload: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const EventLogWhereUniqueInputSchema: z.ZodType<Prisma.EventLogWhereUniqueInput> = z.object({
  id: z.number().int(),
})
.and(z.strictObject({
  id: z.number().int().optional(),
  AND: z.union([ z.lazy(() => EventLogWhereInputSchema), z.lazy(() => EventLogWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => EventLogWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EventLogWhereInputSchema), z.lazy(() => EventLogWhereInputSchema).array() ]).optional(),
  eventType: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  path: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  payload: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
}));

export const EventLogOrderByWithAggregationInputSchema: z.ZodType<Prisma.EventLogOrderByWithAggregationInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventType: z.lazy(() => SortOrderSchema).optional(),
  path: z.lazy(() => SortOrderSchema).optional(),
  payload: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
  _count: z.lazy(() => EventLogCountOrderByAggregateInputSchema).optional(),
  _avg: z.lazy(() => EventLogAvgOrderByAggregateInputSchema).optional(),
  _max: z.lazy(() => EventLogMaxOrderByAggregateInputSchema).optional(),
  _min: z.lazy(() => EventLogMinOrderByAggregateInputSchema).optional(),
  _sum: z.lazy(() => EventLogSumOrderByAggregateInputSchema).optional(),
});

export const EventLogScalarWhereWithAggregatesInputSchema: z.ZodType<Prisma.EventLogScalarWhereWithAggregatesInput> = z.strictObject({
  AND: z.union([ z.lazy(() => EventLogScalarWhereWithAggregatesInputSchema), z.lazy(() => EventLogScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  OR: z.lazy(() => EventLogScalarWhereWithAggregatesInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => EventLogScalarWhereWithAggregatesInputSchema), z.lazy(() => EventLogScalarWhereWithAggregatesInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntWithAggregatesFilterSchema), z.number() ]).optional(),
  eventType: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  path: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  payload: z.union([ z.lazy(() => StringWithAggregatesFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeWithAggregatesFilterSchema), z.coerce.date() ]).optional(),
});

export const ItemCreateInputSchema: z.ZodType<Prisma.ItemCreateInput> = z.strictObject({
  title: z.string(),
  category: z.string(),
  status: z.string().optional(),
  score: z.number().int().optional(),
  body: z.string(),
  createdAt: z.coerce.date().optional(),
  comments: z.lazy(() => ItemCommentCreateNestedManyWithoutItemInputSchema).optional(),
});

export const ItemUncheckedCreateInputSchema: z.ZodType<Prisma.ItemUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string(),
  category: z.string(),
  status: z.string().optional(),
  score: z.number().int().optional(),
  body: z.string(),
  createdAt: z.coerce.date().optional(),
  comments: z.lazy(() => ItemCommentUncheckedCreateNestedManyWithoutItemInputSchema).optional(),
});

export const ItemUpdateInputSchema: z.ZodType<Prisma.ItemUpdateInput> = z.strictObject({
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  body: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  comments: z.lazy(() => ItemCommentUpdateManyWithoutItemNestedInputSchema).optional(),
});

export const ItemUncheckedUpdateInputSchema: z.ZodType<Prisma.ItemUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  body: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  comments: z.lazy(() => ItemCommentUncheckedUpdateManyWithoutItemNestedInputSchema).optional(),
});

export const ItemCreateManyInputSchema: z.ZodType<Prisma.ItemCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string(),
  category: z.string(),
  status: z.string().optional(),
  score: z.number().int().optional(),
  body: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemUpdateManyMutationInputSchema: z.ZodType<Prisma.ItemUpdateManyMutationInput> = z.strictObject({
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  body: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ItemUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  body: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemCommentCreateInputSchema: z.ZodType<Prisma.ItemCommentCreateInput> = z.strictObject({
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
  item: z.lazy(() => ItemCreateNestedOneWithoutCommentsInputSchema),
});

export const ItemCommentUncheckedCreateInputSchema: z.ZodType<Prisma.ItemCommentUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  itemId: z.number().int(),
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemCommentUpdateInputSchema: z.ZodType<Prisma.ItemCommentUpdateInput> = z.strictObject({
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  item: z.lazy(() => ItemUpdateOneRequiredWithoutCommentsNestedInputSchema).optional(),
});

export const ItemCommentUncheckedUpdateInputSchema: z.ZodType<Prisma.ItemCommentUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  itemId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemCommentCreateManyInputSchema: z.ZodType<Prisma.ItemCommentCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  itemId: z.number().int(),
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemCommentUpdateManyMutationInputSchema: z.ZodType<Prisma.ItemCommentUpdateManyMutationInput> = z.strictObject({
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemCommentUncheckedUpdateManyInputSchema: z.ZodType<Prisma.ItemCommentUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  itemId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketEventCreateInputSchema: z.ZodType<Prisma.TicketEventCreateInput> = z.strictObject({
  title: z.string(),
  totalStock: z.number().int(),
  remainingStock: z.number().int(),
  version: z.number().int().optional(),
  updatedAt: z.coerce.date().optional(),
  claims: z.lazy(() => TicketClaimCreateNestedManyWithoutEventInputSchema).optional(),
});

export const TicketEventUncheckedCreateInputSchema: z.ZodType<Prisma.TicketEventUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string(),
  totalStock: z.number().int(),
  remainingStock: z.number().int(),
  version: z.number().int().optional(),
  updatedAt: z.coerce.date().optional(),
  claims: z.lazy(() => TicketClaimUncheckedCreateNestedManyWithoutEventInputSchema).optional(),
});

export const TicketEventUpdateInputSchema: z.ZodType<Prisma.TicketEventUpdateInput> = z.strictObject({
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  totalStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  remainingStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  version: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  claims: z.lazy(() => TicketClaimUpdateManyWithoutEventNestedInputSchema).optional(),
});

export const TicketEventUncheckedUpdateInputSchema: z.ZodType<Prisma.TicketEventUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  totalStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  remainingStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  version: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  claims: z.lazy(() => TicketClaimUncheckedUpdateManyWithoutEventNestedInputSchema).optional(),
});

export const TicketEventCreateManyInputSchema: z.ZodType<Prisma.TicketEventCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string(),
  totalStock: z.number().int(),
  remainingStock: z.number().int(),
  version: z.number().int().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TicketEventUpdateManyMutationInputSchema: z.ZodType<Prisma.TicketEventUpdateManyMutationInput> = z.strictObject({
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  totalStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  remainingStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  version: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketEventUncheckedUpdateManyInputSchema: z.ZodType<Prisma.TicketEventUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  totalStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  remainingStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  version: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimCreateInputSchema: z.ZodType<Prisma.TicketClaimCreateInput> = z.strictObject({
  claimantKey: z.string(),
  createdAt: z.coerce.date().optional(),
  event: z.lazy(() => TicketEventCreateNestedOneWithoutClaimsInputSchema),
});

export const TicketClaimUncheckedCreateInputSchema: z.ZodType<Prisma.TicketClaimUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  eventId: z.number().int(),
  claimantKey: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const TicketClaimUpdateInputSchema: z.ZodType<Prisma.TicketClaimUpdateInput> = z.strictObject({
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
  event: z.lazy(() => TicketEventUpdateOneRequiredWithoutClaimsNestedInputSchema).optional(),
});

export const TicketClaimUncheckedUpdateInputSchema: z.ZodType<Prisma.TicketClaimUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  eventId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimCreateManyInputSchema: z.ZodType<Prisma.TicketClaimCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  eventId: z.number().int(),
  claimantKey: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const TicketClaimUpdateManyMutationInputSchema: z.ZodType<Prisma.TicketClaimUpdateManyMutationInput> = z.strictObject({
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimUncheckedUpdateManyInputSchema: z.ZodType<Prisma.TicketClaimUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  eventId: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EventLogCreateInputSchema: z.ZodType<Prisma.EventLogCreateInput> = z.strictObject({
  eventType: z.string(),
  path: z.string(),
  payload: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const EventLogUncheckedCreateInputSchema: z.ZodType<Prisma.EventLogUncheckedCreateInput> = z.strictObject({
  id: z.number().int().optional(),
  eventType: z.string(),
  path: z.string(),
  payload: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const EventLogUpdateInputSchema: z.ZodType<Prisma.EventLogUpdateInput> = z.strictObject({
  eventType: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  path: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  payload: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EventLogUncheckedUpdateInputSchema: z.ZodType<Prisma.EventLogUncheckedUpdateInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  eventType: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  path: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  payload: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EventLogCreateManyInputSchema: z.ZodType<Prisma.EventLogCreateManyInput> = z.strictObject({
  id: z.number().int().optional(),
  eventType: z.string(),
  path: z.string(),
  payload: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const EventLogUpdateManyMutationInputSchema: z.ZodType<Prisma.EventLogUpdateManyMutationInput> = z.strictObject({
  eventType: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  path: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  payload: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const EventLogUncheckedUpdateManyInputSchema: z.ZodType<Prisma.EventLogUncheckedUpdateManyInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  eventType: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  path: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  payload: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const IntFilterSchema: z.ZodType<Prisma.IntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const StringFilterSchema: z.ZodType<Prisma.StringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const DateTimeFilterSchema: z.ZodType<Prisma.DateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const ItemCommentListRelationFilterSchema: z.ZodType<Prisma.ItemCommentListRelationFilter> = z.strictObject({
  every: z.lazy(() => ItemCommentWhereInputSchema).optional(),
  some: z.lazy(() => ItemCommentWhereInputSchema).optional(),
  none: z.lazy(() => ItemCommentWhereInputSchema).optional(),
});

export const ItemCommentOrderByRelationAggregateInputSchema: z.ZodType<Prisma.ItemCommentOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemCountOrderByAggregateInputSchema: z.ZodType<Prisma.ItemCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  body: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemAvgOrderByAggregateInputSchema: z.ZodType<Prisma.ItemAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ItemMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  body: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemMinOrderByAggregateInputSchema: z.ZodType<Prisma.ItemMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  category: z.lazy(() => SortOrderSchema).optional(),
  status: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
  body: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemSumOrderByAggregateInputSchema: z.ZodType<Prisma.ItemSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  score: z.lazy(() => SortOrderSchema).optional(),
});

export const IntWithAggregatesFilterSchema: z.ZodType<Prisma.IntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const StringWithAggregatesFilterSchema: z.ZodType<Prisma.StringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  mode: z.lazy(() => QueryModeSchema).optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const DateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.DateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const ItemScalarRelationFilterSchema: z.ZodType<Prisma.ItemScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => ItemWhereInputSchema).optional(),
  isNot: z.lazy(() => ItemWhereInputSchema).optional(),
});

export const ItemCommentCountOrderByAggregateInputSchema: z.ZodType<Prisma.ItemCommentCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
  authorName: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemCommentAvgOrderByAggregateInputSchema: z.ZodType<Prisma.ItemCommentAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemCommentMaxOrderByAggregateInputSchema: z.ZodType<Prisma.ItemCommentMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
  authorName: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemCommentMinOrderByAggregateInputSchema: z.ZodType<Prisma.ItemCommentMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
  authorName: z.lazy(() => SortOrderSchema).optional(),
  content: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemCommentSumOrderByAggregateInputSchema: z.ZodType<Prisma.ItemCommentSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  itemId: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketClaimListRelationFilterSchema: z.ZodType<Prisma.TicketClaimListRelationFilter> = z.strictObject({
  every: z.lazy(() => TicketClaimWhereInputSchema).optional(),
  some: z.lazy(() => TicketClaimWhereInputSchema).optional(),
  none: z.lazy(() => TicketClaimWhereInputSchema).optional(),
});

export const TicketClaimOrderByRelationAggregateInputSchema: z.ZodType<Prisma.TicketClaimOrderByRelationAggregateInput> = z.strictObject({
  _count: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketEventCountOrderByAggregateInputSchema: z.ZodType<Prisma.TicketEventCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketEventAvgOrderByAggregateInputSchema: z.ZodType<Prisma.TicketEventAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketEventMaxOrderByAggregateInputSchema: z.ZodType<Prisma.TicketEventMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketEventMinOrderByAggregateInputSchema: z.ZodType<Prisma.TicketEventMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  title: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
  updatedAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketEventSumOrderByAggregateInputSchema: z.ZodType<Prisma.TicketEventSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  totalStock: z.lazy(() => SortOrderSchema).optional(),
  remainingStock: z.lazy(() => SortOrderSchema).optional(),
  version: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketEventScalarRelationFilterSchema: z.ZodType<Prisma.TicketEventScalarRelationFilter> = z.strictObject({
  is: z.lazy(() => TicketEventWhereInputSchema).optional(),
  isNot: z.lazy(() => TicketEventWhereInputSchema).optional(),
});

export const TicketClaimCountOrderByAggregateInputSchema: z.ZodType<Prisma.TicketClaimCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
  claimantKey: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketClaimAvgOrderByAggregateInputSchema: z.ZodType<Prisma.TicketClaimAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketClaimMaxOrderByAggregateInputSchema: z.ZodType<Prisma.TicketClaimMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
  claimantKey: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketClaimMinOrderByAggregateInputSchema: z.ZodType<Prisma.TicketClaimMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
  claimantKey: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const TicketClaimSumOrderByAggregateInputSchema: z.ZodType<Prisma.TicketClaimSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventId: z.lazy(() => SortOrderSchema).optional(),
});

export const EventLogCountOrderByAggregateInputSchema: z.ZodType<Prisma.EventLogCountOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventType: z.lazy(() => SortOrderSchema).optional(),
  path: z.lazy(() => SortOrderSchema).optional(),
  payload: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const EventLogAvgOrderByAggregateInputSchema: z.ZodType<Prisma.EventLogAvgOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
});

export const EventLogMaxOrderByAggregateInputSchema: z.ZodType<Prisma.EventLogMaxOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventType: z.lazy(() => SortOrderSchema).optional(),
  path: z.lazy(() => SortOrderSchema).optional(),
  payload: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const EventLogMinOrderByAggregateInputSchema: z.ZodType<Prisma.EventLogMinOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
  eventType: z.lazy(() => SortOrderSchema).optional(),
  path: z.lazy(() => SortOrderSchema).optional(),
  payload: z.lazy(() => SortOrderSchema).optional(),
  createdAt: z.lazy(() => SortOrderSchema).optional(),
});

export const EventLogSumOrderByAggregateInputSchema: z.ZodType<Prisma.EventLogSumOrderByAggregateInput> = z.strictObject({
  id: z.lazy(() => SortOrderSchema).optional(),
});

export const ItemCommentCreateNestedManyWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentCreateNestedManyWithoutItemInput> = z.strictObject({
  create: z.union([ z.lazy(() => ItemCommentCreateWithoutItemInputSchema), z.lazy(() => ItemCommentCreateWithoutItemInputSchema).array(), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema), z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ItemCommentCreateManyItemInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
});

export const ItemCommentUncheckedCreateNestedManyWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUncheckedCreateNestedManyWithoutItemInput> = z.strictObject({
  create: z.union([ z.lazy(() => ItemCommentCreateWithoutItemInputSchema), z.lazy(() => ItemCommentCreateWithoutItemInputSchema).array(), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema), z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ItemCommentCreateManyItemInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
});

export const StringFieldUpdateOperationsInputSchema: z.ZodType<Prisma.StringFieldUpdateOperationsInput> = z.strictObject({
  set: z.string().optional(),
});

export const IntFieldUpdateOperationsInputSchema: z.ZodType<Prisma.IntFieldUpdateOperationsInput> = z.strictObject({
  set: z.number().optional(),
  increment: z.number().optional(),
  decrement: z.number().optional(),
  multiply: z.number().optional(),
  divide: z.number().optional(),
});

export const DateTimeFieldUpdateOperationsInputSchema: z.ZodType<Prisma.DateTimeFieldUpdateOperationsInput> = z.strictObject({
  set: z.coerce.date().optional(),
});

export const ItemCommentUpdateManyWithoutItemNestedInputSchema: z.ZodType<Prisma.ItemCommentUpdateManyWithoutItemNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ItemCommentCreateWithoutItemInputSchema), z.lazy(() => ItemCommentCreateWithoutItemInputSchema).array(), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema), z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ItemCommentUpsertWithWhereUniqueWithoutItemInputSchema), z.lazy(() => ItemCommentUpsertWithWhereUniqueWithoutItemInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ItemCommentCreateManyItemInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ItemCommentUpdateWithWhereUniqueWithoutItemInputSchema), z.lazy(() => ItemCommentUpdateWithWhereUniqueWithoutItemInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ItemCommentUpdateManyWithWhereWithoutItemInputSchema), z.lazy(() => ItemCommentUpdateManyWithWhereWithoutItemInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ItemCommentScalarWhereInputSchema), z.lazy(() => ItemCommentScalarWhereInputSchema).array() ]).optional(),
});

export const ItemCommentUncheckedUpdateManyWithoutItemNestedInputSchema: z.ZodType<Prisma.ItemCommentUncheckedUpdateManyWithoutItemNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ItemCommentCreateWithoutItemInputSchema), z.lazy(() => ItemCommentCreateWithoutItemInputSchema).array(), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema), z.lazy(() => ItemCommentCreateOrConnectWithoutItemInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => ItemCommentUpsertWithWhereUniqueWithoutItemInputSchema), z.lazy(() => ItemCommentUpsertWithWhereUniqueWithoutItemInputSchema).array() ]).optional(),
  createMany: z.lazy(() => ItemCommentCreateManyItemInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => ItemCommentWhereUniqueInputSchema), z.lazy(() => ItemCommentWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => ItemCommentUpdateWithWhereUniqueWithoutItemInputSchema), z.lazy(() => ItemCommentUpdateWithWhereUniqueWithoutItemInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => ItemCommentUpdateManyWithWhereWithoutItemInputSchema), z.lazy(() => ItemCommentUpdateManyWithWhereWithoutItemInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => ItemCommentScalarWhereInputSchema), z.lazy(() => ItemCommentScalarWhereInputSchema).array() ]).optional(),
});

export const ItemCreateNestedOneWithoutCommentsInputSchema: z.ZodType<Prisma.ItemCreateNestedOneWithoutCommentsInput> = z.strictObject({
  create: z.union([ z.lazy(() => ItemCreateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedCreateWithoutCommentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ItemCreateOrConnectWithoutCommentsInputSchema).optional(),
  connect: z.lazy(() => ItemWhereUniqueInputSchema).optional(),
});

export const ItemUpdateOneRequiredWithoutCommentsNestedInputSchema: z.ZodType<Prisma.ItemUpdateOneRequiredWithoutCommentsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => ItemCreateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedCreateWithoutCommentsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => ItemCreateOrConnectWithoutCommentsInputSchema).optional(),
  upsert: z.lazy(() => ItemUpsertWithoutCommentsInputSchema).optional(),
  connect: z.lazy(() => ItemWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => ItemUpdateToOneWithWhereWithoutCommentsInputSchema), z.lazy(() => ItemUpdateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedUpdateWithoutCommentsInputSchema) ]).optional(),
});

export const TicketClaimCreateNestedManyWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimCreateNestedManyWithoutEventInput> = z.strictObject({
  create: z.union([ z.lazy(() => TicketClaimCreateWithoutEventInputSchema), z.lazy(() => TicketClaimCreateWithoutEventInputSchema).array(), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema), z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TicketClaimCreateManyEventInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
});

export const TicketClaimUncheckedCreateNestedManyWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUncheckedCreateNestedManyWithoutEventInput> = z.strictObject({
  create: z.union([ z.lazy(() => TicketClaimCreateWithoutEventInputSchema), z.lazy(() => TicketClaimCreateWithoutEventInputSchema).array(), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema), z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TicketClaimCreateManyEventInputEnvelopeSchema).optional(),
  connect: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
});

export const TicketClaimUpdateManyWithoutEventNestedInputSchema: z.ZodType<Prisma.TicketClaimUpdateManyWithoutEventNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TicketClaimCreateWithoutEventInputSchema), z.lazy(() => TicketClaimCreateWithoutEventInputSchema).array(), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema), z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TicketClaimUpsertWithWhereUniqueWithoutEventInputSchema), z.lazy(() => TicketClaimUpsertWithWhereUniqueWithoutEventInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TicketClaimCreateManyEventInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TicketClaimUpdateWithWhereUniqueWithoutEventInputSchema), z.lazy(() => TicketClaimUpdateWithWhereUniqueWithoutEventInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TicketClaimUpdateManyWithWhereWithoutEventInputSchema), z.lazy(() => TicketClaimUpdateManyWithWhereWithoutEventInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TicketClaimScalarWhereInputSchema), z.lazy(() => TicketClaimScalarWhereInputSchema).array() ]).optional(),
});

export const TicketClaimUncheckedUpdateManyWithoutEventNestedInputSchema: z.ZodType<Prisma.TicketClaimUncheckedUpdateManyWithoutEventNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TicketClaimCreateWithoutEventInputSchema), z.lazy(() => TicketClaimCreateWithoutEventInputSchema).array(), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema).array() ]).optional(),
  connectOrCreate: z.union([ z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema), z.lazy(() => TicketClaimCreateOrConnectWithoutEventInputSchema).array() ]).optional(),
  upsert: z.union([ z.lazy(() => TicketClaimUpsertWithWhereUniqueWithoutEventInputSchema), z.lazy(() => TicketClaimUpsertWithWhereUniqueWithoutEventInputSchema).array() ]).optional(),
  createMany: z.lazy(() => TicketClaimCreateManyEventInputEnvelopeSchema).optional(),
  set: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  disconnect: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  delete: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  connect: z.union([ z.lazy(() => TicketClaimWhereUniqueInputSchema), z.lazy(() => TicketClaimWhereUniqueInputSchema).array() ]).optional(),
  update: z.union([ z.lazy(() => TicketClaimUpdateWithWhereUniqueWithoutEventInputSchema), z.lazy(() => TicketClaimUpdateWithWhereUniqueWithoutEventInputSchema).array() ]).optional(),
  updateMany: z.union([ z.lazy(() => TicketClaimUpdateManyWithWhereWithoutEventInputSchema), z.lazy(() => TicketClaimUpdateManyWithWhereWithoutEventInputSchema).array() ]).optional(),
  deleteMany: z.union([ z.lazy(() => TicketClaimScalarWhereInputSchema), z.lazy(() => TicketClaimScalarWhereInputSchema).array() ]).optional(),
});

export const TicketEventCreateNestedOneWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventCreateNestedOneWithoutClaimsInput> = z.strictObject({
  create: z.union([ z.lazy(() => TicketEventCreateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedCreateWithoutClaimsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TicketEventCreateOrConnectWithoutClaimsInputSchema).optional(),
  connect: z.lazy(() => TicketEventWhereUniqueInputSchema).optional(),
});

export const TicketEventUpdateOneRequiredWithoutClaimsNestedInputSchema: z.ZodType<Prisma.TicketEventUpdateOneRequiredWithoutClaimsNestedInput> = z.strictObject({
  create: z.union([ z.lazy(() => TicketEventCreateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedCreateWithoutClaimsInputSchema) ]).optional(),
  connectOrCreate: z.lazy(() => TicketEventCreateOrConnectWithoutClaimsInputSchema).optional(),
  upsert: z.lazy(() => TicketEventUpsertWithoutClaimsInputSchema).optional(),
  connect: z.lazy(() => TicketEventWhereUniqueInputSchema).optional(),
  update: z.union([ z.lazy(() => TicketEventUpdateToOneWithWhereWithoutClaimsInputSchema), z.lazy(() => TicketEventUpdateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedUpdateWithoutClaimsInputSchema) ]).optional(),
});

export const NestedIntFilterSchema: z.ZodType<Prisma.NestedIntFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntFilterSchema) ]).optional(),
});

export const NestedStringFilterSchema: z.ZodType<Prisma.NestedStringFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringFilterSchema) ]).optional(),
});

export const NestedDateTimeFilterSchema: z.ZodType<Prisma.NestedDateTimeFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeFilterSchema) ]).optional(),
});

export const NestedIntWithAggregatesFilterSchema: z.ZodType<Prisma.NestedIntWithAggregatesFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedIntWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _avg: z.lazy(() => NestedFloatFilterSchema).optional(),
  _sum: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedIntFilterSchema).optional(),
  _max: z.lazy(() => NestedIntFilterSchema).optional(),
});

export const NestedFloatFilterSchema: z.ZodType<Prisma.NestedFloatFilter> = z.strictObject({
  equals: z.number().optional(),
  in: z.number().array().optional(),
  notIn: z.number().array().optional(),
  lt: z.number().optional(),
  lte: z.number().optional(),
  gt: z.number().optional(),
  gte: z.number().optional(),
  not: z.union([ z.number(),z.lazy(() => NestedFloatFilterSchema) ]).optional(),
});

export const NestedStringWithAggregatesFilterSchema: z.ZodType<Prisma.NestedStringWithAggregatesFilter> = z.strictObject({
  equals: z.string().optional(),
  in: z.string().array().optional(),
  notIn: z.string().array().optional(),
  lt: z.string().optional(),
  lte: z.string().optional(),
  gt: z.string().optional(),
  gte: z.string().optional(),
  contains: z.string().optional(),
  startsWith: z.string().optional(),
  endsWith: z.string().optional(),
  not: z.union([ z.string(),z.lazy(() => NestedStringWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedStringFilterSchema).optional(),
  _max: z.lazy(() => NestedStringFilterSchema).optional(),
});

export const NestedDateTimeWithAggregatesFilterSchema: z.ZodType<Prisma.NestedDateTimeWithAggregatesFilter> = z.strictObject({
  equals: z.coerce.date().optional(),
  in: z.coerce.date().array().optional(),
  notIn: z.coerce.date().array().optional(),
  lt: z.coerce.date().optional(),
  lte: z.coerce.date().optional(),
  gt: z.coerce.date().optional(),
  gte: z.coerce.date().optional(),
  not: z.union([ z.coerce.date(),z.lazy(() => NestedDateTimeWithAggregatesFilterSchema) ]).optional(),
  _count: z.lazy(() => NestedIntFilterSchema).optional(),
  _min: z.lazy(() => NestedDateTimeFilterSchema).optional(),
  _max: z.lazy(() => NestedDateTimeFilterSchema).optional(),
});

export const ItemCommentCreateWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentCreateWithoutItemInput> = z.strictObject({
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemCommentUncheckedCreateWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUncheckedCreateWithoutItemInput> = z.strictObject({
  id: z.number().int().optional(),
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemCommentCreateOrConnectWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentCreateOrConnectWithoutItemInput> = z.strictObject({
  where: z.lazy(() => ItemCommentWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ItemCommentCreateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema) ]),
});

export const ItemCommentCreateManyItemInputEnvelopeSchema: z.ZodType<Prisma.ItemCommentCreateManyItemInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => ItemCommentCreateManyItemInputSchema), z.lazy(() => ItemCommentCreateManyItemInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const ItemCommentUpsertWithWhereUniqueWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUpsertWithWhereUniqueWithoutItemInput> = z.strictObject({
  where: z.lazy(() => ItemCommentWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => ItemCommentUpdateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedUpdateWithoutItemInputSchema) ]),
  create: z.union([ z.lazy(() => ItemCommentCreateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedCreateWithoutItemInputSchema) ]),
});

export const ItemCommentUpdateWithWhereUniqueWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUpdateWithWhereUniqueWithoutItemInput> = z.strictObject({
  where: z.lazy(() => ItemCommentWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => ItemCommentUpdateWithoutItemInputSchema), z.lazy(() => ItemCommentUncheckedUpdateWithoutItemInputSchema) ]),
});

export const ItemCommentUpdateManyWithWhereWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUpdateManyWithWhereWithoutItemInput> = z.strictObject({
  where: z.lazy(() => ItemCommentScalarWhereInputSchema),
  data: z.union([ z.lazy(() => ItemCommentUpdateManyMutationInputSchema), z.lazy(() => ItemCommentUncheckedUpdateManyWithoutItemInputSchema) ]),
});

export const ItemCommentScalarWhereInputSchema: z.ZodType<Prisma.ItemCommentScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => ItemCommentScalarWhereInputSchema), z.lazy(() => ItemCommentScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => ItemCommentScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => ItemCommentScalarWhereInputSchema), z.lazy(() => ItemCommentScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  itemId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  authorName: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  content: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const ItemCreateWithoutCommentsInputSchema: z.ZodType<Prisma.ItemCreateWithoutCommentsInput> = z.strictObject({
  title: z.string(),
  category: z.string(),
  status: z.string().optional(),
  score: z.number().int().optional(),
  body: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemUncheckedCreateWithoutCommentsInputSchema: z.ZodType<Prisma.ItemUncheckedCreateWithoutCommentsInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string(),
  category: z.string(),
  status: z.string().optional(),
  score: z.number().int().optional(),
  body: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemCreateOrConnectWithoutCommentsInputSchema: z.ZodType<Prisma.ItemCreateOrConnectWithoutCommentsInput> = z.strictObject({
  where: z.lazy(() => ItemWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => ItemCreateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedCreateWithoutCommentsInputSchema) ]),
});

export const ItemUpsertWithoutCommentsInputSchema: z.ZodType<Prisma.ItemUpsertWithoutCommentsInput> = z.strictObject({
  update: z.union([ z.lazy(() => ItemUpdateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedUpdateWithoutCommentsInputSchema) ]),
  create: z.union([ z.lazy(() => ItemCreateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedCreateWithoutCommentsInputSchema) ]),
  where: z.lazy(() => ItemWhereInputSchema).optional(),
});

export const ItemUpdateToOneWithWhereWithoutCommentsInputSchema: z.ZodType<Prisma.ItemUpdateToOneWithWhereWithoutCommentsInput> = z.strictObject({
  where: z.lazy(() => ItemWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => ItemUpdateWithoutCommentsInputSchema), z.lazy(() => ItemUncheckedUpdateWithoutCommentsInputSchema) ]),
});

export const ItemUpdateWithoutCommentsInputSchema: z.ZodType<Prisma.ItemUpdateWithoutCommentsInput> = z.strictObject({
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  body: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemUncheckedUpdateWithoutCommentsInputSchema: z.ZodType<Prisma.ItemUncheckedUpdateWithoutCommentsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  category: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  status: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  score: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  body: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimCreateWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimCreateWithoutEventInput> = z.strictObject({
  claimantKey: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const TicketClaimUncheckedCreateWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUncheckedCreateWithoutEventInput> = z.strictObject({
  id: z.number().int().optional(),
  claimantKey: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const TicketClaimCreateOrConnectWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimCreateOrConnectWithoutEventInput> = z.strictObject({
  where: z.lazy(() => TicketClaimWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TicketClaimCreateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema) ]),
});

export const TicketClaimCreateManyEventInputEnvelopeSchema: z.ZodType<Prisma.TicketClaimCreateManyEventInputEnvelope> = z.strictObject({
  data: z.union([ z.lazy(() => TicketClaimCreateManyEventInputSchema), z.lazy(() => TicketClaimCreateManyEventInputSchema).array() ]),
  skipDuplicates: z.boolean().optional(),
});

export const TicketClaimUpsertWithWhereUniqueWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUpsertWithWhereUniqueWithoutEventInput> = z.strictObject({
  where: z.lazy(() => TicketClaimWhereUniqueInputSchema),
  update: z.union([ z.lazy(() => TicketClaimUpdateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedUpdateWithoutEventInputSchema) ]),
  create: z.union([ z.lazy(() => TicketClaimCreateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedCreateWithoutEventInputSchema) ]),
});

export const TicketClaimUpdateWithWhereUniqueWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUpdateWithWhereUniqueWithoutEventInput> = z.strictObject({
  where: z.lazy(() => TicketClaimWhereUniqueInputSchema),
  data: z.union([ z.lazy(() => TicketClaimUpdateWithoutEventInputSchema), z.lazy(() => TicketClaimUncheckedUpdateWithoutEventInputSchema) ]),
});

export const TicketClaimUpdateManyWithWhereWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUpdateManyWithWhereWithoutEventInput> = z.strictObject({
  where: z.lazy(() => TicketClaimScalarWhereInputSchema),
  data: z.union([ z.lazy(() => TicketClaimUpdateManyMutationInputSchema), z.lazy(() => TicketClaimUncheckedUpdateManyWithoutEventInputSchema) ]),
});

export const TicketClaimScalarWhereInputSchema: z.ZodType<Prisma.TicketClaimScalarWhereInput> = z.strictObject({
  AND: z.union([ z.lazy(() => TicketClaimScalarWhereInputSchema), z.lazy(() => TicketClaimScalarWhereInputSchema).array() ]).optional(),
  OR: z.lazy(() => TicketClaimScalarWhereInputSchema).array().optional(),
  NOT: z.union([ z.lazy(() => TicketClaimScalarWhereInputSchema), z.lazy(() => TicketClaimScalarWhereInputSchema).array() ]).optional(),
  id: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  eventId: z.union([ z.lazy(() => IntFilterSchema), z.number() ]).optional(),
  claimantKey: z.union([ z.lazy(() => StringFilterSchema), z.string() ]).optional(),
  createdAt: z.union([ z.lazy(() => DateTimeFilterSchema), z.coerce.date() ]).optional(),
});

export const TicketEventCreateWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventCreateWithoutClaimsInput> = z.strictObject({
  title: z.string(),
  totalStock: z.number().int(),
  remainingStock: z.number().int(),
  version: z.number().int().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TicketEventUncheckedCreateWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventUncheckedCreateWithoutClaimsInput> = z.strictObject({
  id: z.number().int().optional(),
  title: z.string(),
  totalStock: z.number().int(),
  remainingStock: z.number().int(),
  version: z.number().int().optional(),
  updatedAt: z.coerce.date().optional(),
});

export const TicketEventCreateOrConnectWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventCreateOrConnectWithoutClaimsInput> = z.strictObject({
  where: z.lazy(() => TicketEventWhereUniqueInputSchema),
  create: z.union([ z.lazy(() => TicketEventCreateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedCreateWithoutClaimsInputSchema) ]),
});

export const TicketEventUpsertWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventUpsertWithoutClaimsInput> = z.strictObject({
  update: z.union([ z.lazy(() => TicketEventUpdateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedUpdateWithoutClaimsInputSchema) ]),
  create: z.union([ z.lazy(() => TicketEventCreateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedCreateWithoutClaimsInputSchema) ]),
  where: z.lazy(() => TicketEventWhereInputSchema).optional(),
});

export const TicketEventUpdateToOneWithWhereWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventUpdateToOneWithWhereWithoutClaimsInput> = z.strictObject({
  where: z.lazy(() => TicketEventWhereInputSchema).optional(),
  data: z.union([ z.lazy(() => TicketEventUpdateWithoutClaimsInputSchema), z.lazy(() => TicketEventUncheckedUpdateWithoutClaimsInputSchema) ]),
});

export const TicketEventUpdateWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventUpdateWithoutClaimsInput> = z.strictObject({
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  totalStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  remainingStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  version: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketEventUncheckedUpdateWithoutClaimsInputSchema: z.ZodType<Prisma.TicketEventUncheckedUpdateWithoutClaimsInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  title: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  totalStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  remainingStock: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  version: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  updatedAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemCommentCreateManyItemInputSchema: z.ZodType<Prisma.ItemCommentCreateManyItemInput> = z.strictObject({
  id: z.number().int().optional(),
  authorName: z.string(),
  content: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const ItemCommentUpdateWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUpdateWithoutItemInput> = z.strictObject({
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemCommentUncheckedUpdateWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUncheckedUpdateWithoutItemInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const ItemCommentUncheckedUpdateManyWithoutItemInputSchema: z.ZodType<Prisma.ItemCommentUncheckedUpdateManyWithoutItemInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  authorName: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  content: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimCreateManyEventInputSchema: z.ZodType<Prisma.TicketClaimCreateManyEventInput> = z.strictObject({
  id: z.number().int().optional(),
  claimantKey: z.string(),
  createdAt: z.coerce.date().optional(),
});

export const TicketClaimUpdateWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUpdateWithoutEventInput> = z.strictObject({
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimUncheckedUpdateWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUncheckedUpdateWithoutEventInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

export const TicketClaimUncheckedUpdateManyWithoutEventInputSchema: z.ZodType<Prisma.TicketClaimUncheckedUpdateManyWithoutEventInput> = z.strictObject({
  id: z.union([ z.number().int(),z.lazy(() => IntFieldUpdateOperationsInputSchema) ]).optional(),
  claimantKey: z.union([ z.string(),z.lazy(() => StringFieldUpdateOperationsInputSchema) ]).optional(),
  createdAt: z.union([ z.coerce.date(),z.lazy(() => DateTimeFieldUpdateOperationsInputSchema) ]).optional(),
});

/////////////////////////////////////////
// ARGS
/////////////////////////////////////////

export const ItemFindFirstArgsSchema: z.ZodType<Prisma.ItemFindFirstArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereInputSchema.optional(), 
  orderBy: z.union([ ItemOrderByWithRelationInputSchema.array(), ItemOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ItemScalarFieldEnumSchema, ItemScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ItemFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ItemFindFirstOrThrowArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereInputSchema.optional(), 
  orderBy: z.union([ ItemOrderByWithRelationInputSchema.array(), ItemOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ItemScalarFieldEnumSchema, ItemScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ItemFindManyArgsSchema: z.ZodType<Prisma.ItemFindManyArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereInputSchema.optional(), 
  orderBy: z.union([ ItemOrderByWithRelationInputSchema.array(), ItemOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ItemScalarFieldEnumSchema, ItemScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ItemAggregateArgsSchema: z.ZodType<Prisma.ItemAggregateArgs> = z.object({
  where: ItemWhereInputSchema.optional(), 
  orderBy: z.union([ ItemOrderByWithRelationInputSchema.array(), ItemOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ItemGroupByArgsSchema: z.ZodType<Prisma.ItemGroupByArgs> = z.object({
  where: ItemWhereInputSchema.optional(), 
  orderBy: z.union([ ItemOrderByWithAggregationInputSchema.array(), ItemOrderByWithAggregationInputSchema ]).optional(),
  by: ItemScalarFieldEnumSchema.array(), 
  having: ItemScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ItemFindUniqueArgsSchema: z.ZodType<Prisma.ItemFindUniqueArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereUniqueInputSchema, 
}).strict();

export const ItemFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ItemFindUniqueOrThrowArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereUniqueInputSchema, 
}).strict();

export const ItemCommentFindFirstArgsSchema: z.ZodType<Prisma.ItemCommentFindFirstArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereInputSchema.optional(), 
  orderBy: z.union([ ItemCommentOrderByWithRelationInputSchema.array(), ItemCommentOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemCommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ItemCommentScalarFieldEnumSchema, ItemCommentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ItemCommentFindFirstOrThrowArgsSchema: z.ZodType<Prisma.ItemCommentFindFirstOrThrowArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereInputSchema.optional(), 
  orderBy: z.union([ ItemCommentOrderByWithRelationInputSchema.array(), ItemCommentOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemCommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ItemCommentScalarFieldEnumSchema, ItemCommentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ItemCommentFindManyArgsSchema: z.ZodType<Prisma.ItemCommentFindManyArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereInputSchema.optional(), 
  orderBy: z.union([ ItemCommentOrderByWithRelationInputSchema.array(), ItemCommentOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemCommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ ItemCommentScalarFieldEnumSchema, ItemCommentScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const ItemCommentAggregateArgsSchema: z.ZodType<Prisma.ItemCommentAggregateArgs> = z.object({
  where: ItemCommentWhereInputSchema.optional(), 
  orderBy: z.union([ ItemCommentOrderByWithRelationInputSchema.array(), ItemCommentOrderByWithRelationInputSchema ]).optional(),
  cursor: ItemCommentWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ItemCommentGroupByArgsSchema: z.ZodType<Prisma.ItemCommentGroupByArgs> = z.object({
  where: ItemCommentWhereInputSchema.optional(), 
  orderBy: z.union([ ItemCommentOrderByWithAggregationInputSchema.array(), ItemCommentOrderByWithAggregationInputSchema ]).optional(),
  by: ItemCommentScalarFieldEnumSchema.array(), 
  having: ItemCommentScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const ItemCommentFindUniqueArgsSchema: z.ZodType<Prisma.ItemCommentFindUniqueArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereUniqueInputSchema, 
}).strict();

export const ItemCommentFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.ItemCommentFindUniqueOrThrowArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereUniqueInputSchema, 
}).strict();

export const TicketEventFindFirstArgsSchema: z.ZodType<Prisma.TicketEventFindFirstArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereInputSchema.optional(), 
  orderBy: z.union([ TicketEventOrderByWithRelationInputSchema.array(), TicketEventOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketEventWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TicketEventScalarFieldEnumSchema, TicketEventScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TicketEventFindFirstOrThrowArgsSchema: z.ZodType<Prisma.TicketEventFindFirstOrThrowArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereInputSchema.optional(), 
  orderBy: z.union([ TicketEventOrderByWithRelationInputSchema.array(), TicketEventOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketEventWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TicketEventScalarFieldEnumSchema, TicketEventScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TicketEventFindManyArgsSchema: z.ZodType<Prisma.TicketEventFindManyArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereInputSchema.optional(), 
  orderBy: z.union([ TicketEventOrderByWithRelationInputSchema.array(), TicketEventOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketEventWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TicketEventScalarFieldEnumSchema, TicketEventScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TicketEventAggregateArgsSchema: z.ZodType<Prisma.TicketEventAggregateArgs> = z.object({
  where: TicketEventWhereInputSchema.optional(), 
  orderBy: z.union([ TicketEventOrderByWithRelationInputSchema.array(), TicketEventOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketEventWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TicketEventGroupByArgsSchema: z.ZodType<Prisma.TicketEventGroupByArgs> = z.object({
  where: TicketEventWhereInputSchema.optional(), 
  orderBy: z.union([ TicketEventOrderByWithAggregationInputSchema.array(), TicketEventOrderByWithAggregationInputSchema ]).optional(),
  by: TicketEventScalarFieldEnumSchema.array(), 
  having: TicketEventScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TicketEventFindUniqueArgsSchema: z.ZodType<Prisma.TicketEventFindUniqueArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereUniqueInputSchema, 
}).strict();

export const TicketEventFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.TicketEventFindUniqueOrThrowArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereUniqueInputSchema, 
}).strict();

export const TicketClaimFindFirstArgsSchema: z.ZodType<Prisma.TicketClaimFindFirstArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereInputSchema.optional(), 
  orderBy: z.union([ TicketClaimOrderByWithRelationInputSchema.array(), TicketClaimOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketClaimWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TicketClaimScalarFieldEnumSchema, TicketClaimScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TicketClaimFindFirstOrThrowArgsSchema: z.ZodType<Prisma.TicketClaimFindFirstOrThrowArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereInputSchema.optional(), 
  orderBy: z.union([ TicketClaimOrderByWithRelationInputSchema.array(), TicketClaimOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketClaimWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TicketClaimScalarFieldEnumSchema, TicketClaimScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TicketClaimFindManyArgsSchema: z.ZodType<Prisma.TicketClaimFindManyArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereInputSchema.optional(), 
  orderBy: z.union([ TicketClaimOrderByWithRelationInputSchema.array(), TicketClaimOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketClaimWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ TicketClaimScalarFieldEnumSchema, TicketClaimScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const TicketClaimAggregateArgsSchema: z.ZodType<Prisma.TicketClaimAggregateArgs> = z.object({
  where: TicketClaimWhereInputSchema.optional(), 
  orderBy: z.union([ TicketClaimOrderByWithRelationInputSchema.array(), TicketClaimOrderByWithRelationInputSchema ]).optional(),
  cursor: TicketClaimWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TicketClaimGroupByArgsSchema: z.ZodType<Prisma.TicketClaimGroupByArgs> = z.object({
  where: TicketClaimWhereInputSchema.optional(), 
  orderBy: z.union([ TicketClaimOrderByWithAggregationInputSchema.array(), TicketClaimOrderByWithAggregationInputSchema ]).optional(),
  by: TicketClaimScalarFieldEnumSchema.array(), 
  having: TicketClaimScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const TicketClaimFindUniqueArgsSchema: z.ZodType<Prisma.TicketClaimFindUniqueArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereUniqueInputSchema, 
}).strict();

export const TicketClaimFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.TicketClaimFindUniqueOrThrowArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereUniqueInputSchema, 
}).strict();

export const EventLogFindFirstArgsSchema: z.ZodType<Prisma.EventLogFindFirstArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereInputSchema.optional(), 
  orderBy: z.union([ EventLogOrderByWithRelationInputSchema.array(), EventLogOrderByWithRelationInputSchema ]).optional(),
  cursor: EventLogWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EventLogScalarFieldEnumSchema, EventLogScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EventLogFindFirstOrThrowArgsSchema: z.ZodType<Prisma.EventLogFindFirstOrThrowArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereInputSchema.optional(), 
  orderBy: z.union([ EventLogOrderByWithRelationInputSchema.array(), EventLogOrderByWithRelationInputSchema ]).optional(),
  cursor: EventLogWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EventLogScalarFieldEnumSchema, EventLogScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EventLogFindManyArgsSchema: z.ZodType<Prisma.EventLogFindManyArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereInputSchema.optional(), 
  orderBy: z.union([ EventLogOrderByWithRelationInputSchema.array(), EventLogOrderByWithRelationInputSchema ]).optional(),
  cursor: EventLogWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
  distinct: z.union([ EventLogScalarFieldEnumSchema, EventLogScalarFieldEnumSchema.array() ]).optional(),
}).strict();

export const EventLogAggregateArgsSchema: z.ZodType<Prisma.EventLogAggregateArgs> = z.object({
  where: EventLogWhereInputSchema.optional(), 
  orderBy: z.union([ EventLogOrderByWithRelationInputSchema.array(), EventLogOrderByWithRelationInputSchema ]).optional(),
  cursor: EventLogWhereUniqueInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const EventLogGroupByArgsSchema: z.ZodType<Prisma.EventLogGroupByArgs> = z.object({
  where: EventLogWhereInputSchema.optional(), 
  orderBy: z.union([ EventLogOrderByWithAggregationInputSchema.array(), EventLogOrderByWithAggregationInputSchema ]).optional(),
  by: EventLogScalarFieldEnumSchema.array(), 
  having: EventLogScalarWhereWithAggregatesInputSchema.optional(), 
  take: z.number().optional(),
  skip: z.number().optional(),
}).strict();

export const EventLogFindUniqueArgsSchema: z.ZodType<Prisma.EventLogFindUniqueArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereUniqueInputSchema, 
}).strict();

export const EventLogFindUniqueOrThrowArgsSchema: z.ZodType<Prisma.EventLogFindUniqueOrThrowArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereUniqueInputSchema, 
}).strict();

export const ItemCreateArgsSchema: z.ZodType<Prisma.ItemCreateArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  data: z.union([ ItemCreateInputSchema, ItemUncheckedCreateInputSchema ]),
}).strict();

export const ItemUpsertArgsSchema: z.ZodType<Prisma.ItemUpsertArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereUniqueInputSchema, 
  create: z.union([ ItemCreateInputSchema, ItemUncheckedCreateInputSchema ]),
  update: z.union([ ItemUpdateInputSchema, ItemUncheckedUpdateInputSchema ]),
}).strict();

export const ItemCreateManyArgsSchema: z.ZodType<Prisma.ItemCreateManyArgs> = z.object({
  data: z.union([ ItemCreateManyInputSchema, ItemCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ItemCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ItemCreateManyAndReturnArgs> = z.object({
  data: z.union([ ItemCreateManyInputSchema, ItemCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ItemDeleteArgsSchema: z.ZodType<Prisma.ItemDeleteArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  where: ItemWhereUniqueInputSchema, 
}).strict();

export const ItemUpdateArgsSchema: z.ZodType<Prisma.ItemUpdateArgs> = z.object({
  select: ItemSelectSchema.optional(),
  include: ItemIncludeSchema.optional(),
  data: z.union([ ItemUpdateInputSchema, ItemUncheckedUpdateInputSchema ]),
  where: ItemWhereUniqueInputSchema, 
}).strict();

export const ItemUpdateManyArgsSchema: z.ZodType<Prisma.ItemUpdateManyArgs> = z.object({
  data: z.union([ ItemUpdateManyMutationInputSchema, ItemUncheckedUpdateManyInputSchema ]),
  where: ItemWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ItemUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.ItemUpdateManyAndReturnArgs> = z.object({
  data: z.union([ ItemUpdateManyMutationInputSchema, ItemUncheckedUpdateManyInputSchema ]),
  where: ItemWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ItemDeleteManyArgsSchema: z.ZodType<Prisma.ItemDeleteManyArgs> = z.object({
  where: ItemWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ItemCommentCreateArgsSchema: z.ZodType<Prisma.ItemCommentCreateArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  data: z.union([ ItemCommentCreateInputSchema, ItemCommentUncheckedCreateInputSchema ]),
}).strict();

export const ItemCommentUpsertArgsSchema: z.ZodType<Prisma.ItemCommentUpsertArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereUniqueInputSchema, 
  create: z.union([ ItemCommentCreateInputSchema, ItemCommentUncheckedCreateInputSchema ]),
  update: z.union([ ItemCommentUpdateInputSchema, ItemCommentUncheckedUpdateInputSchema ]),
}).strict();

export const ItemCommentCreateManyArgsSchema: z.ZodType<Prisma.ItemCommentCreateManyArgs> = z.object({
  data: z.union([ ItemCommentCreateManyInputSchema, ItemCommentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ItemCommentCreateManyAndReturnArgsSchema: z.ZodType<Prisma.ItemCommentCreateManyAndReturnArgs> = z.object({
  data: z.union([ ItemCommentCreateManyInputSchema, ItemCommentCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const ItemCommentDeleteArgsSchema: z.ZodType<Prisma.ItemCommentDeleteArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  where: ItemCommentWhereUniqueInputSchema, 
}).strict();

export const ItemCommentUpdateArgsSchema: z.ZodType<Prisma.ItemCommentUpdateArgs> = z.object({
  select: ItemCommentSelectSchema.optional(),
  include: ItemCommentIncludeSchema.optional(),
  data: z.union([ ItemCommentUpdateInputSchema, ItemCommentUncheckedUpdateInputSchema ]),
  where: ItemCommentWhereUniqueInputSchema, 
}).strict();

export const ItemCommentUpdateManyArgsSchema: z.ZodType<Prisma.ItemCommentUpdateManyArgs> = z.object({
  data: z.union([ ItemCommentUpdateManyMutationInputSchema, ItemCommentUncheckedUpdateManyInputSchema ]),
  where: ItemCommentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ItemCommentUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.ItemCommentUpdateManyAndReturnArgs> = z.object({
  data: z.union([ ItemCommentUpdateManyMutationInputSchema, ItemCommentUncheckedUpdateManyInputSchema ]),
  where: ItemCommentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const ItemCommentDeleteManyArgsSchema: z.ZodType<Prisma.ItemCommentDeleteManyArgs> = z.object({
  where: ItemCommentWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TicketEventCreateArgsSchema: z.ZodType<Prisma.TicketEventCreateArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  data: z.union([ TicketEventCreateInputSchema, TicketEventUncheckedCreateInputSchema ]),
}).strict();

export const TicketEventUpsertArgsSchema: z.ZodType<Prisma.TicketEventUpsertArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereUniqueInputSchema, 
  create: z.union([ TicketEventCreateInputSchema, TicketEventUncheckedCreateInputSchema ]),
  update: z.union([ TicketEventUpdateInputSchema, TicketEventUncheckedUpdateInputSchema ]),
}).strict();

export const TicketEventCreateManyArgsSchema: z.ZodType<Prisma.TicketEventCreateManyArgs> = z.object({
  data: z.union([ TicketEventCreateManyInputSchema, TicketEventCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TicketEventCreateManyAndReturnArgsSchema: z.ZodType<Prisma.TicketEventCreateManyAndReturnArgs> = z.object({
  data: z.union([ TicketEventCreateManyInputSchema, TicketEventCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TicketEventDeleteArgsSchema: z.ZodType<Prisma.TicketEventDeleteArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  where: TicketEventWhereUniqueInputSchema, 
}).strict();

export const TicketEventUpdateArgsSchema: z.ZodType<Prisma.TicketEventUpdateArgs> = z.object({
  select: TicketEventSelectSchema.optional(),
  include: TicketEventIncludeSchema.optional(),
  data: z.union([ TicketEventUpdateInputSchema, TicketEventUncheckedUpdateInputSchema ]),
  where: TicketEventWhereUniqueInputSchema, 
}).strict();

export const TicketEventUpdateManyArgsSchema: z.ZodType<Prisma.TicketEventUpdateManyArgs> = z.object({
  data: z.union([ TicketEventUpdateManyMutationInputSchema, TicketEventUncheckedUpdateManyInputSchema ]),
  where: TicketEventWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TicketEventUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.TicketEventUpdateManyAndReturnArgs> = z.object({
  data: z.union([ TicketEventUpdateManyMutationInputSchema, TicketEventUncheckedUpdateManyInputSchema ]),
  where: TicketEventWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TicketEventDeleteManyArgsSchema: z.ZodType<Prisma.TicketEventDeleteManyArgs> = z.object({
  where: TicketEventWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TicketClaimCreateArgsSchema: z.ZodType<Prisma.TicketClaimCreateArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  data: z.union([ TicketClaimCreateInputSchema, TicketClaimUncheckedCreateInputSchema ]),
}).strict();

export const TicketClaimUpsertArgsSchema: z.ZodType<Prisma.TicketClaimUpsertArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereUniqueInputSchema, 
  create: z.union([ TicketClaimCreateInputSchema, TicketClaimUncheckedCreateInputSchema ]),
  update: z.union([ TicketClaimUpdateInputSchema, TicketClaimUncheckedUpdateInputSchema ]),
}).strict();

export const TicketClaimCreateManyArgsSchema: z.ZodType<Prisma.TicketClaimCreateManyArgs> = z.object({
  data: z.union([ TicketClaimCreateManyInputSchema, TicketClaimCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TicketClaimCreateManyAndReturnArgsSchema: z.ZodType<Prisma.TicketClaimCreateManyAndReturnArgs> = z.object({
  data: z.union([ TicketClaimCreateManyInputSchema, TicketClaimCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const TicketClaimDeleteArgsSchema: z.ZodType<Prisma.TicketClaimDeleteArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  where: TicketClaimWhereUniqueInputSchema, 
}).strict();

export const TicketClaimUpdateArgsSchema: z.ZodType<Prisma.TicketClaimUpdateArgs> = z.object({
  select: TicketClaimSelectSchema.optional(),
  include: TicketClaimIncludeSchema.optional(),
  data: z.union([ TicketClaimUpdateInputSchema, TicketClaimUncheckedUpdateInputSchema ]),
  where: TicketClaimWhereUniqueInputSchema, 
}).strict();

export const TicketClaimUpdateManyArgsSchema: z.ZodType<Prisma.TicketClaimUpdateManyArgs> = z.object({
  data: z.union([ TicketClaimUpdateManyMutationInputSchema, TicketClaimUncheckedUpdateManyInputSchema ]),
  where: TicketClaimWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TicketClaimUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.TicketClaimUpdateManyAndReturnArgs> = z.object({
  data: z.union([ TicketClaimUpdateManyMutationInputSchema, TicketClaimUncheckedUpdateManyInputSchema ]),
  where: TicketClaimWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const TicketClaimDeleteManyArgsSchema: z.ZodType<Prisma.TicketClaimDeleteManyArgs> = z.object({
  where: TicketClaimWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const EventLogCreateArgsSchema: z.ZodType<Prisma.EventLogCreateArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  data: z.union([ EventLogCreateInputSchema, EventLogUncheckedCreateInputSchema ]),
}).strict();

export const EventLogUpsertArgsSchema: z.ZodType<Prisma.EventLogUpsertArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereUniqueInputSchema, 
  create: z.union([ EventLogCreateInputSchema, EventLogUncheckedCreateInputSchema ]),
  update: z.union([ EventLogUpdateInputSchema, EventLogUncheckedUpdateInputSchema ]),
}).strict();

export const EventLogCreateManyArgsSchema: z.ZodType<Prisma.EventLogCreateManyArgs> = z.object({
  data: z.union([ EventLogCreateManyInputSchema, EventLogCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const EventLogCreateManyAndReturnArgsSchema: z.ZodType<Prisma.EventLogCreateManyAndReturnArgs> = z.object({
  data: z.union([ EventLogCreateManyInputSchema, EventLogCreateManyInputSchema.array() ]),
  skipDuplicates: z.boolean().optional(),
}).strict();

export const EventLogDeleteArgsSchema: z.ZodType<Prisma.EventLogDeleteArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  where: EventLogWhereUniqueInputSchema, 
}).strict();

export const EventLogUpdateArgsSchema: z.ZodType<Prisma.EventLogUpdateArgs> = z.object({
  select: EventLogSelectSchema.optional(),
  data: z.union([ EventLogUpdateInputSchema, EventLogUncheckedUpdateInputSchema ]),
  where: EventLogWhereUniqueInputSchema, 
}).strict();

export const EventLogUpdateManyArgsSchema: z.ZodType<Prisma.EventLogUpdateManyArgs> = z.object({
  data: z.union([ EventLogUpdateManyMutationInputSchema, EventLogUncheckedUpdateManyInputSchema ]),
  where: EventLogWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const EventLogUpdateManyAndReturnArgsSchema: z.ZodType<Prisma.EventLogUpdateManyAndReturnArgs> = z.object({
  data: z.union([ EventLogUpdateManyMutationInputSchema, EventLogUncheckedUpdateManyInputSchema ]),
  where: EventLogWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();

export const EventLogDeleteManyArgsSchema: z.ZodType<Prisma.EventLogDeleteManyArgs> = z.object({
  where: EventLogWhereInputSchema.optional(), 
  limit: z.number().optional(),
}).strict();
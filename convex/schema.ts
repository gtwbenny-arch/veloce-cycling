import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';

/**
 * The catalog tables store the shape of the objects declared in src/types.
 * Payloads use v.any() so the existing TypeScript interfaces remain the single
 * source of truth for validation on the client and in the query handlers.
 */
export default defineSchema({
  bikes: defineTable({ id: v.string(), data: v.any() }).index('by_product_id', ['id']),
  gear: defineTable({ id: v.string(), data: v.any() }).index('by_product_id', ['id']),
  routes: defineTable({ id: v.string(), data: v.any() }).index('by_product_id', ['id']),

  // Guest state is keyed by an anonymous session id generated in the browser.
  carts: defineTable({
    sessionId: v.string(),
    items: v.array(v.any()),
    couponCode: v.string(),
    appliedDiscountPct: v.number(),
    appliedDiscountFixed: v.number(),
    updatedAt: v.number(),
  }).index('by_session', ['sessionId']),

  wishlists: defineTable({
    sessionId: v.string(),
    productIds: v.array(v.string()),
    updatedAt: v.number(),
  }).index('by_session', ['sessionId']),

  orders: defineTable({
    orderId: v.string(),
    sessionId: v.string(),
    data: v.any(),
    createdAt: v.number(),
  })
    .index('by_order', ['orderId'])
    .index('by_session', ['sessionId']),
});

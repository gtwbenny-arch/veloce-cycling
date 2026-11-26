import { v } from 'convex/values';
import { mutation, query } from './_generated/server';
import type { OrderConfirmation } from '../src/types';

/** Idempotent: re-submitting the same orderId will not create a duplicate. */
export const place = mutation({
  args: { sessionId: v.string(), order: v.any() },
  handler: async (ctx, args) => {
    const order = args.order as OrderConfirmation;
    const existing = await ctx.db
      .query('orders')
      .withIndex('by_order', (q) => q.eq('orderId', order.orderId))
      .unique();
    if (existing) {
      return existing.orderId;
    }
    await ctx.db.insert('orders', {
      orderId: order.orderId,
      sessionId: args.sessionId,
      data: order,
      createdAt: Date.now(),
    });
    return order.orderId;
  },
});

export const listBySession = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args): Promise<OrderConfirmation[]> => {
    const docs = await ctx.db
      .query('orders')
      .withIndex('by_session', (q) => q.eq('sessionId', args.sessionId))
      .collect();
    return docs.map((doc) => doc.data as OrderConfirmation);
  },
});

import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const get = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const doc = await ctx.db
      .query('wishlists')
      .withIndex('by_session', (q) => q.eq('sessionId', args.sessionId))
      .unique();
    return doc ?? null;
  },
});

export const set = mutation({
  args: { sessionId: v.string(), productIds: v.array(v.string()) },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('wishlists')
      .withIndex('by_session', (q) => q.eq('sessionId', args.sessionId))
      .unique();

    if (existing) {
      await ctx.db.patch(existing._id, { productIds: args.productIds, updatedAt: Date.now() });
      return existing._id;
    }
    return await ctx.db.insert('wishlists', {
      sessionId: args.sessionId,
      productIds: args.productIds,
      updatedAt: Date.now(),
    });
  },
});

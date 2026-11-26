import { v } from 'convex/values';
import { mutation, query } from './_generated/server';

export const get = query({
  args: { sessionId: v.string() },
  handler: async (ctx, args) => {
    const doc = await ctx.db
      .query('carts')
      .withIndex('by_session', (q) => q.eq('sessionId', args.sessionId))
      .unique();
    return doc ?? null;
  },
});

export const save = mutation({
  args: {
    sessionId: v.string(),
    items: v.array(v.any()),
    couponCode: v.string(),
    appliedDiscountPct: v.number(),
    appliedDiscountFixed: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query('carts')
      .withIndex('by_session', (q) => q.eq('sessionId', args.sessionId))
      .unique();

    const fields = {
      items: args.items,
      couponCode: args.couponCode,
      appliedDiscountPct: args.appliedDiscountPct,
      appliedDiscountFixed: args.appliedDiscountFixed,
      updatedAt: Date.now(),
    };

    if (existing) {
      await ctx.db.patch(existing._id, fields);
      return existing._id;
    }
    return await ctx.db.insert('carts', { sessionId: args.sessionId, ...fields });
  },
});

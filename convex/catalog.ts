import { v } from 'convex/values';
import { query } from './_generated/server';
import type { Bike, CyclingRoute, GearItem } from '../src/types';

/** The catalog is seeded from src/data with `convex import` (see README). */
export const listBikes = query({
  args: {},
  handler: async (ctx): Promise<Bike[]> =>
    (await ctx.db.query('bikes').collect()).map((doc) => doc.data as Bike),
});

export const getBike = query({
  args: { id: v.string() },
  handler: async (ctx, args): Promise<Bike | null> => {
    const doc = await ctx.db
      .query('bikes')
      .withIndex('by_product_id', (q) => q.eq('id', args.id))
      .unique();
    return doc ? (doc.data as Bike) : null;
  },
});

export const listGear = query({
  args: {},
  handler: async (ctx): Promise<GearItem[]> =>
    (await ctx.db.query('gear').collect()).map((doc) => doc.data as GearItem),
});

export const getGear = query({
  args: { id: v.string() },
  handler: async (ctx, args): Promise<GearItem | null> => {
    const doc = await ctx.db
      .query('gear')
      .withIndex('by_product_id', (q) => q.eq('id', args.id))
      .unique();
    return doc ? (doc.data as GearItem) : null;
  },
});

export const listRoutes = query({
  args: {},
  handler: async (ctx): Promise<CyclingRoute[]> =>
    (await ctx.db.query('routes').collect()).map((doc) => doc.data as CyclingRoute),
});

export const getRoute = query({
  args: { id: v.string() },
  handler: async (ctx, args): Promise<CyclingRoute | null> => {
    const doc = await ctx.db
      .query('routes')
      .withIndex('by_product_id', (q) => q.eq('id', args.id))
      .unique();
    return doc ? (doc.data as CyclingRoute) : null;
  },
});

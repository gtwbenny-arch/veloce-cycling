import { useQuery } from 'convex/react';
import { api } from '../../convex/_generated/api';
import { BIKES } from '../data/bikes';
import { GEAR_ITEMS } from '../data/gear';
import { ROUTES } from '../data/routes';
import { isConvexConfigured } from '../lib/convex';
import type { Bike, CyclingRoute, GearItem } from '../types';

const args = isConvexConfigured ? {} : 'skip';

/**
 * Catalog hooks read from Convex. Before a deployment is configured (or before
 * the catalog has been imported) they transparently fall back to the bundled
 * TypeScript data so the storefront never renders empty.
 */
export function useBikes(): Bike[] {
  const data = useQuery(api.catalog.listBikes, args) as Bike[] | undefined;
  return data?.length ? data : BIKES;
}

export function useGear(): GearItem[] {
  const data = useQuery(api.catalog.listGear, args) as GearItem[] | undefined;
  return data?.length ? data : GEAR_ITEMS;
}

export function useRoutes(): CyclingRoute[] {
  const data = useQuery(api.catalog.listRoutes, args) as CyclingRoute[] | undefined;
  return data?.length ? data : ROUTES;
}

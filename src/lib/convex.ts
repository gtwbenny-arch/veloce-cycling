import { ConvexReactClient } from 'convex/react';

const configuredUrl = import.meta.env.VITE_CONVEX_URL as string | undefined;

/** True only when a real Convex deployment URL has been supplied. */
export const isConvexConfigured =
  typeof configuredUrl === 'string' && /^https:\/\/.*\.convex\.(cloud|dev)$/.test(configuredUrl);

// A placeholder keeps the provider mounted before the deployment URL is set,
// so hooks can safely call useQuery(..., "skip") and use local fallback data.
export const convexUrl = isConvexConfigured
  ? configuredUrl!
  : 'https://placeholder.convex.cloud';

export const convexClient = new ConvexReactClient(convexUrl);

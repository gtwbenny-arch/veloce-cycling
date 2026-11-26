import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { RouteCard } from '../components/RouteCard';
import { RouteDetailModal } from '../components/RouteDetailModal';
import { useRoutes } from '../hooks/useCatalog';
import { CyclingRoute } from '../types';
import { Compass, MapPin, Download, TrendingUp } from 'lucide-react';

export const RoutesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const routeParam = searchParams.get('route');
  const routes = useRoutes();

  const [terrainFilter, setTerrainFilter] = useState<string>('all');
  const [activeRoute, setActiveRoute] = useState<CyclingRoute | null>(() => {
    if (routeParam) {
      return routes.find((r) => r.id === routeParam) || null;
    }
    return null;
  });

  const filteredRoutes = useMemo(() => {
    if (terrainFilter === 'all') return routes;
    return routes.filter((r) => r.terrain.toLowerCase().includes(terrainFilter.toLowerCase()));
  }, [terrainFilter, routes]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
          Global Route Database & GPX Archive
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
          Curated Mountain & Gravel Climbs
        </h1>
        <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
          Detailed elevation profiles, key mountain pass waypoints, and validated GPX track files ready to synchronize directly with your Garmin, Wahoo, or Karoo head units.
        </p>
      </div>

      {/* Terrain Filters Toolbar */}
      <div className="flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-x-auto self-start">
        {[
          { id: 'all', label: 'All Routes' },
          { id: 'alpine', label: 'Alpine Hairpins' },
          { id: 'asphalt', label: 'Classic Climbs' },
          { id: 'coastal', label: 'Coastal Highway' },
          { id: 'gravel', label: 'Gravel & Paved' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setTerrainFilter(tab.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              terrainFilter === tab.id
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredRoutes.map((route) => (
          <RouteCard
            key={route.id}
            route={route}
            onExplore={(r) => setActiveRoute(r)}
          />
        ))}
      </div>

      {/* Route Detail Modal */}
      <RouteDetailModal
        route={activeRoute}
        isOpen={Boolean(activeRoute)}
        onClose={() => setActiveRoute(null)}
      />
    </div>
  );
};

import React from 'react';
import { Download, TrendingUp, Compass } from 'lucide-react';
import { CyclingRoute } from '../types';
import { downloadRouteGpx } from '../utils/gpxGenerator';

interface RouteCardProps {
  route: CyclingRoute;
  onExplore: (route: CyclingRoute) => void;
}

export const RouteCard: React.FC<RouteCardProps> = ({ route, onExplore }) => {
  // Simple mini SVG elevation profile
  const minEle = Math.min(...route.elevationProfile.map((p) => p.elevationM));
  const maxEle = Math.max(...route.elevationProfile.map((p) => p.elevationM));
  const eleSpan = maxEle - minEle || 1;
  const maxDist = route.distanceKm;

  const pointsString = route.elevationProfile
    .map((p) => {
      const x = (p.distanceKm / maxDist) * 200;
      const y = 50 - ((p.elevationM - minEle) / eleSpan) * 38;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
      <div>
        {/* Route Top Image */}
        <div className="relative aspect-[16/9] bg-neutral-950 overflow-hidden">
          <img
            src={route.image}
            alt={route.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />

          {/* Location Badge */}
          <div className="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-800 text-[11px] font-mono text-neutral-300">
            {route.country}
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
            <span className="text-xs font-mono text-amber-400 font-semibold bg-neutral-950/80 px-2 py-0.5 rounded">
              {route.terrain}
            </span>
            <span className="text-xs text-neutral-300 font-mono">
              {route.difficulty}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <span>{route.location}</span>
            <span aria-hidden="true">·</span>
            <span>{route.bestSeason}</span>
          </div>

          <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mt-1 group-hover:text-amber-400 transition-colors">
            {route.name}
          </h3>

          <p className="text-xs text-neutral-400 mt-2 line-clamp-2">
            {route.description}
          </p>

          {/* Mini Elevation SVG preview */}
          <div className="mt-4 p-3 bg-neutral-950 rounded-xl border border-neutral-800">
            <div className="flex justify-between items-center text-[11px] text-neutral-400 mb-1">
              <span className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-amber-400" />
                Elevation Profile
              </span>
              <span className="font-mono text-white">+{route.elevationGainM}m</span>
            </div>
            <div className="h-12 w-full flex items-end">
              <svg viewBox="0 0 200 50" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <polyline
                  points={pointsString}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs pt-3 border-t border-neutral-800/80">
            <div>
              <span className="text-[10px] text-neutral-500 uppercase block">Distance</span>
              <span className="font-mono font-bold text-white tabular-nums">{route.distanceKm} km</span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 uppercase block">Avg Grade</span>
              <span className="font-mono font-bold text-white tabular-nums">{route.avgGradientPct}%</span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 uppercase block">Pace (~260W)</span>
              <span className="font-mono font-bold text-emerald-400 tabular-nums">{route.estimatedTimeHours.trained}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Buttons */}
      <div className="p-5 pt-0 flex items-center justify-between gap-3">
        <button
          onClick={() => downloadRouteGpx(route)}
          className="p-2.5 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-xl text-neutral-300 hover:text-white transition-colors"
          title="Download GPX File"
          aria-label="Download GPX file"
        >
          <Download className="w-4 h-4" />
        </button>

        <button
          onClick={() => onExplore(route)}
          className="flex-1 py-2.5 px-4 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs rounded-xl flex items-center justify-center transition-colors shadow-md"
        >
          <span>Explore Elevation</span>
        </button>
      </div>
    </div>
  );
};

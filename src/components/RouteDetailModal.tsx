import React, { useState } from 'react';
import { X, Download, MapPin, TrendingUp, Clock, Compass, Bookmark, Check } from 'lucide-react';
import { CyclingRoute } from '../types';
import { downloadRouteGpx } from '../utils/gpxGenerator';

interface RouteDetailModalProps {
  route: CyclingRoute | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RouteDetailModal: React.FC<RouteDetailModalProps> = ({
  route,
  isOpen,
  onClose,
}) => {
  const [downloadNotice, setDownloadNotice] = useState(false);
  const [savedToRides, setSavedToRides] = useState(() => {
    if (!route) return false;
    try {
      const saved = JSON.parse(localStorage.getItem('veloce_saved_routes') || '[]');
      return saved.includes(route.id);
    } catch {
      return false;
    }
  });

  if (!isOpen || !route) return null;

  const handleDownload = () => {
    downloadRouteGpx(route);
    setDownloadNotice(true);
    setTimeout(() => setDownloadNotice(false), 2400);
  };

  const handleToggleSave = () => {
    try {
      const saved: string[] = JSON.parse(localStorage.getItem('veloce_saved_routes') || '[]');
      let updated: string[];
      if (saved.includes(route.id)) {
        updated = saved.filter((id) => id !== route.id);
        setSavedToRides(false);
      } else {
        updated = [...saved, route.id];
        setSavedToRides(true);
      }
      localStorage.setItem('veloce_saved_routes', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Render SVG elevation chart
  const minEle = Math.min(...route.elevationProfile.map((p) => p.elevationM));
  const maxEle = Math.max(...route.elevationProfile.map((p) => p.elevationM));
  const eleSpan = maxEle - minEle || 1;
  const maxDist = route.distanceKm;

  const svgWidth = 600;
  const svgHeight = 160;

  const pointsString = route.elevationProfile
    .map((p) => {
      const x = (p.distanceKm / maxDist) * svgWidth;
      const y = svgHeight - ((p.elevationM - minEle) / eleSpan) * (svgHeight - 30) - 15;
      return `${x},${y}`;
    })
    .join(' ');

  const areaString = `0,${svgHeight} ${pointsString} ${svgWidth},${svgHeight}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-3xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden text-neutral-100 max-h-[90vh] flex flex-col my-8">
        {/* Header */}
        <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              {route.terrain} · {route.difficulty}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {/* Title and location */}
          <div>
            <h2 className="text-2xl font-bold font-display uppercase tracking-wide text-white">
              {route.name}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{route.location}, {route.country}</span>
              <span className="mx-1 text-neutral-600" aria-hidden="true">·</span>
              <span>Best Season: {route.bestSeason}</span>
            </div>
          </div>

          {/* Key Metrics Banner */}
          <div className="grid grid-cols-4 gap-3 p-4 bg-neutral-950 rounded-2xl border border-neutral-800 text-center">
            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Distance</span>
              <span className="text-lg font-bold font-mono text-white tabular-nums">{route.distanceKm}</span>
              <span className="text-[10px] text-neutral-500 block">km</span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Ascent</span>
              <span className="text-lg font-bold font-mono text-amber-400 tabular-nums">+{route.elevationGainM}</span>
              <span className="text-[10px] text-neutral-500 block">meters</span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Avg Grade</span>
              <span className="text-lg font-bold font-mono text-white tabular-nums">{route.avgGradientPct}%</span>
              <span className="text-[10px] text-neutral-500 block">Max: {route.maxGradientPct}%</span>
            </div>
            <div>
              <span className="text-[10px] text-neutral-500 uppercase tracking-wider block">Trained Time</span>
              <span className="text-lg font-bold font-mono text-emerald-400 tabular-nums">{route.estimatedTimeHours.trained}</span>
              <span className="text-[10px] text-neutral-500 block">~260W pace</span>
            </div>
          </div>

          {/* Elevation Profile Visualizer */}
          <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold text-neutral-300 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                Elevation Gradient Profile
              </span>
              <span className="text-neutral-500 font-mono text-[11px]">
                {minEle}m to {maxEle}m altitude
              </span>
            </div>

            <div className="w-full h-44 relative bg-neutral-900/40 rounded-xl overflow-hidden p-2 flex items-end">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-full overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id={`grad-${route.id}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <polygon points={areaString} fill={`url(#grad-${route.id})`} />
                <polyline
                  points={pointsString}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="flex justify-between text-[11px] font-mono text-neutral-500 px-1">
              <span>0 km</span>
              <span>{Math.round(route.distanceKm / 2)} km</span>
              <span>{route.distanceKm} km</span>
            </div>
          </div>

          <p className="text-xs text-neutral-300 leading-relaxed">
            {route.description}
          </p>

          {/* Estimated Power Matrix */}
          <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 space-y-2">
            <span className="text-xs font-semibold text-neutral-300 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-400" />
              Pacing Matrix & Estimated Split Times
            </span>
            <div className="grid grid-cols-3 gap-2 text-xs pt-1">
              <div className="p-2.5 bg-neutral-900 rounded-lg">
                <span className="text-neutral-500 block text-[10px]">Club / Recreational</span>
                <span className="text-white font-mono font-bold">{route.estimatedTimeHours.recreational}</span>
                <span className="text-neutral-500 text-[10px] block">~200W sustained</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-lg border border-amber-400/30">
                <span className="text-amber-400 block text-[10px] font-bold">Cat 2 / Trained</span>
                <span className="text-white font-mono font-bold">{route.estimatedTimeHours.trained}</span>
                <span className="text-neutral-400 text-[10px] block">~260W sustained</span>
              </div>
              <div className="p-2.5 bg-neutral-900 rounded-lg">
                <span className="text-neutral-500 block text-[10px]">UCI Elite / Pro</span>
                <span className="text-white font-mono font-bold">{route.estimatedTimeHours.pro}</span>
                <span className="text-neutral-500 text-[10px] block">~340W sustained</span>
              </div>
            </div>
          </div>

          {/* Key Waypoints */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">
              Key Route Waypoints & Climbs
            </h4>
            <div className="space-y-2">
              {route.keyWaypoints.map((wp, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-neutral-900 border border-neutral-800 font-mono text-[10px] flex items-center justify-center text-amber-400 font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{wp.name}</p>
                      <p className="text-[11px] text-neutral-400">{wp.description}</p>
                    </div>
                  </div>
                  <div className="text-right font-mono shrink-0 pl-2">
                    <span className="text-neutral-400 block">{wp.km} km</span>
                    <span className="text-white text-[11px]">{wp.elevationM}m alt</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="p-4 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between gap-3">
          <button
            onClick={handleToggleSave}
            className={`px-4 py-2.5 text-xs font-semibold rounded-xl border transition-colors flex items-center gap-1.5 ${
              savedToRides
                ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                : 'border-neutral-800 bg-neutral-900 text-neutral-300 hover:text-white'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${savedToRides ? 'fill-amber-400' : ''}`} />
            <span>{savedToRides ? 'Saved to My Rides' : 'Save Route'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors shadow-lg shadow-amber-400/20"
          >
            {downloadNotice ? (
              <>
                <Check className="w-4 h-4 text-neutral-950" />
                <span>GPX File Generated & Downloaded!</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                <span>Download GPX for GPS / Wahoo / Garmin</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

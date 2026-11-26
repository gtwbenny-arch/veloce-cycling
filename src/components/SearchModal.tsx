import React, { useState, useMemo } from 'react';
import { X, Search, Bike, MapPin, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBikes, useGear, useRoutes } from '../hooks/useCatalog';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const bikes = useBikes();
  const routes = useRoutes();
  const gear = useGear();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { bikes: [], routes: [], gear: [] };

    const filteredBikes = bikes.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
    );

    const filteredRoutes = routes.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.location.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q) ||
        r.terrain.toLowerCase().includes(q)
    );

    const filteredGear = gear.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
    );

    return { bikes: filteredBikes, routes: filteredRoutes, gear: filteredGear };
  }, [query, bikes, routes, gear]);

  if (!isOpen) return null;

  const totalResults = results.bikes.length + results.routes.length + results.gear.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div className="relative w-full max-w-2xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden text-neutral-100">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-neutral-800 flex items-center gap-3 bg-neutral-950">
          <Search className="w-5 h-5 text-amber-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bikes, gravel machines, routes, helmets, carbon gear..."
            className="flex-1 bg-transparent text-base text-white placeholder-neutral-500 focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-xs text-neutral-500 hover:text-white px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            aria-label="Close search"
            className="p-1 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content / Results */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {!query ? (
            <div className="py-6 text-center text-xs text-neutral-400">
              <p className="font-medium text-neutral-300">Quick suggestions</p>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {['Strata SLR', 'Passo dello Stelvio', 'Terra Gravel', 'AeroForge Helmet', 'Watt Calculator'].map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 rounded-full text-xs transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : totalResults === 0 ? (
            <div className="py-8 text-center text-neutral-400 text-xs">
              No matching bikes or routes for "{query}". Try checking our full fleet or custom lab.
            </div>
          ) : (
            <div className="space-y-4">
              {/* Bikes */}
              {results.bikes.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                    <Bike className="w-3.5 h-3.5 text-amber-400" />
                    <span>Bikes & Models ({results.bikes.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {results.bikes.map((b) => (
                      <Link
                        key={b.id}
                        to={`/bikes?highlight=${b.id}`}
                        onClick={onClose}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-800 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={b.image}
                            alt={b.name}
                            className="w-12 h-12 object-cover rounded-lg bg-neutral-950 border border-neutral-800"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                              {b.name}
                            </p>
                            <p className="text-xs text-neutral-400">{b.subtitle}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono tabular-nums text-white">
                            ${b.basePrice.toLocaleString()}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Routes */}
              {results.routes.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>Curated Routes ({results.routes.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {results.routes.map((r) => (
                      <Link
                        key={r.id}
                        to={`/routes?route=${r.id}`}
                        onClick={onClose}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-800 transition-colors group"
                      >
                        <div>
                          <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                            {r.name}
                          </p>
                          <p className="text-xs text-neutral-400">
                            {r.location}, {r.country} · {r.distanceKm}km · +{r.elevationGainM}m
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Gear */}
              {results.gear.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                    <Package className="w-3.5 h-3.5 text-amber-400" />
                    <span>Gear & Apparel ({results.gear.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {results.gear.map((g) => (
                      <Link
                        key={g.id}
                        to="/gear"
                        onClick={onClose}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-neutral-800 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={g.image}
                            alt={g.name}
                            className="w-10 h-10 object-cover rounded-lg bg-neutral-950 border border-neutral-800"
                          />
                          <div>
                            <p className="text-sm font-semibold text-white group-hover:text-amber-400 transition-colors">
                              {g.name}
                            </p>
                            <p className="text-xs text-neutral-400 capitalize">{g.category}</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono tabular-nums text-white">
                          ${g.price}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

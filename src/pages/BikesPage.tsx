import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BikeCard } from '../components/BikeCard';
import { BikeQuickViewModal } from '../components/BikeQuickViewModal';
import { useBikes } from '../hooks/useCatalog';
import { Bike } from '../types';
import { Ruler, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BikesPageProps {
  onOpenSizeGuide: () => void;
}

export const BikesPage: React.FC<BikesPageProps> = ({ onOpenSizeGuide }) => {
  const [searchParams] = useSearchParams();
  const highlightedId = searchParams.get('highlight');
  const bikes = useBikes();

  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'weight'>('featured');
  const [quickViewBike, setQuickViewBike] = useState<Bike | null>(() => {
    if (highlightedId) {
      return bikes.find((b) => b.id === highlightedId) || null;
    }
    return null;
  });

  const filteredBikes = useMemo(() => {
    let result = categoryFilter === 'all'
      ? [...bikes]
      : bikes.filter((b) => b.category === categoryFilter);

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.basePrice - a.basePrice);
    } else if (sortBy === 'weight') {
      result.sort((a, b) => a.weightKg - b.weightKg);
    }

    return result;
  }, [categoryFilter, sortBy, bikes]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-neutral-800 pb-8 gap-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Showroom & Engineering Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
            Complete Carbon Fleet
          </h1>
          <p className="text-sm text-neutral-400 mt-1 max-w-xl">
            Aerodynamic WorldTour road race machines, all-road gravel platforms, and wind-tunnel developed time-trial weapons.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSizeGuide}
            className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-xl text-xs text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Ruler className="w-4 h-4 text-amber-400" />
            <span>Frame Fit Calculator</span>
          </button>

          <Link
            to="/custom-lab"
            className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center shadow-md shadow-amber-400/20"
          >
            <span>Atelier Configurator</span>
          </Link>
        </div>
      </div>

      {/* Filter and Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-x-auto">
          {[
            { id: 'all', label: 'All Fleet' },
            { id: 'road', label: 'Aero Road' },
            { id: 'gravel', label: 'Endurance Gravel' },
            { id: 'tt', label: 'Time Trial / Tri' },
            { id: 'electric', label: 'E-Commuter' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === cat.id
                  ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2 self-end sm:self-auto text-xs text-neutral-400">
          <Filter className="w-3.5 h-3.5 text-neutral-500" />
          <span>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-amber-400"
          >
            <option value="featured">Featured Hierarchy</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="weight">Weight: Lightest First</option>
          </select>
        </div>
      </div>

      {/* Grid of Bikes */}
      {filteredBikes.length === 0 ? (
        <div className="text-center py-16 bg-neutral-900 border border-neutral-800 rounded-2xl">
          <p className="text-sm font-semibold text-white">No models found in this category</p>
          <button
            onClick={() => setCategoryFilter('all')}
            className="mt-3 px-4 py-2 bg-amber-400 text-neutral-950 text-xs font-bold rounded-lg"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredBikes.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
              onQuickView={(b) => setQuickViewBike(b)}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <BikeQuickViewModal
        bike={quickViewBike}
        isOpen={Boolean(quickViewBike)}
        onClose={() => setQuickViewBike(null)}
        onOpenSizeGuide={onOpenSizeGuide}
      />
    </div>
  );
};

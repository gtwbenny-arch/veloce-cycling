import React from 'react';
import { Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Bike } from '../types';
import { useWishlist } from '../context/WishlistContext';

interface BikeCardProps {
  bike: Bike;
  onQuickView: (bike: Bike) => void;
}

export const BikeCard: React.FC<BikeCardProps> = ({ bike, onQuickView }) => {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(bike.id);

  return (
    <div className="group relative bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40">
      {/* Lead with imagery */}
      <div className="relative aspect-[4/3] bg-neutral-950 overflow-hidden">
        <img
          src={bike.image}
          alt={bike.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Top Floating Controls */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          {/* Subtle text badge */}
          {bike.isNew ? (
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-800">
              New Model
            </span>
          ) : (
            <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 bg-neutral-950/80 backdrop-blur-md px-2 py-1 rounded-md border border-neutral-800">
              {bike.category}
            </span>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(bike.id);
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className="p-2 rounded-full bg-neutral-950/80 backdrop-blur-md text-white hover:text-rose-400 transition-colors border border-neutral-800"
          >
            <Heart
              className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
            />
          </button>
        </div>

        {/* Quick View Hover Overlay Button */}
        <div className="absolute inset-x-0 bottom-3 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-4">
          <button
            onClick={() => onQuickView(bike)}
            className="w-full py-2 bg-neutral-950/90 hover:bg-neutral-950 backdrop-blur-md text-xs font-semibold text-white rounded-lg border border-neutral-700 flex items-center justify-center gap-1.5 shadow-lg"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span>Quick Specs & Geometry</span>
          </button>
        </div>
      </div>

      {/* Card Content & Metadata */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Clean unboxed metadata with dot separators */}
          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <span className="capitalize">{bike.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{bike.weightKg} kg</span>
            <span aria-hidden="true">·</span>
            <span>{bike.specs.groupset.split(' ')[0]} {bike.specs.groupset.split(' ')[1]}</span>
          </div>

          <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mt-1 group-hover:text-amber-400 transition-colors">
            {bike.name}
          </h3>

          <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
            {bike.tagline}
          </p>

          {/* Color swatches preview */}
          <div className="mt-3 flex items-center gap-1.5">
            {bike.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-2.5 h-2.5 rounded-full border border-neutral-700"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            <span className="text-[11px] text-neutral-500 ml-1">
              {bike.colors.length} finishes
            </span>
          </div>
        </div>

        {/* Pricing & Footer Actions */}
        <div className="pt-4 mt-4 border-t border-neutral-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] text-neutral-500 block">From</span>
            <span className="text-base font-bold font-mono text-white tabular-nums">
              ${bike.basePrice.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/custom-lab?bike=${bike.id}`}
              className="px-3 py-1.5 bg-neutral-800 hover:bg-neutral-750 text-white hover:text-amber-400 text-xs font-medium rounded-lg transition-colors"
            >
              <span>Custom Lab</span>
            </Link>

            <button
              onClick={() => onQuickView(bike)}
              className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs rounded-lg transition-colors"
              aria-label={`View ${bike.name}`}
            >
              <span>View</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

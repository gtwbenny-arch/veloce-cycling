import React, { useState, useMemo } from 'react';
import { useGear } from '../hooks/useCatalog';
import { GearItem } from '../types';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Check, ShieldCheck, Star } from 'lucide-react';

export const GearPage: React.FC = () => {
  const { addItem } = useCart();
  const gear = useGear();
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    if (categoryFilter === 'all') return gear;
    return gear.filter((g) => g.category === categoryFilter);
  }, [categoryFilter, gear]);

  const handleSelectSize = (itemId: string, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: size }));
  };

  const handleAddToCart = (item: GearItem) => {
    const chosenSize = selectedSizes[item.id] || item.sizes[0];
    addItem({
      productId: item.id,
      name: item.name,
      category: item.category,
      variantDescription: `Size: ${chosenSize}`,
      price: item.price,
      image: item.image,
      quantity: 1,
    });

    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
          Pro-Level Technical Equipment
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
          Apparel, Helmets & Components
        </h1>
        <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
          Aerodynamic helmets tested up to 50 km/h, raw-cut high-compression bib shorts, carbon-soled shoes, and featherweight cockpit hardware.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-x-auto self-start">
        {[
          { id: 'all', label: 'All Equipment' },
          { id: 'helmets', label: 'Aero Helmets' },
          { id: 'apparel', label: 'Kits & Bibs' },
          { id: 'footwear', label: 'Carbon Shoes' },
          { id: 'accessories', label: 'Hardware & Cages' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCategoryFilter(tab.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              categoryFilter === tab.id
                ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredItems.map((item) => {
          const currentSize = selectedSizes[item.id] || item.sizes[0];
          const isAdded = addedItems[item.id];

          return (
            <div
              key={item.id}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40"
            >
              <div>
                {/* Image */}
                <div className="relative aspect-[4/3] bg-neutral-950 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-neutral-950/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-neutral-800 text-[11px] font-mono text-amber-400 font-semibold">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span className="capitalize">{item.category}</span>
                    <div className="flex items-center gap-1 text-amber-400 font-mono">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{item.rating}</span>
                      <span className="text-neutral-500">({item.reviewsCount})</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold font-display uppercase tracking-wide text-white mt-1 group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs text-neutral-400 mt-2 line-clamp-2">
                    {item.description}
                  </p>

                  {/* Size Selector */}
                  <div className="mt-4">
                    <span className="text-[11px] text-neutral-400 uppercase font-semibold block mb-1.5">
                      Select Size:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.sizes.map((sz) => (
                        <button
                          key={sz}
                          onClick={() => handleSelectSize(item.id, sz)}
                          className={`px-2.5 py-1 text-xs rounded-md border font-mono transition-colors ${
                            currentSize === sz
                              ? 'border-amber-400 bg-amber-400/10 text-amber-300 font-bold'
                              : 'border-neutral-800 bg-neutral-950 text-neutral-400 hover:text-white'
                          }`}
                        >
                          {sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Specs List */}
                  <div className="mt-4 pt-3 border-t border-neutral-800/80 space-y-1">
                    {Object.entries(item.specs).slice(0, 2).map(([k, v]) => (
                      <div key={k} className="flex justify-between text-[11px] text-neutral-400">
                        <span>{k}:</span>
                        <span className="text-neutral-200 font-medium truncate max-w-[180px]">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Add to Cart */}
              <div className="p-5 pt-0 flex items-center justify-between border-t border-neutral-800/80 mt-2 pt-4">
                <span className="text-xl font-bold font-mono text-white tabular-nums">
                  ${item.price}
                </span>

                <button
                  onClick={() => handleAddToCart(item)}
                  className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

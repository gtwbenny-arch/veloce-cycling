import React, { useState } from 'react';
import { X, Heart, Shield, Award, Check } from 'lucide-react';
import { Bike } from '../types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

interface BikeQuickViewModalProps {
  bike: Bike | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenSizeGuide: () => void;
}

export const BikeQuickViewModal: React.FC<BikeQuickViewModalProps> = ({
  bike,
  isOpen,
  onClose,
  onOpenSizeGuide,
}) => {
  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('54 (M)');
  const [activeTab, setActiveTab] = useState<'specs' | 'geometry' | 'reviews'>('specs');
  const [addedNotice, setAddedNotice] = useState(false);

  if (!isOpen || !bike) return null;

  const currentColor = bike.colors[selectedColorIndex] || bike.colors[0];
  const wishlisted = isWishlisted(bike.id);

  const handleAddToCart = () => {
    addItem({
      productId: bike.id,
      name: bike.name,
      category: 'Bicycles',
      variantDescription: `${currentColor.name} · Size ${selectedSize}`,
      price: bike.basePrice,
      image: bike.image,
      quantity: 1,
    });
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-4xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden text-neutral-100 my-8 max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="p-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-wider text-neutral-400 font-mono">
              {bike.category} fleet
            </span>
            <span className="text-neutral-600" aria-hidden="true">·</span>
            <span className="text-xs text-neutral-300 font-mono tabular-nums">
              {bike.weightKg} kg ready to race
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
        <div className="overflow-y-auto p-6 flex-1">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Left: Product Imagery & Badges */}
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800 aspect-[4/3]">
                <img
                  src={bike.image}
                  alt={bike.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <button
                  onClick={() => toggleWishlist(bike.id)}
                  aria-label="Save to wishlist"
                  className="absolute top-3 right-3 p-2 rounded-full bg-neutral-900/80 backdrop-blur-md text-white hover:text-rose-400 transition-colors border border-neutral-700/60"
                >
                  <Heart
                    className={`w-4 h-4 ${wishlisted ? 'fill-rose-500 text-rose-500' : ''}`}
                  />
                </button>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-3 text-xs text-neutral-400">
                <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Lifetime Carbon Warranty</span>
                </div>
                <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80 flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>UCI Certified Frame</span>
                </div>
              </div>
            </div>

            {/* Right: Purchasing & Details Module */}
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-bold font-display uppercase tracking-wide text-white">
                  {bike.name}
                </h1>
                <p className="text-sm text-neutral-400 mt-1">{bike.subtitle}</p>
                <div className="mt-3 flex items-baseline gap-3">
                  <span className="text-2xl font-bold font-mono text-amber-400 tabular-nums">
                    ${bike.basePrice.toLocaleString()}
                  </span>
                  <span className="text-xs text-neutral-500">
                    Includes White-Glove flight box & precision torque kit
                  </span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed">
                {bike.overview}
              </p>

              {/* Color Selector */}
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-neutral-400">Finish Color:</span>
                  <span className="font-medium text-white">{currentColor.name}</span>
                </div>
                <div className="flex gap-2.5">
                  {bike.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColorIndex(idx)}
                      title={color.name}
                      className={`w-8 h-8 rounded-full border-2 transition-all p-0.5 ${
                        selectedColorIndex === idx
                          ? 'border-amber-400 scale-110'
                          : 'border-neutral-700 hover:border-neutral-500'
                      }`}
                    >
                      <div
                        className="w-full h-full rounded-full"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Frame Size Selector */}
              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="text-neutral-400">Frame Size:</span>
                  <button
                    onClick={onOpenSizeGuide}
                    className="text-amber-400 hover:underline text-[11px]"
                  >
                    Size Calculator & Geometry →
                  </button>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {bike.geometry.map((geo) => (
                    <button
                      key={geo.size}
                      onClick={() => setSelectedSize(geo.size)}
                      className={`py-2 text-xs font-mono font-medium rounded-lg border transition-colors ${
                        selectedSize === geo.size
                          ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                          : 'border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-700'
                      }`}
                    >
                      {geo.size.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 space-y-2.5">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-3 px-4 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm rounded-xl transition-colors shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2"
                >
                  {addedNotice ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-950" />
                      <span>Added to Cart!</span>
                    </>
                  ) : (
                    <span>Add to Cart · ${bike.basePrice.toLocaleString()}</span>
                  )}
                </button>

                <Link
                  to={`/custom-lab?bike=${bike.id}`}
                  onClick={onClose}
                  className="w-full py-2.5 px-4 bg-neutral-950 hover:bg-neutral-800 border border-neutral-750 text-white font-medium text-xs rounded-xl transition-colors flex items-center justify-center"
                >
                  <span>Configure Custom Build in Atelier Lab</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Detailed Tabs: Specs / Geometry / Reviews */}
          <div className="mt-10 pt-6 border-t border-neutral-800">
            <div className="flex border-b border-neutral-800 gap-6 text-xs font-medium">
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-2.5 uppercase tracking-wider transition-colors relative ${
                  activeTab === 'specs'
                    ? 'text-amber-400 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Specifications & Components
                {activeTab === 'specs' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('geometry')}
                className={`pb-2.5 uppercase tracking-wider transition-colors relative ${
                  activeTab === 'geometry'
                    ? 'text-amber-400 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Geometry Matrix
                {activeTab === 'geometry' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                )}
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-2.5 uppercase tracking-wider transition-colors relative ${
                  activeTab === 'reviews'
                    ? 'text-amber-400 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                Rider Reviews ({bike.reviewsCount})
                {activeTab === 'reviews' && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                )}
              </button>
            </div>

            <div className="pt-4">
              {activeTab === 'specs' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-2">
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80">
                      <span className="text-neutral-400 block text-[11px]">Frame:</span>
                      <span className="text-white font-medium">{bike.specs.frame}</span>
                    </div>
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80">
                      <span className="text-neutral-400 block text-[11px]">Groupset:</span>
                      <span className="text-white font-medium">{bike.specs.groupset}</span>
                    </div>
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80">
                      <span className="text-neutral-400 block text-[11px]">Wheelset:</span>
                      <span className="text-white font-medium">{bike.specs.wheelset}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80">
                      <span className="text-neutral-400 block text-[11px]">Brakes:</span>
                      <span className="text-white font-medium">{bike.specs.brakes}</span>
                    </div>
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80">
                      <span className="text-neutral-400 block text-[11px]">Cockpit:</span>
                      <span className="text-white font-medium">{bike.specs.cockpit}</span>
                    </div>
                    <div className="p-3 bg-neutral-950 rounded-lg border border-neutral-800/80">
                      <span className="text-neutral-400 block text-[11px]">Tyre Clearance:</span>
                      <span className="text-white font-medium">{bike.specs.tyreClearance}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'geometry' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border border-neutral-800 rounded-lg overflow-hidden font-mono">
                    <thead className="bg-neutral-950 text-neutral-400 text-[11px]">
                      <tr>
                        <th className="p-2.5">Size</th>
                        <th className="p-2.5">Height Range</th>
                        <th className="p-2.5">Stack</th>
                        <th className="p-2.5">Reach</th>
                        <th className="p-2.5">Top Tube</th>
                        <th className="p-2.5">Head Angle</th>
                        <th className="p-2.5">Seat Angle</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-800 text-neutral-300">
                      {bike.geometry.map((geo) => (
                        <tr
                          key={geo.size}
                          className={selectedSize === geo.size ? 'bg-amber-400/10 text-amber-300 font-bold' : ''}
                        >
                          <td className="p-2.5">{geo.size}</td>
                          <td className="p-2.5">{geo.riderHeightRange}</td>
                          <td className="p-2.5">{geo.stackMm} mm</td>
                          <td className="p-2.5">{geo.reachMm} mm</td>
                          <td className="p-2.5">{geo.topTubeMm} mm</td>
                          <td className="p-2.5">{geo.headAngleDeg}°</td>
                          <td className="p-2.5">{geo.seatAngleDeg}°</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-3">
                  <div className="p-3.5 bg-neutral-950 rounded-xl border border-neutral-800 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">Thibaut M. · Haute Route Finisher</span>
                      <span className="text-amber-400 font-mono">★★★★★ 5.0</span>
                    </div>
                    <p className="text-neutral-300">
                      "Rode the Strata over the Galibier and Alpe d’Huez. The lateral rigidity in out-of-the-saddle accelerations is instant, yet the rear triangle never beat me up on rough descents."
                    </p>
                  </div>
                  <div className="p-3.5 bg-neutral-950 rounded-xl border border-neutral-800 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-white">Elena S. · Gravel Endurance Athlete</span>
                      <span className="text-amber-400 font-mono">★★★★★ 4.9</span>
                    </div>
                    <p className="text-neutral-300">
                      "Flawless build quality. The internal routing through the headset is whisper quiet on harsh corrugations."
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

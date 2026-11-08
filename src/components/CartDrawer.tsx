import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onStartCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onStartCheckout }) => {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    subtotal,
    discountAmount,
    shippingAmount,
    total,
    totalQuantity,
    couponCode,
    couponError,
    applyCoupon,
    removeCoupon,
    freeShippingThreshold,
    clearCart,
  } = useCart();

  const [inputCoupon, setInputCoupon] = useState('');

  if (!isOpen) return null;

  const freeShippingLeft = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingPct = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      const ok = applyCoupon(inputCoupon);
      if (ok) {
        setInputCoupon('');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-900 border-l border-neutral-800 text-neutral-100 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-5 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold font-display uppercase tracking-wide">
                Your Cart
              </h2>
              <span className="text-xs text-neutral-400 font-mono tabular-nums">
                ({totalQuantity} {totalQuantity === 1 ? 'item' : 'items'})
              </span>
            </div>
            <button
              onClick={closeCart}
              aria-label="Close cart drawer"
              className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress */}
          <div className="bg-neutral-950/60 px-5 py-3 border-b border-neutral-800/80">
            <div className="flex justify-between text-xs text-neutral-300 mb-1.5">
              {freeShippingLeft === 0 ? (
                <span className="text-emerald-400 font-medium">Free Global Shipping Unlocked</span>
              ) : (
                <span>
                  Add <span className="font-mono font-semibold text-white">${freeShippingLeft.toLocaleString()}</span> more for Free Shipping
                </span>
              )}
              <span className="font-mono text-neutral-400">{freeShippingPct}%</span>
            </div>
            <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${freeShippingPct}%` }}
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-neutral-800/60 flex items-center justify-center text-neutral-500 mb-4">
                  <X className="w-8 h-8" />
                </div>
                <p className="text-base font-semibold text-neutral-200">Your cart is empty</p>
                <p className="text-xs text-neutral-400 mt-1 max-w-xs">
                  Explore our engineered aero bikes, gravel machines, and pro gear to assemble your setup.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-6 px-5 py-2 text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition-colors rounded-lg"
                >
                  Explore Fleet
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 bg-neutral-950/70 border border-neutral-800 rounded-xl flex gap-3.5 items-start"
                >
                  {/* Thumbnail */}
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 object-cover rounded-lg bg-neutral-800 shrink-0 border border-neutral-800"
                  />

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="text-sm font-semibold text-white truncate pr-2">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="text-neutral-500 hover:text-rose-400 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-neutral-400 mt-0.5 truncate">
                      {item.variantDescription}
                    </p>

                    {item.isCustomBuild && item.customDetails && (
                      <div className="mt-1 text-[11px] text-amber-400 font-mono">
                        Handbuilt Custom Spec · {item.customDetails.leadTimeWeeks}w lead
                      </div>
                    )}

                    <div className="mt-3 flex items-center justify-between">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-neutral-750 bg-neutral-900 rounded-md">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono tabular-nums text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-neutral-400 hover:text-white transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="text-sm font-semibold font-mono tabular-nums text-white">
                        ${(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Module */}
          {items.length > 0 && (
            <div className="p-5 border-t border-neutral-800 bg-neutral-950/80 space-y-3">
              {/* Promo code input */}
              {couponCode ? (
                <div className="flex items-center justify-between px-3 py-2 bg-neutral-900 border border-emerald-900/60 rounded-lg text-xs">
                  <div className="flex items-center gap-2 text-emerald-400">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Applied: <strong className="font-mono">{couponCode}</strong></span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-neutral-400 hover:text-white underline text-[11px]"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={inputCoupon}
                    onChange={(e) => setInputCoupon(e.target.value)}
                    placeholder="Promo code (e.g. VELOCE10)"
                    className="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-xs font-medium rounded-lg text-neutral-200 transition-colors whitespace-nowrap"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponError && (
                <p className="text-[11px] text-rose-400">{couponError}</p>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-neutral-400 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white font-mono tabular-nums">
                    ${subtotal.toLocaleString()}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount</span>
                    <span className="font-mono tabular-nums">
                      -${discountAmount.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Global Secure Shipping</span>
                  <span className="font-mono tabular-nums">
                    {shippingAmount === 0 ? (
                      <span className="text-emerald-400 uppercase text-[11px] font-semibold">
                        Free
                      </span>
                    ) : (
                      `$${shippingAmount}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-neutral-800">
                  <span>Estimated Total</span>
                  <span className="font-mono tabular-nums text-amber-400">
                    ${total.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => {
                  closeCart();
                  onStartCheckout();
                }}
                className="w-full py-3 px-4 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm rounded-xl flex items-center justify-center transition-colors shadow-lg shadow-amber-400/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Proceed to Checkout</span>
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>30-Day Ride Trial · Lifetime Frame Warranty</span>
                <span aria-hidden="true">·</span>
                <button
                  onClick={clearCart}
                  className="hover:text-neutral-400 underline"
                >
                  Clear Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

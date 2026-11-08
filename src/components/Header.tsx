import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalQuantity, openCart } = useCart();
  const { totalSaved } = useWishlist();
  const location = useLocation();

  const navLinks = [
    { label: 'Bikes', path: '/bikes' },
    { label: 'Custom Lab', path: '/custom-lab' },
    { label: 'Routes', path: '/routes' },
    { label: 'Gear', path: '/gear' },
    { label: 'Calculator', path: '/calculator' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800 transition-colors">
      {/* Top Notification Bar for free shipping */}
      <div className="bg-neutral-900 border-b border-neutral-800/80 px-4 py-1.5 text-center text-xs text-neutral-400">
        <span>Handcrafted in Europe</span>
        <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
        <span className="text-neutral-300 font-medium">Free Global Shipping over $500</span>
        <span className="mx-2 text-neutral-600" aria-hidden="true">·</span>
        <span>Use code <span className="font-mono text-amber-400 font-semibold">VELOCE10</span> for 10% off</span>
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark (Single text element) */}
        <Link
          to="/"
          className="text-xl sm:text-2xl font-extrabold tracking-widest text-white uppercase whitespace-nowrap shrink-0 font-display focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          VÉLOCE
        </Link>

        {/* Zone 2: 4-5 Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`whitespace-nowrap shrink-0 transition-colors py-1 relative ${
                  active
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action & Functional Affordances */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenSearch}
            aria-label="Search bikes, routes, and gear"
            className="p-2 text-neutral-400 hover:text-white transition-colors rounded-lg hover:bg-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <Search className="w-5 h-5" />
          </button>

          {totalSaved > 0 && (
            <Link
              to="/bikes"
              title={`${totalSaved} saved items`}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-neutral-400 hover:text-white transition-colors rounded-lg hover:bg-neutral-900"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span className="font-mono tabular-nums">{totalSaved}</span>
            </Link>
          )}

          <button
            onClick={openCart}
            aria-label={`Open shopping cart with ${totalQuantity} items`}
            className="group relative flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 min-h-[40px] text-xs font-bold text-neutral-950 bg-amber-400 hover:bg-amber-300 active:scale-95 transition-all duration-200 rounded-lg sm:rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 whitespace-nowrap shrink-0 shadow-sm"
          >
            <ShoppingCart className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5" />
            <span className="hidden sm:inline font-semibold tracking-wide uppercase text-[11px]">
              Cart
            </span>
            <span className="font-mono tabular-nums bg-neutral-950 text-amber-400 text-[11px] leading-tight px-1.5 py-0.5 rounded-md font-bold min-w-[18px] text-center shadow-inner">
              {totalQuantity}
            </span>
          </button>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            className="md:hidden p-2 text-neutral-400 hover:text-white hover:bg-neutral-900 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-800 bg-neutral-950 px-4 pt-3 pb-6 space-y-1">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-3 py-2.5 text-base font-medium rounded-lg transition-colors ${
                  active
                    ? 'bg-neutral-900 text-amber-400 font-semibold'
                    : 'text-neutral-300 hover:bg-neutral-900 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between px-3 text-xs text-neutral-400">
            <span>Direct Support: +41 22 819 0000</span>
            <span className="font-mono text-neutral-300">Geneva · Atelier</span>
          </div>
        </div>
      )}
    </header>
  );
};

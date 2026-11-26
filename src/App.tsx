/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ConvexProvider } from 'convex/react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { convexClient } from './lib/convex';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SearchModal } from './components/SearchModal';
import { SizeGuideModal } from './components/SizeGuideModal';
import { ScrollToTop } from './components/ScrollToTop';

import { HomePage } from './pages/HomePage';
import { BikesPage } from './pages/BikesPage';
import { CustomLabPage } from './pages/CustomLabPage';
import { RoutesPage } from './pages/RoutesPage';
import { GearPage } from './pages/GearPage';
import { CalculatorPage } from './pages/CalculatorPage';

export default function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  return (
    <BrowserRouter>
      <ConvexProvider client={convexClient}>
        <CartProvider>
          <WishlistProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-neutral-950 text-neutral-100 selection:bg-amber-400 selection:text-neutral-950">
            {/* Top Navigation */}
            <Header onOpenSearch={() => setIsSearchOpen(true)} />

            {/* Main Page Content */}
            <main className="flex-1">
              <Routes>
                <Route
                  path="/"
                  element={<HomePage onOpenSizeGuide={() => setIsSizeGuideOpen(true)} />}
                />
                <Route
                  path="/bikes"
                  element={<BikesPage onOpenSizeGuide={() => setIsSizeGuideOpen(true)} />}
                />
                <Route
                  path="/custom-lab"
                  element={<CustomLabPage onOpenSizeGuide={() => setIsSizeGuideOpen(true)} />}
                />
                <Route path="/routes" element={<RoutesPage />} />
                <Route path="/gear" element={<GearPage />} />
                <Route path="/calculator" element={<CalculatorPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer onOpenSizeGuide={() => setIsSizeGuideOpen(true)} />

            {/* Global Overlays & Modals */}
            <CartDrawer onStartCheckout={() => setIsCheckoutOpen(true)} />

            <CheckoutModal
              isOpen={isCheckoutOpen}
              onClose={() => setIsCheckoutOpen(false)}
            />

            <SearchModal
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
            />

            <SizeGuideModal
              isOpen={isSizeGuideOpen}
              onClose={() => setIsSizeGuideOpen(false)}
            />
          </div>
          </WishlistProvider>
        </CartProvider>
      </ConvexProvider>
    </BrowserRouter>
  );
}

import React, { useState } from 'react';
import { Hero } from '../components/Hero';
import { BikeCard } from '../components/BikeCard';
import { RouteCard } from '../components/RouteCard';
import { BikeQuickViewModal } from '../components/BikeQuickViewModal';
import { RouteDetailModal } from '../components/RouteDetailModal';
import { useBikes, useRoutes } from '../hooks/useCatalog';
import { Bike, CyclingRoute } from '../types';
import { Link } from 'react-router-dom';
import { Shield, Wind, Layers, Compass, Quote } from 'lucide-react';

interface HomePageProps {
  onOpenSizeGuide: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenSizeGuide }) => {
  const bikes = useBikes();
  const routes = useRoutes();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [quickViewBike, setQuickViewBike] = useState<Bike | null>(null);
  const [activeRoute, setActiveRoute] = useState<CyclingRoute | null>(null);

  const filteredBikes = selectedCategory === 'all'
    ? bikes
    : bikes.filter((b) => b.category === selectedCategory);

  const scrollToFleet = () => {
    const el = document.getElementById('featured-fleet');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-16 lg:space-y-24">
      {/* Hero Section */}
      <Hero onScrollToFleet={scrollToFleet} />

      {/* Featured Fleet Section */}
      <section id="featured-fleet" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
              <span>Atelier Collection</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
              Precision Carbon Fleet
            </h2>
            <p className="text-sm text-neutral-400 mt-1 max-w-xl">
              Each platform is custom calibrated for specific aerodynamic regimes, gradient profiles, and gravel terrain.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div className="flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-xl overflow-x-auto self-start md:self-auto">
            {[
              { id: 'all', label: 'All Fleet' },
              { id: 'road', label: 'Aero Road' },
              { id: 'gravel', label: 'Gravel' },
              { id: 'tt', label: 'Time Trial' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === tab.id
                    ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredBikes.map((bike) => (
            <BikeCard
              key={bike.id}
              bike={bike}
              onQuickView={(b) => setQuickViewBike(b)}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/bikes"
            className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>View Full Fleet Specifications & Geometry</span>
          </Link>
        </div>
      </section>

      {/* Engineering & Innovation Spotlight Section */}
      <section className="bg-neutral-900/60 border-y border-neutral-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Geneva Aerodynamics Research
            </span>
            <h2 className="text-3xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
              Micro-Engineered Efficiency
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2">
              Bicycles should feel like an extension of the neuromuscular system. We eliminate parasitic drag and frame compliance losses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
                <Wind className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-display uppercase tracking-wide text-white">
                Laminar Tube Contouring
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Truncated airfoil profiles preserve boundary-layer laminar flow even at yaw angles between -15° and +15° in blustery crosswinds.
              </p>
            </div>

            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-display uppercase tracking-wide text-white">
                Toray T1100 1K Matrix
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Continuous high-modulus carbon filament with nano-resin bonding creates extraordinary tensile resistance and instant bottom-bracket sprint response.
              </p>
            </div>

            <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-3">
              <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-amber-400">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-display uppercase tracking-wide text-white">
                Integrated Cockpit Stealth
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Zero exposed housing or brake hoses. Internal guided channels protect electronic wiring from weather, sweat, and aerodynamic turbulences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Atelier Custom Lab Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-neutral-900 via-neutral-900 to-neutral-950 border border-neutral-800 p-8 lg:p-12 overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Bespoke Handcraft Atelier
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white leading-tight">
              Build Your Exact Machine in the Custom Lab.
            </h2>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Select your carbon weave lacquer, custom gear ratios, 3D-printed honeycomb saddles, cockpit width, and wheelset depth. Watch real-time aerodynamic drag and weight calculations change instantly.
            </p>
            <div className="pt-2">
              <Link
                to="/custom-lab"
                className="inline-flex items-center px-6 py-3 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-lg shadow-amber-400/20"
              >
                <span>Launch Bike Configurator</span>
              </Link>
            </div>
          </div>

          {/* Right Image Graphic Accent */}
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 lg:opacity-75 hidden md:block pointer-events-none">
            <img
              src="/src/assets/images/bike_aero_road_carbon_1794147663157.jpg"
              alt="Atelier bike customization"
              className="w-full h-full object-cover object-left"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 via-neutral-900/60 to-transparent" />
          </div>
        </div>
      </section>

      {/* Iconic Cycling Route Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400">
              <Compass className="w-3.5 h-3.5" />
              <span>Epic Mountain Climbs</span>
            </div>
            <h2 className="text-3xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
              Curated Mountain Routes
            </h2>
            <p className="text-sm text-neutral-400 mt-1">
              Explore vertical profiles, waypoint landmarks, and download GPX tracks directly to your bike computer.
            </p>
          </div>

          <Link
            to="/routes"
            className="text-xs font-semibold text-amber-400 hover:text-amber-300 uppercase tracking-wider self-start md:self-auto"
          >
            <span>All Global Routes</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {routes.slice(0, 2).map((route) => (
            <RouteCard
              key={route.id}
              route={route}
              onExplore={(r) => setActiveRoute(r)}
            />
          ))}
        </div>
      </section>

      {/* Quantitative Rigor & Athlete Proof */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 lg:p-10 bg-neutral-950 border border-neutral-800 rounded-3xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[16/9] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-800">
              <img
                src="/src/assets/images/cycling_group_peloton_1794147664237.jpg"
                alt="Peloton road cyclists racing along coastal pass"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <Quote className="w-8 h-8 text-amber-400/40" />
              <p className="text-base sm:text-lg text-white font-medium italic leading-relaxed">
                "Descending the Umbrail Pass at 88 km/h requires complete, unquestioned faith in your fork and headtube. The Strata SLR tracks through high-speed sweepers like it's carved from solid granite."
              </p>

              <div>
                <p className="text-sm font-bold text-white uppercase font-display tracking-wide">
                  Matteo V.
                </p>
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <span>Former Swiss National Road Champion</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-amber-400">4,200km logged on Strata SLR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modals */}
      <BikeQuickViewModal
        bike={quickViewBike}
        isOpen={Boolean(quickViewBike)}
        onClose={() => setQuickViewBike(null)}
        onOpenSizeGuide={onOpenSizeGuide}
      />

      <RouteDetailModal
        route={activeRoute}
        isOpen={Boolean(activeRoute)}
        onClose={() => setActiveRoute(null)}
      />
    </div>
  );
};

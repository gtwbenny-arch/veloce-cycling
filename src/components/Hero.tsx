import React from 'react';

import { Link } from 'react-router-dom';

interface HeroProps {
  onScrollToFleet: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToFleet }) => {
  return (
    <div className="relative overflow-hidden bg-neutral-950 text-neutral-100 border-b border-neutral-800">
      {/* Hero 2-Column Split Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Narrative, and CTAs (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-md">
              <span>Geneva Atelier · Wind-Tunnel Validated</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display uppercase tracking-tight text-white leading-[1.05] text-balance">
              Engineered for the Breakaway.
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
              We design and handcraft uncompromising carbon road, gravel, and time-trial machines. Every tube cross-section, layup orientation, and cockpit integration is sculpted to minimize drag and turn pure wattage into relentless forward momentum.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/bikes"
                className="px-7 py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm rounded-xl transition-all shadow-lg shadow-amber-400/20 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Explore Fleet</span>
              </Link>

              <Link
                to="/custom-lab"
                className="px-7 py-3.5 bg-neutral-900 hover:bg-neutral-850 text-white border border-neutral-750 font-semibold text-sm rounded-xl transition-all flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <span>Configure in Atelier Lab</span>
              </Link>
            </div>

            {/* Quiet trust markers */}
            <div className="pt-4 flex items-center gap-6 text-xs text-neutral-500 font-mono">
              <span>UCI Homologated</span>
              <span aria-hidden="true">·</span>
              <span>Toray T1100 1K Carbon</span>
              <span aria-hidden="true">·</span>
              <span>Handbuilt in Europe</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Asset (5 Cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-neutral-800 shadow-2xl bg-neutral-900 aspect-[4/3] lg:aspect-[5/4] group">
              <img
                src="/src/assets/images/hero_cyclist_road_1794147662601.jpg"
                alt="Competitive cyclist climbing alpine pass on a matte carbon aero road bike"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none" />

              {/* In-image caption card */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 bg-neutral-950/85 backdrop-blur-md border border-neutral-800 rounded-xl text-xs flex items-center justify-between">
                <div>
                  <p className="font-bold text-white font-display uppercase tracking-wide">
                    Passo dello Stelvio · Hairpin #38
                  </p>
                  <p className="text-[11px] text-neutral-400 font-mono">
                    Strata SLR Aero · 2,410m Altitude Testing
                  </p>
                </div>
                <span className="font-mono text-amber-400 font-bold text-sm tabular-nums">
                  6.85kg
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column KPI / Engineering Strip below the hero split */}
      <div className="border-t border-neutral-850 bg-neutral-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-400 tabular-nums">
                -18.4 W
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">
                Aero drag reduction at 45 km/h
              </p>
            </div>

            <div className="p-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
                6.85 kg
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">
                Ready-to-race sub-7kg climbing poise
              </p>
            </div>

            <div className="p-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
                T1100 1K
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">
                Toray aerospace-grade carbon matrix
              </p>
            </div>

            <div className="p-2">
              <span className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400 tabular-nums">
                Lifetime
              </span>
              <p className="text-xs text-neutral-400 mt-0.5">
                Unconditional crash replacement warranty
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

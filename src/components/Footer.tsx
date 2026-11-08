import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';

interface FooterProps {
  onOpenSizeGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSizeGuide }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      try {
        const list = JSON.parse(localStorage.getItem('veloce_newsletter_subscribers') || '[]');
        localStorage.setItem('veloce_newsletter_subscribers', JSON.stringify([...list, email]));
      } catch (err) {
        console.error(err);
      }
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 text-neutral-400 text-xs">
      {/* 3 Pillars Value Proposition Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-neutral-850">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-amber-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
                Lifetime Frame Warranty
              </h4>
              <p className="mt-1 text-neutral-400 leading-relaxed text-xs">
                Every VÉLOCE carbon monocoque is backed by our unconditional lifetime crash replacement and frame structural guarantee.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-amber-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
                White-Glove Flight Box
              </h4>
              <p className="mt-1 text-neutral-400 leading-relaxed text-xs">
                Pre-calibrated and 95% assembled by master mechanics. Unbox, install front wheel and seatpost with included digital torque tool.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-amber-400 shrink-0">
              <RotateCcw className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">
                30-Day Real Road Trial
              </h4>
              <p className="mt-1 text-neutral-400 leading-relaxed text-xs">
                Ride our machines on your home roads and climbs. If the fit or geometry isn’t transcendent, return for a full exchange or refund.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand info */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to="/"
              className="text-2xl font-extrabold tracking-widest text-white uppercase font-display inline-block"
            >
              VÉLOCE
            </Link>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Precision aerodynamic bicycles, gravel race machines, and custom carbon engineering handcrafted for cyclists who refuse compromise.
            </p>
            <div className="pt-2 text-[11px] text-neutral-500 font-mono">
              Atelier & Wind Tunnel Facility: Route de Pré-Bois 29, 1215 Geneva, Switzerland
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Fleet & Studio</h5>
            <ul className="space-y-2">
              <li><Link to="/bikes" className="hover:text-white transition-colors">Aero Road Bikes</Link></li>
              <li><Link to="/bikes" className="hover:text-white transition-colors">Gravel & All-Road</Link></li>
              <li><Link to="/bikes" className="hover:text-white transition-colors">Time Trial / Triathlon</Link></li>
              <li><Link to="/custom-lab" className="hover:text-amber-400 transition-colors">Atelier Custom Lab</Link></li>
              <li><Link to="/gear" className="hover:text-white transition-colors">Aero Helmets & Kits</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">Rider Tools</h5>
            <ul className="space-y-2">
              <li><Link to="/routes" className="hover:text-white transition-colors">Curated Mountain Routes</Link></li>
              <li><Link to="/calculator" className="hover:text-white transition-colors">Watt & Speed Calculator</Link></li>
              <li>
                <button
                  onClick={onOpenSizeGuide}
                  className="hover:text-amber-400 transition-colors text-left"
                >
                  Frame Fit Guide
                </button>
              </li>
              <li><span className="text-neutral-500">Crash Replacement Policy</span></li>
              <li><span className="text-neutral-500">Service Center Network</span></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white">
              The Breakaway Dispatch
            </h5>
            <p className="text-xs text-neutral-400">
              Receive route GPX files, wind tunnel aerodynamics whitepapers, and early notifications on limited custom fleet drops.
            </p>

            {subscribed ? (
              <div className="p-3 bg-neutral-900 border border-emerald-900/60 rounded-xl text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscription confirmed. Welcome to the peloton.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs rounded-xl flex items-center justify-center transition-colors shrink-0"
                >
                  <span>Subscribe</span>
                </button>
              </form>
            )}
            <span className="text-[11px] text-neutral-500 block">
              No marketing noise. Unsubscribe anytime with 1 click.
            </span>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-neutral-850 flex flex-col sm:flex-row items-center justify-between text-neutral-500 text-[11px] gap-4">
          <p>© {new Date().getFullYear()} VÉLOCE Performance Cycling SA. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span aria-hidden="true">·</span>
            <span>Terms of Service</span>
            <span aria-hidden="true">·</span>
            <span>UCI Technical Compliance</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

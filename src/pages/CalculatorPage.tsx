import React from 'react';
import { PerformanceCalculator } from '../components/PerformanceCalculator';
import { Gauge, Zap, Wind, Mountain, HelpCircle } from 'lucide-react';

export const CalculatorPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-8">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
          Biomechanical & Aerodynamic Telemetry
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
          Wattage, Speed & Gradient Simulator
        </h1>
        <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
          Model how changes in sustained power, gradient, aerodynamic riding posture, and total system mass impact terminal velocity and climbing speed in the real world.
        </p>
      </div>

      {/* Main Calculator */}
      <PerformanceCalculator />

      {/* Explanatory Guide Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Mountain className="w-4 h-4 text-emerald-400" />
            <span>Understanding VAM</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            VAM (Velocità Ascensionale Media) measures vertical ascent speed in meters per hour. Elite pro riders sustain 1,400 to 1,750 VAM on decisive Grand Tour mountain stages.
          </p>
        </div>

        <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Wind className="w-4 h-4 text-amber-400" />
            <span>The Aero Crossover Point</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Aerodynamic drag accounts for up to 80% of total resistance above 25 km/h on flat roads. On gradients above 7%, gravitational resistance becomes the primary opposing force.
          </p>
        </div>

        <div className="p-5 bg-neutral-900 border border-neutral-800 rounded-2xl space-y-2">
          <div className="flex items-center gap-2 text-white font-bold text-sm">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Watts Per Kilogram (W/kg)</span>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Watts per kilogram normalizes power across rider body types. A 4.0 W/kg output on a 7% mountain pass will consistently outclimb a higher raw wattage from a heavier rider.
          </p>
        </div>
      </div>
    </div>
  );
};

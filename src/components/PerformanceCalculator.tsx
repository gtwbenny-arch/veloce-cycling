import React, { useState, useMemo } from 'react';
import { Gauge, Zap, Flame, Mountain, Wind, Bike, Compass, RotateCcw } from 'lucide-react';

export const PerformanceCalculator: React.FC = () => {
  // Input parameters
  const [riderWeightKg, setRiderWeightKg] = useState<number>(72);
  const [bikeWeightKg, setBikeWeightKg] = useState<number>(7.2);
  const [powerWatts, setPowerWatts] = useState<number>(260);
  const [gradientPct, setGradientPct] = useState<number>(7.5);
  const [windSpeedKmh, setWindSpeedKmh] = useState<number>(0); // negative = tailwind, positive = headwind
  const [ridingPosition, setRidingPosition] = useState<'hoods' | 'drops' | 'aerobars' | 'tops'>('hoods');

  // Position CdA lookup
  const positionCdA = {
    tops: 0.38,
    hoods: 0.32,
    drops: 0.28,
    aerobars: 0.23,
  };

  // Cycling physics calculation model
  const calculations = useMemo(() => {
    const totalMassKg = riderWeightKg + bikeWeightKg;
    const g = 9.81;
    const crr = 0.004; // Rolling resistance coefficient (high-end tubeless tires)
    const rho = 1.205; // Air density at sea level kg/m³
    const cda = positionCdA[ridingPosition];
    const gradeDecimal = gradientPct / 100;
    const windMs = (windSpeedKmh * 1000) / 3600;

    // Iterative solution for speed (m/s) where P = P_gravity + P_rolling + P_aero
    // P = (m*g*grade)*v + (m*g*crr)*v + 0.5*rho*CdA*(v + v_wind)^2 * v
    let vLow = 0.1;
    let vHigh = 35.0; // max 126 km/h
    let vMid = (vLow + vHigh) / 2;

    for (let iter = 0; iter < 40; iter++) {
      vMid = (vLow + vHigh) / 2;
      const vAir = Math.max(0, vMid + windMs);
      const pGrav = totalMassKg * g * gradeDecimal * vMid;
      const pRoll = totalMassKg * g * crr * vMid;
      const pAero = 0.5 * rho * cda * (vAir * vAir) * vMid;
      const pTotal = pGrav + pRoll + pAero;

      if (pTotal > powerWatts) {
        vHigh = vMid;
      } else {
        vLow = vMid;
      }
    }

    const speedKmh = Math.max(0, Math.round(vMid * 3.6 * 10) / 10);
    const speedMph = Math.round(speedKmh * 0.621371 * 10) / 10;
    const wattsPerKg = Math.round((powerWatts / riderWeightKg) * 100) / 100;

    // VAM: Vertical Ascent in Meters per hour = speed (m/h) * grade
    const verticalMetersPerHour = Math.max(
      0,
      Math.round(((vMid * 3600) * gradeDecimal))
    );

    // Caloric expenditure: 1 Watt ≈ 3.6 kJ/hr. Human efficiency ~ 24% => 1 kJ mech work ≈ 1 kcal food energy
    const caloriesPerHour = Math.round(powerWatts * 3.6);

    // Time for 10km at this gradient
    const timeFor10kmMinutes = speedKmh > 0 ? Math.round((10 / speedKmh) * 60) : 0;

    // Recommended gearing
    let gearRatio = '52/36T with 11-30T';
    if (gradientPct >= 10 || wattsPerKg < 3.0) {
      gearRatio = '34T Compact chainring with 11-34T (1:1 climb ratio)';
    } else if (gradientPct >= 6) {
      gearRatio = '36T Semi-compact with 11-30T or 11-34T';
    } else if (speedKmh > 40) {
      gearRatio = '54/40T Pro Aero chainrings with 11-28T';
    }

    return {
      speedKmh,
      speedMph,
      wattsPerKg,
      verticalMetersPerHour,
      caloriesPerHour,
      timeFor10kmMinutes,
      gearRatio,
      totalMassKg,
    };
  }, [riderWeightKg, bikeWeightKg, powerWatts, gradientPct, windSpeedKmh, ridingPosition]);

  const applyPreset = (preset: 'alpe' | 'flat' | 'gravel' | 'sprint') => {
    if (preset === 'alpe') {
      setGradientPct(8.1);
      setPowerWatts(300);
      setRidingPosition('hoods');
      setWindSpeedKmh(0);
    } else if (preset === 'flat') {
      setGradientPct(0);
      setPowerWatts(280);
      setRidingPosition('aerobars');
      setWindSpeedKmh(10);
    } else if (preset === 'gravel') {
      setGradientPct(4.5);
      setPowerWatts(240);
      setRidingPosition('hoods');
      setWindSpeedKmh(5);
    } else if (preset === 'sprint') {
      setGradientPct(1.5);
      setPowerWatts(480);
      setRidingPosition('drops');
      setWindSpeedKmh(0);
    }
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 lg:p-8 text-neutral-100 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
            <Gauge className="w-3.5 h-3.5" />
            <span>Aerodynamic & Gradient Physics Engine</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
            Rider Power & Speed Simulator
          </h2>
        </div>

        {/* Quick Presets */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs text-neutral-500 whitespace-nowrap">Presets:</span>
          <button
            onClick={() => applyPreset('alpe')}
            className="px-3 py-1 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Alpe d'Huez (8%)
          </button>
          <button
            onClick={() => applyPreset('flat')}
            className="px-3 py-1 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Aero Time Trial (0%)
          </button>
          <button
            onClick={() => applyPreset('gravel')}
            className="px-3 py-1 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
          >
            Rolling Gravel
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Inputs (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Power Input */}
          <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" />
                Sustained Power Output (Watts)
              </label>
              <span className="text-lg font-bold font-mono text-amber-400 tabular-nums">
                {powerWatts} W
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="500"
              step="5"
              value={powerWatts}
              onChange={(e) => setPowerWatts(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-mono text-neutral-500 mt-1">
              <span>100W (Easy Spin)</span>
              <span>250W (Tempo / Cat 3)</span>
              <span>400W (Breakaway)</span>
              <span>500W+ (WorldTour Attack)</span>
            </div>
          </div>

          {/* Gradient Input */}
          <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center gap-1.5">
                <Mountain className="w-4 h-4 text-emerald-400" />
                Road Gradient (% Incline)
              </label>
              <span className="text-lg font-bold font-mono text-white tabular-nums">
                {gradientPct > 0 ? `+${gradientPct}%` : `${gradientPct}%`}
              </span>
            </div>
            <input
              type="range"
              min="-4"
              max="16"
              step="0.5"
              value={gradientPct}
              onChange={(e) => setGradientPct(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
            />
            <div className="flex justify-between text-[11px] font-mono text-neutral-500 mt-1">
              <span>-4% (Descent)</span>
              <span>0% (Flat road)</span>
              <span>7% (Classic Pass)</span>
              <span>16% (Brutal Wall)</span>
            </div>
          </div>

          {/* Weights: Rider & Bike */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="text-neutral-400 uppercase font-bold tracking-wider">Rider Weight</span>
                <span className="font-mono text-white font-bold">{riderWeightKg} kg</span>
              </div>
              <input
                type="range"
                min="50"
                max="105"
                step="1"
                value={riderWeightKg}
                onChange={(e) => setRiderWeightKg(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
              />
            </div>

            <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="text-neutral-400 uppercase font-bold tracking-wider">Bike & Kit Weight</span>
                <span className="font-mono text-white font-bold">{bikeWeightKg} kg</span>
              </div>
              <input
                type="range"
                min="6.5"
                max="16.0"
                step="0.1"
                value={bikeWeightKg}
                onChange={(e) => setBikeWeightKg(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
              />
            </div>
          </div>

          {/* Aerodynamic Position & Wind */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2.5">
                Riding Posture (Aero Profile)
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {(['tops', 'hoods', 'drops', 'aerobars'] as const).map((pos) => (
                  <button
                    key={pos}
                    onClick={() => setRidingPosition(pos)}
                    className={`py-2 rounded-lg border font-medium transition-colors capitalize ${
                      ridingPosition === pos
                        ? 'border-amber-400 bg-amber-400/10 text-amber-300 font-bold'
                        : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800">
              <div className="flex justify-between items-center mb-2 text-xs">
                <span className="text-neutral-400 uppercase font-bold tracking-wider flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-blue-400" />
                  Wind Resistance
                </span>
                <span className="font-mono text-white font-bold">
                  {windSpeedKmh === 0
                    ? 'Calm (0 km/h)'
                    : windSpeedKmh > 0
                    ? `${windSpeedKmh} km/h Headwind`
                    : `${Math.abs(windSpeedKmh)} km/h Tailwind`}
                </span>
              </div>
              <input
                type="range"
                min="-25"
                max="35"
                step="5"
                value={windSpeedKmh}
                onChange={(e) => setWindSpeedKmh(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Right Output Dashboard (5 Cols) */}
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          {/* Big Calculated Speed Card */}
          <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-3xl text-center space-y-2">
            <span className="text-xs uppercase tracking-widest text-neutral-400 font-mono">
              Calculated Terminal Velocity
            </span>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl font-extrabold font-mono text-amber-400 tracking-tight tabular-nums">
                {calculations.speedKmh}
              </span>
              <span className="text-xl font-bold font-mono text-neutral-400">km/h</span>
            </div>
            <p className="text-xs font-mono text-neutral-500 tabular-nums">
              {calculations.speedMph} mph · P/M Ratio: {calculations.wattsPerKg} W/kg
            </p>
          </div>

          {/* Secondary Metric Grid */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl">
              <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-400 mb-1">
                <Mountain className="w-3.5 h-3.5 text-emerald-400" />
                <span>Ascent Rate (VAM)</span>
              </div>
              <span className="text-2xl font-bold font-mono text-white tabular-nums">
                {calculations.verticalMetersPerHour}
              </span>
              <span className="text-[10px] text-neutral-500 block">vertical m / hour</span>
            </div>

            <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl">
              <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-400 mb-1">
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                <span>Energy Burn</span>
              </div>
              <span className="text-2xl font-bold font-mono text-white tabular-nums">
                {calculations.caloriesPerHour}
              </span>
              <span className="text-[10px] text-neutral-500 block">kcal / hour</span>
            </div>
          </div>

          {/* 10km Climb Estimate */}
          <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-neutral-400 font-medium">10km Effort Completion Time:</span>
              <span className="font-mono font-bold text-amber-400 text-sm tabular-nums">
                {calculations.timeFor10kmMinutes} minutes
              </span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-neutral-850">
              <span className="text-neutral-400 font-medium">Optimal Drivetrain Ratio:</span>
              <span className="font-mono text-neutral-200 text-right text-[11px] max-w-[200px]">
                {calculations.gearRatio}
              </span>
            </div>
          </div>

          {/* Pro Insight Note */}
          <div className="p-3.5 bg-neutral-950/70 border border-neutral-800 rounded-xl text-xs text-neutral-400">
            <span className="text-amber-400 font-semibold block mb-0.5">Atelier Aero Insight:</span>
            Switching from standard Hoods to Drops at {calculations.speedKmh} km/h saves ~14 Watts of aerodynamic drag, translating directly to higher average speeds on flat or rolling routes.
          </div>
        </div>
      </div>
    </div>
  );
};

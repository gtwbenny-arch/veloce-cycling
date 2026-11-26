import React, { useState, useMemo } from 'react';
import { Check, ShoppingCart, Share2, RotateCcw, ShieldCheck, Ruler } from 'lucide-react';
import { useBikes } from '../hooks/useCatalog';
import { CustomBikeConfig } from '../types';
import { useCart } from '../context/CartContext';

interface BikeConfiguratorProps {
  initialBikeId?: string;
  onOpenSizeGuide: () => void;
}

export const BikeConfigurator: React.FC<BikeConfiguratorProps> = ({
  initialBikeId,
  onOpenSizeGuide,
}) => {
  const { addItem } = useCart();
  const bikes = useBikes();

  const selectedBaseBike = useMemo(() => {
    return bikes.find((b) => b.id === initialBikeId) || bikes[0];
  }, [initialBikeId, bikes]);

  const [activeBikeId, setActiveBikeId] = useState(selectedBaseBike.id);
  const currentBike = bikes.find((b) => b.id === activeBikeId) || bikes[0];

  // Config options
  const [selectedColor, setSelectedColor] = useState(currentBike.colors[0]);
  const [frameSize, setFrameSize] = useState<'49' | '52' | '54' | '56' | '58' | '61'>('54');
  const [groupset, setGroupset] = useState<'shimano_dura_ace' | 'sram_red_etap' | 'shimano_ultegra' | 'sram_force'>('shimano_dura_ace');
  const [wheelset, setWheelset] = useState<'aero_50' | 'climb_35' | 'deep_65' | 'gravel_wide'>('aero_50');
  const [cockpitWidth, setCockpitWidth] = useState<number>(400);
  const [stemLength, setStemLength] = useState<number>(110);
  const [saddleType, setSaddleType] = useState<'3d_honeycomb_carbon' | 'microtex_titanium' | 'comfort_gel'>('3d_honeycomb_carbon');
  const [powerMeter, setPowerMeter] = useState<boolean>(true);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [addedNotice, setAddedNotice] = useState(false);

  // Sync color when bike changes
  const handleSelectBike = (bikeId: string) => {
    setActiveBikeId(bikeId);
    const b = bikes.find((bike) => bike.id === bikeId);
    if (b) setSelectedColor(b.colors[0]);
  };

  // Pricing & Weight Engine
  const { calculatedPrice, calculatedWeightKg, cdaScore, leadTimeWeeks } = useMemo(() => {
    let price = currentBike.basePrice;
    let weight = currentBike.weightKg;
    let cda = 0.242; // standard baseline aero drag
    let leadTime = 3;

    // Groupset modifiers
    if (groupset === 'sram_red_etap') {
      price += 650;
      weight -= 0.08;
      cda -= 0.002;
    } else if (groupset === 'shimano_ultegra') {
      price -= 1200;
      weight += 0.28;
    } else if (groupset === 'sram_force') {
      price -= 1100;
      weight += 0.25;
    }

    // Wheelset modifiers
    if (wheelset === 'climb_35') {
      price += 250;
      weight -= 0.18;
      cda += 0.004;
    } else if (wheelset === 'deep_65') {
      price += 380;
      weight += 0.12;
      cda -= 0.007;
    } else if (wheelset === 'gravel_wide') {
      price += 150;
      weight += 0.22;
      cda += 0.006;
    }

    // Saddle modifiers
    if (saddleType === '3d_honeycomb_carbon') {
      price += 190;
      weight -= 0.06;
    } else if (saddleType === 'comfort_gel') {
      price -= 80;
      weight += 0.14;
    }

    // Power meter
    if (powerMeter && groupset !== 'sram_red_etap') {
      price += 490;
      weight += 0.04;
    }

    // Size weight delta
    if (frameSize === '49') weight -= 0.08;
    if (frameSize === '58' || frameSize === '61') weight += 0.12;

    return {
      calculatedPrice: price,
      calculatedWeightKg: Math.round(weight * 100) / 100,
      cdaScore: cda.toFixed(3),
      leadTimeWeeks: leadTime,
    };
  }, [currentBike, groupset, wheelset, saddleType, powerMeter, frameSize]);

  const handleAddCustomToCart = () => {
    const customConfig: CustomBikeConfig = {
      bikeId: currentBike.id,
      bikeName: currentBike.name,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      frameSize,
      groupset,
      wheelset,
      cockpitWidthMm: cockpitWidth,
      stemLengthMm: stemLength,
      crankLengthMm: 172.5,
      saddleType,
      powerMeter,
      calculatedPrice,
      calculatedWeightKg,
      leadTimeWeeks,
    };

    const variantDesc = `Custom Atelier Build · Size ${frameSize} · ${selectedColor.name} · ${groupset.replace(/_/g, ' ').toUpperCase()}`;

    addItem({
      productId: currentBike.id,
      name: `${currentBike.name} (Bespoke Build)`,
      category: 'Custom Bicycles',
      variantDescription: variantDesc,
      price: calculatedPrice,
      image: currentBike.image,
      quantity: 1,
      isCustomBuild: true,
      customDetails: customConfig,
    });

    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2400);
  };

  const handleShareSpec = () => {
    const specCode = `VELOCE-${currentBike.id.toUpperCase()}-${frameSize}-${selectedColor.name.substring(0, 3).toUpperCase()}-${calculatedPrice}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(specCode);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2200);
    }
  };

  const handleResetSpec = () => {
    setSelectedColor(currentBike.colors[0]);
    setFrameSize('54');
    setGroupset('shimano_dura_ace');
    setWheelset('aero_50');
    setCockpitWidth(400);
    setStemLength(110);
    setSaddleType('3d_honeycomb_carbon');
    setPowerMeter(true);
  };

  return (
    <div className="bg-neutral-900 border border-neutral-800 rounded-3xl p-6 lg:p-8 text-neutral-100 shadow-2xl">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-neutral-800 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-amber-400 uppercase tracking-wider">
            <span>VÉLOCE Atelier Custom Lab</span>
          </div>
          <h2 className="text-2xl lg:text-3xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
            Bespoke Machine Configurator
          </h2>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleResetSpec}
            className="px-3 py-1.5 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs text-neutral-400 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Spec</span>
          </button>
          <button
            onClick={handleShareSpec}
            className="px-3 py-1.5 bg-neutral-950 hover:bg-neutral-800 border border-neutral-800 rounded-lg text-xs text-neutral-300 hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5 text-amber-400" />
            <span>{copiedNotice ? 'Spec Copied!' : 'Copy Build Code'}</span>
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Visual Simulator & Live Telemetry (5 cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          {/* Base Bike Switcher Tabs */}
          <div className="flex items-center gap-1 p-1 bg-neutral-950 rounded-xl border border-neutral-800">
            {bikes.map((b) => (
              <button
                key={b.id}
                onClick={() => handleSelectBike(b.id)}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors truncate px-2 ${
                  activeBikeId === b.id
                    ? 'bg-neutral-800 text-amber-400 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {b.name.replace('VÉLOCE ', '')}
              </button>
            ))}
          </div>

          {/* Large Simulated Visual Frame */}
          <div className="relative aspect-[4/3] rounded-2xl bg-neutral-950 border border-neutral-800 overflow-hidden flex items-center justify-center p-4">
            <img
              src={currentBike.image}
              alt={currentBike.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain transition-all duration-500"
            />

            {/* Color preview overlay label */}
            <div className="absolute bottom-3 left-3 bg-neutral-900/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-neutral-800 text-xs flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full border border-neutral-700"
                style={{ backgroundColor: selectedColor.hex }}
              />
              <span className="font-medium text-white">{selectedColor.name}</span>
            </div>

            <div className="absolute top-3 right-3 bg-neutral-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-neutral-800 text-[11px] font-mono text-amber-400">
              Size {frameSize}
            </div>
          </div>

          {/* Real-Time Physics & Performance Dashboard Strip */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-neutral-950 border border-neutral-800 rounded-2xl text-center">
            <div>
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                Total Weight
              </span>
              <span className="text-xl font-bold font-mono text-white tabular-nums">
                {calculatedWeightKg}
                <span className="text-xs text-neutral-500 ml-0.5">kg</span>
              </span>
              <span className="text-[10px] text-neutral-500 block mt-0.5 font-mono">
                ({(calculatedWeightKg * 2.20462).toFixed(1)} lbs)
              </span>
            </div>

            <div className="border-x border-neutral-800 px-2">
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                Aero Drag CdA
              </span>
              <span className="text-xl font-bold font-mono text-amber-400 tabular-nums">
                {cdaScore}
              </span>
              <span className="text-[10px] text-neutral-500 block mt-0.5">
                Wind tunnel est.
              </span>
            </div>

            <div>
              <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">
                Handcraft Lead
              </span>
              <span className="text-xl font-bold font-mono text-emerald-400 tabular-nums">
                {leadTimeWeeks}
                <span className="text-xs text-neutral-500 ml-0.5">weeks</span>
              </span>
              <span className="text-[10px] text-neutral-500 block mt-0.5">
                Geneva Atelier
              </span>
            </div>
          </div>

          {/* Handcraft Quality Guarantee */}
          <div className="p-3.5 bg-neutral-950/60 border border-neutral-800 rounded-xl text-xs text-neutral-400 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              Every custom machine is hand-laid, individually balanced, and test-calibrated on our motorized dynamometer.
            </span>
          </div>
        </div>

        {/* Right Column: Customization Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-7">
          {/* Section 1: Frame Finish Color */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                1. Atelier Custom Paint & Lacquer
              </h3>
              <span className="text-xs text-amber-400 font-medium">
                {selectedColor.name}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentBike.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center gap-3 ${
                    selectedColor.name === color.name
                      ? 'border-amber-400 bg-neutral-950 ring-1 ring-amber-400'
                      : 'border-neutral-800 bg-neutral-950/60 hover:border-neutral-700'
                  }`}
                >
                  <span
                    className="w-5 h-5 rounded-full border border-neutral-700 shrink-0 shadow-inner"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="text-xs font-medium text-white truncate">
                    {color.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Frame Sizing & Geometry */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                2. Frame Size (Stack & Reach)
              </h3>
              <button
                onClick={onOpenSizeGuide}
                className="text-xs text-amber-400 hover:underline flex items-center gap-1"
              >
                <Ruler className="w-3.5 h-3.5" />
                Fit Calculator →
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {(['49', '52', '54', '56', '58', '61'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setFrameSize(sz)}
                  className={`py-3 text-xs font-mono font-bold rounded-xl border transition-colors ${
                    frameSize === sz
                      ? 'border-amber-400 bg-amber-400/10 text-amber-300'
                      : 'border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  {sz}cm
                </button>
              ))}
            </div>
          </div>

          {/* Section 3: Groupset / Transmission */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                3. Electronic Groupset
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'shimano_dura_ace',
                  name: 'Shimano Dura-Ace Di2 R9270',
                  desc: '12-speed wireless · Hyperglide+ lightning shifts',
                  priceDiff: 0,
                },
                {
                  id: 'sram_red_etap',
                  name: 'SRAM Red AXS + Power Meter',
                  desc: '12-speed wireless · Integrated dual Quarq PM',
                  priceDiff: 650,
                },
                {
                  id: 'shimano_ultegra',
                  name: 'Shimano Ultegra Di2 R8170',
                  desc: '12-speed wireless · 98% Dura-Ace performance',
                  priceDiff: -1200,
                },
                {
                  id: 'sram_force',
                  name: 'SRAM Force AXS D2',
                  desc: '12-speed wireless · Orbit fluid damper tech',
                  priceDiff: -1100,
                },
              ].map((g) => (
                <button
                  key={g.id}
                  onClick={() => setGroupset(g.id as any)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    groupset === g.id
                      ? 'border-amber-400 bg-neutral-950 ring-1 ring-amber-400'
                      : 'border-neutral-800 bg-neutral-950/60 hover:border-neutral-700'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-white">{g.name}</span>
                      {groupset === g.id && (
                        <Check className="w-4 h-4 text-amber-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-1">{g.desc}</p>
                  </div>
                  <div className="mt-2 text-xs font-mono">
                    {g.priceDiff === 0 ? (
                      <span className="text-neutral-500">Included in Base</span>
                    ) : g.priceDiff > 0 ? (
                      <span className="text-amber-400">+${g.priceDiff}</span>
                    ) : (
                      <span className="text-emerald-400">-${Math.abs(g.priceDiff)}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: Carbon Wheelset */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-300">
                4. Aerodynamic Carbon Wheelset
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  id: 'aero_50',
                  name: 'VÉLOCE 50mm Carbon Aero',
                  desc: 'All-around aero & crosswind stability (1,340g)',
                  priceDiff: 0,
                },
                {
                  id: 'climb_35',
                  name: 'VÉLOCE 35mm Feather Climbing',
                  desc: 'Ultra-light alpine specialist (1,190g)',
                  priceDiff: 250,
                },
                {
                  id: 'deep_65',
                  name: 'VÉLOCE 65mm Time-Trial Speed',
                  desc: 'Maximum laminar flow breakaway depth (1,490g)',
                  priceDiff: 380,
                },
                {
                  id: 'gravel_wide',
                  name: 'VÉLOCE Terra 30mm Hookless',
                  desc: 'Reinforced rim bed for rough terrain (1,420g)',
                  priceDiff: 150,
                },
              ].map((w) => (
                <button
                  key={w.id}
                  onClick={() => setWheelset(w.id as any)}
                  className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between ${
                    wheelset === w.id
                      ? 'border-amber-400 bg-neutral-950 ring-1 ring-amber-400'
                      : 'border-neutral-800 bg-neutral-950/60 hover:border-neutral-700'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold text-white">{w.name}</span>
                      {wheelset === w.id && (
                        <Check className="w-4 h-4 text-amber-400 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-neutral-400 mt-1">{w.desc}</p>
                  </div>
                  <div className="mt-2 text-xs font-mono">
                    {w.priceDiff === 0 ? (
                      <span className="text-neutral-500">Standard Spec</span>
                    ) : (
                      <span className="text-amber-400">+${w.priceDiff}</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 5: Cockpit Dimensions & Saddle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Handlebar Width (Center-to-Center)
              </label>
              <div className="flex gap-2">
                {[380, 400, 420].map((w) => (
                  <button
                    key={w}
                    onClick={() => setCockpitWidth(w)}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg border transition-colors ${
                      cockpitWidth === w
                        ? 'border-amber-400 bg-amber-400/10 text-amber-300 font-bold'
                        : 'border-neutral-800 bg-neutral-950 text-neutral-400'
                    }`}
                  >
                    {w}mm
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Integrated Stem Length
              </label>
              <div className="flex gap-2">
                {[90, 100, 110, 120].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStemLength(s)}
                    className={`flex-1 py-2 text-xs font-mono rounded-lg border transition-colors ${
                      stemLength === s
                        ? 'border-amber-400 bg-amber-400/10 text-amber-300 font-bold'
                        : 'border-neutral-800 bg-neutral-950 text-neutral-400'
                    }`}
                  >
                    {s}mm
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 6: Upgrades Toggle */}
          <div className="p-4 bg-neutral-950 border border-neutral-800 rounded-2xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
              Pro Upgrades & Electronics
            </h4>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-white">Dual-Sided Crank Power Meter</p>
                <p className="text-[11px] text-neutral-400">
                  {groupset === 'sram_red_etap'
                    ? 'Included automatically in SRAM Red AXS specification'
                    : 'Precision ±1.0% strain gauge crankset telemetry'}
                </p>
              </div>
              <input
                type="checkbox"
                disabled={groupset === 'sram_red_etap'}
                checked={powerMeter || groupset === 'sram_red_etap'}
                onChange={(e) => setPowerMeter(e.target.checked)}
                className="w-5 h-5 accent-amber-400 rounded cursor-pointer"
              />
            </div>
          </div>

          {/* Pricing Summary & Add to Cart Callout */}
          <div className="p-6 bg-neutral-950 border border-neutral-800 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-neutral-400 uppercase tracking-wider block">
                Total Bespoke Valuation
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono text-amber-400 tabular-nums">
                  ${calculatedPrice.toLocaleString()}
                </span>
                <span className="text-xs text-neutral-500">
                  · Free Global White-Glove Shipping
                </span>
              </div>
            </div>

            <button
              onClick={handleAddCustomToCart}
              className="w-full sm:w-auto px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-sm rounded-xl transition-colors shadow-lg shadow-amber-400/20 flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{addedNotice ? 'Added to Cart!' : 'Add Custom Build to Cart'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

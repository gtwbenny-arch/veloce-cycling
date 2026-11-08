import React, { useState } from 'react';
import { X, Ruler, Check, Info } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSize?: (size: string) => void;
}

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({
  isOpen,
  onClose,
  onSelectSize,
}) => {
  const [riderHeightCm, setRiderHeightCm] = useState(177);
  const [inseamCm, setInseamCm] = useState(82);

  if (!isOpen) return null;

  // Frame calculation heuristic
  const calculateFrame = (height: number) => {
    if (height < 167) return { size: '49 (XS)', stack: '512mm', reach: '375mm', desc: 'Optimal for agile cornering and sub-168cm riders' };
    if (height < 174) return { size: '52 (S)', stack: '530mm', reach: '382mm', desc: 'Standard compact racing geometry for punchy climbers' };
    if (height < 182) return { size: '54 (M)', stack: '548mm', reach: '388mm', desc: 'Balanced sweet-spot ratio for aerodynamic efficiency' };
    if (height < 189) return { size: '56 (L)', stack: '566mm', reach: '395mm', desc: 'Power transfer optimized for rouleurs and breakaway riders' };
    return { size: '58 (XL)', stack: '588mm', reach: '402mm', desc: 'Extended cockpit stability for tall riders over 188cm' };
  };

  const recommended = calculateFrame(riderHeightCm);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl p-6 text-neutral-100">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-amber-400" />
            <h2 className="text-base font-bold font-display uppercase tracking-wide">
              VÉLOCE Precision Frame Fit Calculator
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close size guide"
            className="p-1 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-5 space-y-5">
          {/* Slider controls */}
          <div className="space-y-4 bg-neutral-950 p-4 rounded-xl border border-neutral-800">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-neutral-400">Rider Height</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {riderHeightCm} cm ({Math.floor(riderHeightCm / 2.54 / 12)}' {Math.round((riderHeightCm / 2.54) % 12)}")
                </span>
              </div>
              <input
                type="range"
                min="155"
                max="205"
                value={riderHeightCm}
                onChange={(e) => setRiderHeightCm(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-neutral-400">Inside Leg (Inseam)</span>
                <span className="font-mono font-semibold text-white tabular-nums">
                  {inseamCm} cm
                </span>
              </div>
              <input
                type="range"
                min="70"
                max="98"
                value={inseamCm}
                onChange={(e) => setInseamCm(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-neutral-800 rounded-lg"
              />
            </div>
          </div>

          {/* Recommendation Box */}
          <div className="p-4 bg-amber-400/10 border border-amber-400/30 rounded-xl text-neutral-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-wider text-amber-400 font-bold">
                Recommended Frame Size
              </span>
              <span className="px-2.5 py-1 bg-amber-400 text-neutral-950 font-display font-extrabold text-sm rounded">
                Size {recommended.size}
              </span>
            </div>
            <p className="text-xs text-neutral-300">
              {recommended.desc}
            </p>
            <div className="mt-3 pt-2 border-t border-amber-400/20 flex gap-4 text-xs font-mono text-neutral-300">
              <span>Stack: <strong className="text-white">{recommended.stack}</strong></span>
              <span>Reach: <strong className="text-white">{recommended.reach}</strong></span>
              <span>Saddle Height Est: <strong className="text-white">{Math.round(inseamCm * 0.883)}cm</strong></span>
            </div>
          </div>

          {/* Geometry matrix table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-neutral-800 rounded-lg overflow-hidden">
              <thead className="bg-neutral-950 text-neutral-400 uppercase text-[10px]">
                <tr>
                  <th className="p-2">Size</th>
                  <th className="p-2">Height Range</th>
                  <th className="p-2">Stack</th>
                  <th className="p-2">Reach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800 font-mono text-[11px]">
                <tr className={recommended.size.includes('49') ? 'bg-amber-400/10 text-amber-300' : ''}>
                  <td className="p-2 font-bold">49 (XS)</td>
                  <td className="p-2">160 - 168 cm</td>
                  <td className="p-2">512 mm</td>
                  <td className="p-2">375 mm</td>
                </tr>
                <tr className={recommended.size.includes('52') ? 'bg-amber-400/10 text-amber-300' : ''}>
                  <td className="p-2 font-bold">52 (S)</td>
                  <td className="p-2">167 - 174 cm</td>
                  <td className="p-2">530 mm</td>
                  <td className="p-2">382 mm</td>
                </tr>
                <tr className={recommended.size.includes('54') ? 'bg-amber-400/10 text-amber-300' : ''}>
                  <td className="p-2 font-bold">54 (M)</td>
                  <td className="p-2">173 - 181 cm</td>
                  <td className="p-2">548 mm</td>
                  <td className="p-2">388 mm</td>
                </tr>
                <tr className={recommended.size.includes('56') ? 'bg-amber-400/10 text-amber-300' : ''}>
                  <td className="p-2 font-bold">56 (L)</td>
                  <td className="p-2">180 - 188 cm</td>
                  <td className="p-2">566 mm</td>
                  <td className="p-2">395 mm</td>
                </tr>
                <tr className={recommended.size.includes('58') ? 'bg-amber-400/10 text-amber-300' : ''}>
                  <td className="p-2 font-bold">58 (XL)</td>
                  <td className="p-2">187 - 196 cm</td>
                  <td className="p-2">588 mm</td>
                  <td className="p-2">402 mm</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex items-center gap-2 text-xs text-neutral-400">
            <Info className="w-4 h-4 text-neutral-500 shrink-0" />
            <span>Between sizes? Choose smaller for an aggressive aero drop, or larger for endurance upright comfort.</span>
          </div>
        </div>

        <div className="pt-3 border-t border-neutral-800 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs text-neutral-400 hover:text-white"
          >
            Dismiss
          </button>
          {onSelectSize && (
            <button
              onClick={() => {
                onSelectSize(recommended.size.split(' ')[0]);
                onClose();
              }}
              className="px-5 py-2 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-bold text-xs rounded-lg flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              Apply Size {recommended.size.split(' ')[0]}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

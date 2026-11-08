import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { BikeConfigurator } from '../components/BikeConfigurator';

interface CustomLabPageProps {
  onOpenSizeGuide: () => void;
}

export const CustomLabPage: React.FC<CustomLabPageProps> = ({ onOpenSizeGuide }) => {
  const [searchParams] = useSearchParams();
  const bikeId = searchParams.get('bike') || 'strata-slr';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Introduction */}
      <div>
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
          Precision Studio
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white mt-1">
          VÉLOCE Atelier Custom Lab
        </h1>
        <p className="text-sm text-neutral-400 mt-1 max-w-2xl">
          Build and customize your bespoke racing bicycle. Fine-tune your frame size, carbon wheelset depth, cockpit width, groupset, and custom paint finishes in real-time.
        </p>
      </div>

      {/* Main Configurator Component */}
      <BikeConfigurator
        initialBikeId={bikeId}
        onOpenSizeGuide={onOpenSizeGuide}
      />
    </div>
  );
};

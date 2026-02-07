'use client';

import { Spread } from '@/types';

interface SpreadSelectorProps {
  spreads: Spread[];
  onSelect: (spread: Spread) => void;
}

export function SpreadSelector({ spreads, onSelect }: SpreadSelectorProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {spreads.map((spread) => (
        <button
          key={spread.id}
          onClick={() => onSelect(spread)}
          className="group text-left rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-purple-500/50 hover:bg-white/10"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            {spread.name}
          </h3>
          <p className="text-sm text-gray-400 mb-4">{spread.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">
              {spread.positions.length} card{spread.positions.length !== 1 ? 's' : ''}
            </span>
            {spread.isDefault && (
              <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-1 rounded-full">
                Default
              </span>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

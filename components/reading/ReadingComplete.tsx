'use client';

import { useState } from 'react';
import { Spread, DrawnCard } from '@/types';
import { RotateCcw, Save, Sparkles } from 'lucide-react';

interface ReadingCompleteProps {
  spread: Spread;
  drawnCards: DrawnCard[];
  question: string;
  notes: string;
  onNotesChange: (notes: string) => void;
  onSave: () => void;
  onNewReading: () => void;
}

export function ReadingComplete({
  spread,
  drawnCards,
  question,
  notes,
  onNotesChange,
  onSave,
  onNewReading,
}: ReadingCompleteProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave();
    setSaved(true);
  };

  return (
    <div className="space-y-8">
      {/* Question */}
      {question && (
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-1">Your question</p>
          <p className="text-xl text-white italic">&ldquo;{question}&rdquo;</p>
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {drawnCards
          .sort((a, b) => a.position - b.position)
          .map((drawnCard) => {
            const position = spread.positions[drawnCard.position];
            return (
              <div
                key={drawnCard.position}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-purple-400">{position?.name}</p>
                    <h3 className="text-lg font-semibold text-white">
                      {drawnCard.card.name}
                      {drawnCard.isReversed && (
                        <span className="ml-2 text-sm text-red-400">(Reversed)</span>
                      )}
                    </h3>
                  </div>
                  <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
                    {drawnCard.card.arcana === 'major' ? 'Major' : drawnCard.card.suit}
                  </span>
                </div>
                
                <p className="text-sm text-gray-400 mb-4">{drawnCard.card.description}</p>
                
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">
                    {drawnCard.isReversed ? 'Reversed Meaning' : 'Upright Meaning'}
                  </p>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {(drawnCard.isReversed
                      ? drawnCard.card.meanings.reversed
                      : drawnCard.card.meanings.upright
                    )
                      .slice(0, 3)
                      .map((meaning, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-purple-400" />
                          {meaning}
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            );
          })}
      </div>

      {/* Notes */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <label className="block">
          <span className="text-sm font-medium text-gray-300 mb-2 block">
            Your reflections and notes
          </span>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Write your thoughts about this reading..."
            rows={4}
            disabled={saved}
            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 disabled:opacity-50"
          />
        </label>
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4">
        {!saved ? (
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Reading
          </button>
        ) : (
          <div className="text-green-400 flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Reading saved to your journal
          </div>
        )}
        <button
          onClick={onNewReading}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          New Reading
        </button>
      </div>
    </div>
  );
}

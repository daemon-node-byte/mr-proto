'use client';

import { useTarotStore, useSettings } from '@/lib/store/tarotStore';
import { ShuffleStyle } from '@/types';
import { Settings, Shuffle, RotateCcw, Check } from 'lucide-react';

const shuffleStyles: { value: ShuffleStyle; label: string; description: string }[] = [
  {
    value: 'riffle',
    label: 'Riffle',
    description: 'Classic shuffle where cards split and interleave',
  },
  {
    value: 'swirl',
    label: 'Swirl',
    description: 'Cards float and orbit in mystical 3D space',
  },
  {
    value: 'fan',
    label: 'Fan',
    description: 'Cards fan out in an arc and reassemble',
  },
];

export default function SettingsPage() {
  const settings = useSettings();
  const setShuffleStyle = useTarotStore((s) => s.setShuffleStyle);
  const toggleReversed = useTarotStore((s) => s.toggleReversed);

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-500/20 mb-4">
          <Settings className="h-8 w-8 text-purple-400" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Customize your tarot reading experience</p>
      </div>

      {/* Shuffle Style */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shuffle className="h-5 w-5 text-purple-400" />
          <h2 className="text-lg font-semibold text-white">Shuffle Animation</h2>
        </div>

        <div className="grid gap-3">
          {shuffleStyles.map((style) => (
            <button
              key={style.value}
              onClick={() => setShuffleStyle(style.value)}
              className={`
                flex items-center justify-between p-4 rounded-xl border transition-all text-left
                ${settings.shuffleStyle === style.value
                  ? 'border-purple-500 bg-purple-500/10'
                  : 'border-white/10 bg-white/5 hover:bg-white/10'
                }
              `}
            >
              <div>
                <p className="font-medium text-white">{style.label}</p>
                <p className="text-sm text-gray-400">{style.description}</p>
              </div>
              {settings.shuffleStyle === style.value && (
                <div className="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Reversed Cards */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center gap-3 mb-4">
          <RotateCcw className="h-5 w-5 text-purple-400" />
          <h2 className="text-lg font-semibold text-white">Reversed Cards</h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-300">Allow reversed cards in readings</p>
            <p className="text-sm text-gray-500">
              When enabled, cards may appear upside-down with different meanings
            </p>
          </div>
          <button
            onClick={toggleReversed}
            className={`
              relative inline-flex h-7 w-12 items-center rounded-full transition-colors
              ${settings.allowReversed ? 'bg-purple-600' : 'bg-gray-700'}
            `}
          >
            <span
              className={`
                inline-block h-5 w-5 transform rounded-full bg-white transition-transform
                ${settings.allowReversed ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">About</h2>
        <div className="space-y-3 text-sm text-gray-400">
          <p>
            <span className="text-gray-300">Deck:</span> Standard 78-card Rider-Waite-Smith inspired deck
          </p>
          <p>
            <span className="text-gray-300">Major Arcana:</span> 22 cards (The Fool through The World)
          </p>
          <p>
            <span className="text-gray-300">Minor Arcana:</span> 56 cards (Wands, Cups, Swords, Pentacles)
          </p>
          <p>
            <span className="text-gray-300">Storage:</span> All readings saved locally in your browser
          </p>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Spread } from '@/types';
import { RotateCcw, Sparkles, HelpCircle } from 'lucide-react';

interface QuestionPhaseProps {
  spread: Spread;
  question: string;
  onQuestionChange: (q: string) => void;
  onStart: () => void;
  onBack: () => void;
}

export function QuestionPhase({
  spread,
  question,
  onQuestionChange,
  onStart,
  onBack,
}: QuestionPhaseProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 rounded-xl bg-purple-500/20">
            <Sparkles className="h-6 w-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">{spread.name}</h2>
            <p className="text-gray-400">{spread.description}</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-300 mb-2 block">
              Your question or intention (optional)
            </span>
            <textarea
              value={question}
              onChange={(e) => onQuestionChange(e.target.value)}
              placeholder="What guidance are you seeking today?"
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </label>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <HelpCircle className="h-4 w-4" />
            <span>Focus on your question as the cards shuffle</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          Choose Different Spread
        </button>
        <button
          onClick={onStart}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 transition-colors"
        >
          Shuffle &amp; Begin
          <Sparkles className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

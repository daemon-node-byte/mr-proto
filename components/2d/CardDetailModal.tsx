'use client';

import { useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { TarotCard } from '@/types';
import { TAROT_IMAGE_PATH } from '@/lib/utils/cardUtils';

// Helper function to get card image path
function getCardImagePath(card: TarotCard): string {
  if (card.arcana === 'major') {
    return `${TAROT_IMAGE_PATH}/major${card.number}.webp`;
  } else {
    return `${TAROT_IMAGE_PATH}/${card.suit}${card.number}.webp`;
  }
}

interface CardDetailModalProps {
  card: TarotCard;
  isReversed: boolean;
  positionName?: string;
  onClose: () => void;
}

export function CardDetailModal({
  card,
  isReversed,
  positionName,
  onClose,
}: CardDetailModalProps) {
  // Handle escape key to close modal
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [handleKeyDown]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      {/* Modal Content */}
      <div 
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-gradient-to-b from-purple-950 to-gray-900 border border-purple-500/30 shadow-2xl shadow-purple-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-gray-400 hover:text-white hover:bg-black/70 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
        
        <div className="p-6 md:p-8">
          {/* Position Name Banner */}
          {positionName && (
            <div className="text-center mb-4">
              <span className="inline-block px-4 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-medium">
                {positionName}
              </span>
            </div>
          )}
          
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            {/* Card Image */}
            <div className="flex-shrink-0 flex justify-center">
              <div className="relative w-48 h-80 md:w-56 md:h-[373px] rounded-xl overflow-hidden shadow-xl shadow-black/50">
                <Image
                  src={getCardImagePath(card)}
                  alt={card.name}
                  fill
                  className="object-cover"
                  sizes="224px"
                  priority
                />
              </div>
            </div>
            
            {/* Card Info */}
            <div className="flex-1 space-y-5">
              {/* Card Name */}
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {card.name}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="text-gray-400 text-sm capitalize">
                    {card.arcana === 'major' ? 'Major Arcana' : `${card.suit} • Minor Arcana`}
                  </span>
                  {isReversed && (
                    <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-xs font-medium">
                      REVERSED
                    </span>
                  )}
                </div>
              </div>
              
              {/* Description */}
              <p className="text-gray-300 text-sm leading-relaxed">
                {card.description}
              </p>
              
              {/* Meanings */}
              <div className="grid gap-4">
                {/* Upright Meaning */}
                <div className={`p-4 rounded-xl ${!isReversed ? 'bg-purple-500/20 ring-1 ring-purple-500/50' : 'bg-white/5'}`}>
                  <h3 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${!isReversed ? 'text-purple-300' : 'text-gray-400'}`}>
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                    Upright Meaning
                    {!isReversed && <span className="text-xs text-purple-400">(Current)</span>}
                  </h3>
                  <p className={`text-sm leading-relaxed ${!isReversed ? 'text-gray-200' : 'text-gray-400'}`}>
                    {card.meanings.upright.join(' ')}
                  </p>
                </div>
                
                {/* Reversed Meaning */}
                <div className={`p-4 rounded-xl ${isReversed ? 'bg-red-500/20 ring-1 ring-red-500/50' : 'bg-white/5'}`}>
                  <h3 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${isReversed ? 'text-red-300' : 'text-gray-400'}`}>
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                    Reversed Meaning
                    {isReversed && <span className="text-xs text-red-400">(Current)</span>}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isReversed ? 'text-gray-200' : 'text-gray-400'}`}>
                    {card.meanings.reversed.join(' ')}
                  </p>
                </div>
              </div>
              
              {/* Keywords */}
              <div className="space-y-3">
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Upright Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {card.keywords.upright.map((keyword, i) => (
                      <span 
                        key={i}
                        className={`px-2 py-1 rounded-md text-xs ${
                          !isReversed 
                            ? 'bg-purple-500/30 text-purple-200' 
                            : 'bg-white/10 text-gray-400'
                        }`}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    Reversed Keywords
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {card.keywords.reversed.map((keyword, i) => (
                      <span 
                        key={i}
                        className={`px-2 py-1 rounded-md text-xs ${
                          isReversed 
                            ? 'bg-red-500/30 text-red-200' 
                            : 'bg-white/10 text-gray-400'
                        }`}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { DrawnCard, Spread } from '@/types';
import { TarotCard2D, FlyingCard2D, ClickableDeck2D, ShuffleAnimation2D } from './TarotCard2D';
import { CardDetailModal } from './CardDetailModal';

interface Reading2DProps {
  spread: Spread;
  drawnCards: DrawnCard[];
  landedCards: Set<number>;
  flyingCardIndex: number | null;
  onDeckClick: () => void;
  onCardLanded: (index: number) => void;
  isDrawingPhase: boolean;
  isShuffling?: boolean;
  onShuffleComplete?: () => void;
}

// Convert spread percentage coordinates to pixel positions
// Spread area starts after deck zone to prevent overlap
function getPosition2D(
  xPercent: number,
  yPercent: number,
  containerWidth: number,
  containerHeight: number
): { x: number; y: number } {
  // Reserve left area for deck (150px) then use remaining space for spread
  const deckZone = 150;
  const paddingX = 40;
  const paddingY = 60;
  const spreadAreaWidth = containerWidth - deckZone - paddingX;
  const usableHeight = containerHeight - paddingY * 2;
  
  return {
    x: deckZone + (xPercent / 100) * spreadAreaWidth,
    y: paddingY + (yPercent / 100) * usableHeight,
  };
}

// Get fixed deck position in the deck zone
function getDeckPosition(containerHeight: number): { x: number; y: number } {
  return {
    x: 75, // Centered in the 150px deck zone
    y: containerHeight / 2,
  };
}

export function Reading2D({
  spread,
  drawnCards,
  landedCards,
  flyingCardIndex,
  onDeckClick,
  onCardLanded,
  isDrawingPhase,
  isShuffling = false,
  onShuffleComplete,
}: Reading2DProps) {
  // Container dimensions (matches 3D scene aspect ratio)
  const containerWidth = 800;
  const containerHeight = 500;
  
  // Selected card for modal
  const [selectedCard, setSelectedCard] = useState<{ drawnCard: DrawnCard; positionName: string } | null>(null);
  
  // Deck position (fixed on left side, separate from spread area)
  const deckPosition = getDeckPosition(containerHeight);
  
  // Get flying card info
  const flyingCard = flyingCardIndex !== null 
    ? drawnCards.find(dc => dc.position === flyingCardIndex) 
    : null;
  const flyingPosition = flyingCardIndex !== null 
    ? spread.positions[flyingCardIndex] 
    : null;

  if (isShuffling && onShuffleComplete) {
    return (
      <div 
        className="relative bg-gradient-to-b from-purple-950/50 to-black/80 rounded-2xl overflow-hidden"
        style={{ width: '100%', maxWidth: containerWidth, height: containerHeight, margin: '0 auto' }}
      >
        <ShuffleAnimation2D isShuffling={isShuffling} onComplete={onShuffleComplete} />
      </div>
    );
  }

  return (
    <div 
      className="relative bg-gradient-to-b from-purple-950/50 to-black/80 rounded-2xl overflow-hidden"
      style={{ width: '100%', maxWidth: containerWidth, height: containerHeight, margin: '0 auto' }}
    >
      {/* Decorative table pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.3) 0%, transparent 70%)`,
        }} />
      </div>
      
      {/* Deck */}
      <ClickableDeck2D
        position={deckPosition}
        onClick={onDeckClick}
        cardsRemaining={spread.positions.length - drawnCards.length}
        disabled={!isDrawingPhase || flyingCardIndex !== null || drawnCards.length >= spread.positions.length}
        scale={0.7}
      />
      
      {/* Spread position placeholders and landed cards */}
      {spread.positions.map((position, index) => {
        const drawnCard = drawnCards.find(dc => dc.position === index);
        const hasLanded = landedCards.has(index);
        const pos2D = getPosition2D(position.x, position.y, containerWidth, containerHeight);
        const isCurrentlyFlying = flyingCardIndex === index;
        const isNextToDraw = index === drawnCards.length;
        
        // Show landed card
        if (drawnCard && hasLanded && !isCurrentlyFlying) {
          return (
            <div
              key={position.id}
              className="absolute transition-all duration-300"
              style={{
                left: pos2D.x,
                top: pos2D.y,
                transform: `translate(-50%, -50%) rotate(${position.rotation || 0}deg)`,
                zIndex: index + 10,
              }}
            >
              <TarotCard2D
                card={drawnCard.card}
                isReversed={drawnCard.isReversed}
                isFlipped={true}
                scale={0.6}
                onClick={() => setSelectedCard({ drawnCard, positionName: position.name })}
              />
              {/* Position name tooltip on hover */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-gray-400 opacity-0 hover:opacity-100 transition-opacity">
                {position.name}
              </div>
            </div>
          );
        }
        
        // Show placeholder for empty positions
        if (!drawnCard || !hasLanded) {
          return (
            <div
              key={position.id}
              className={`
                absolute rounded-lg border-2 border-dashed transition-all duration-300
                ${isNextToDraw ? 'border-purple-500 bg-purple-500/20' : 'border-purple-900/50 bg-purple-900/10'}
              `}
              style={{
                left: pos2D.x,
                top: pos2D.y,
                width: 72,
                height: 120,
                transform: `translate(-50%, -50%) rotate(${position.rotation || 0}deg)`,
                zIndex: index,
              }}
            >
              {/* Position indicator */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-xs font-medium ${isNextToDraw ? 'text-purple-400' : 'text-purple-800'}`}>
                  {index + 1}
                </span>
              </div>
              
              {/* Position name on hover */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] text-purple-400/70">
                {position.name}
              </div>
              
              {/* Glow for next position */}
              {isNextToDraw && (
                <div className="absolute inset-0 -z-10 rounded-lg bg-purple-500/30 blur-lg animate-pulse" />
              )}
            </div>
          );
        }
        
        return null;
      })}
      
      {/* Flying card */}
      {flyingCard && flyingPosition && (
        <FlyingCard2D
          key={`flying-${flyingCardIndex}`}
          card={flyingCard.card}
          isReversed={flyingCard.isReversed}
          startPosition={deckPosition}
          endPosition={getPosition2D(flyingPosition.x, flyingPosition.y, containerWidth, containerHeight)}
          endRotation={flyingPosition.rotation || 0}
          scale={0.6}
          onAnimationComplete={() => onCardLanded(flyingCardIndex!)}
        />
      )}
      
      {/* Instructions overlay */}
      {isDrawingPhase && drawnCards.length < spread.positions.length && flyingCardIndex === null && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
          <p className="text-sm text-purple-300 animate-pulse">
            Click the deck to draw your next card
          </p>
        </div>
      )}
      
      {/* Card Detail Modal */}
      {selectedCard && (
        <CardDetailModal
          card={selectedCard.drawnCard.card}
          isReversed={selectedCard.drawnCard.isReversed}
          positionName={selectedCard.positionName}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </div>
  );
}

// Index file exports
export { TarotCard2D, TarotCardBack2D, FlyingCard2D, ClickableDeck2D, ShuffleAnimation2D } from './TarotCard2D';

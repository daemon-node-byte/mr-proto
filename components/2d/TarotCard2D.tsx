'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { TarotCard } from '@/types';
import { TAROT_IMAGE_PATH, CARD_BACK_IMAGE } from '@/lib/utils/cardUtils';

// Helper function to get card image path from card data
function getCardImagePath(card: TarotCard): string {
  if (card.arcana === 'major') {
    return `${TAROT_IMAGE_PATH}/major${card.number}.webp`;
  } else {
    return `${TAROT_IMAGE_PATH}/${card.suit}${card.number}.webp`;
  }
}

interface TarotCard2DProps {
  card?: TarotCard;
  isReversed?: boolean;
  isFlipped?: boolean;
  isSelected?: boolean;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
  onFlipComplete?: () => void;
  scale?: number;
}

export function TarotCard2D({
  card,
  isReversed = false,
  isFlipped = false,
  isSelected = false,
  style,
  className = '',
  onClick,
  onFlipComplete,
  scale = 1,
}: TarotCard2DProps) {
  const [showFront, setShowFront] = useState(isFlipped);
  const isAnimating = isFlipped && !showFront;

  useEffect(() => {
    if (isFlipped && !showFront) {
      const timer = setTimeout(() => {
        setShowFront(true);
        onFlipComplete?.();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isFlipped, showFront, onFlipComplete]);

  const cardWidth = 120 * scale;
  const cardHeight = 200 * scale;

  return (
    <div
      className={`relative cursor-pointer transition-all duration-300 ${className}`}
      style={{
        width: cardWidth,
        height: cardHeight,
        perspective: '1000px',
        ...style,
      }}
      onClick={onClick}
    >
      <div
        className={`
          relative w-full h-full transition-transform duration-500 preserve-3d
          ${isAnimating ? 'rotate-y-180' : ''}
          ${isSelected ? 'ring-2 ring-purple-500 ring-offset-2 ring-offset-black/50' : ''}
        `}
        style={{
          transform: isAnimating ? 'rotateY(90deg)' : 'rotateY(0deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Card Content */}
        <div
          className={`
            absolute inset-0 rounded-lg overflow-hidden shadow-xl
            transition-all duration-200 hover:scale-105 hover:shadow-purple-500/30
            ${isSelected ? 'shadow-purple-500/50' : 'shadow-black/50'}
          `}
          style={{
            transform: isReversed && showFront ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <Image
            src={showFront && card ? getCardImagePath(card) : CARD_BACK_IMAGE}
            alt={showFront && card ? card.name : 'Card back'}
            fill
            className="object-cover"
            sizes={`${cardWidth}px`}
          />
          
          {/* Reversed indicator */}
          {isReversed && showFront && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-red-500/80 rounded text-[10px] font-bold text-white">
              REVERSED
            </div>
          )}
        </div>
      </div>
      
      {/* Glow effect when selected */}
      {isSelected && (
        <div className="absolute inset-0 -z-10 rounded-lg bg-purple-500/30 blur-xl animate-pulse" />
      )}
    </div>
  );
}

// Card back only version for deck/shuffle display
interface TarotCardBack2DProps {
  style?: React.CSSProperties;
  className?: string;
  scale?: number;
  onClick?: () => void;
}

export function TarotCardBack2D({
  style,
  className = '',
  scale = 1,
  onClick,
}: TarotCardBack2DProps) {
  const cardWidth = 120 * scale;
  const cardHeight = 200 * scale;

  return (
    <div
      className={`relative cursor-pointer transition-all duration-200 hover:scale-105 ${className}`}
      style={{
        width: cardWidth,
        height: cardHeight,
        ...style,
      }}
      onClick={onClick}
    >
      <div className="relative w-full h-full rounded-lg overflow-hidden shadow-xl shadow-black/50">
        <Image
          src={CARD_BACK_IMAGE}
          alt="Card back"
          fill
          className="object-cover"
          sizes={`${cardWidth}px`}
        />
      </div>
    </div>
  );
}

// Flying card that animates from one position to another while flipping
interface FlyingCard2DProps {
  card: TarotCard;
  isReversed: boolean;
  startPosition: { x: number; y: number };
  endPosition: { x: number; y: number };
  endRotation?: number;
  scale?: number;
  onAnimationComplete?: () => void;
}

export function FlyingCard2D({
  card,
  isReversed,
  startPosition,
  endPosition,
  endRotation = 0,
  scale = 0.8,
  onAnimationComplete,
}: FlyingCard2DProps) {
  const [position, setPosition] = useState(startPosition);
  const [rotation, setRotation] = useState(0);
  const [showFront, setShowFront] = useState(false);

  const cardWidth = 120 * scale;
  const cardHeight = 200 * scale;

  useEffect(() => {
    // Start flying animation
    const flyTimer = setTimeout(() => {
      setPosition(endPosition);
      setRotation(endRotation);
    }, 50);

    // Start flip after flying
    const flipTimer = setTimeout(() => {
      setShowFront(true);
    }, 400);

    // Complete animation
    const completeTimer = setTimeout(() => {
      onAnimationComplete?.();
    }, 700);

    return () => {
      clearTimeout(flyTimer);
      clearTimeout(flipTimer);
      clearTimeout(completeTimer);
    };
  }, [endPosition, endRotation, onAnimationComplete]);

  return (
    <div
      className="absolute transition-all duration-500 ease-out"
      style={{
        left: position.x,
        top: position.y,
        width: cardWidth,
        height: cardHeight,
        transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
        zIndex: 100,
      }}
    >
      <div
        className="w-full h-full rounded-lg overflow-hidden shadow-2xl"
        style={{
          transform: isReversed && showFront ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease-out',
        }}
      >
        <Image
          src={showFront ? getCardImagePath(card) : CARD_BACK_IMAGE}
          alt={showFront ? card.name : 'Card back'}
          fill
          className="object-cover"
          sizes={`${cardWidth}px`}
        />
        
        {/* Reversed indicator */}
        {isReversed && showFront && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-red-500/80 rounded text-[10px] font-bold text-white">
            REVERSED
          </div>
        )}
      </div>
      
      {/* Flying glow effect */}
      <div className="absolute inset-0 -z-10 rounded-lg bg-purple-500/40 blur-xl animate-pulse" />
    </div>
  );
}

// Clickable deck for drawing cards
interface ClickableDeck2DProps {
  position: { x: number; y: number };
  onClick: () => void;
  cardsRemaining: number;
  disabled?: boolean;
  scale?: number;
}

export function ClickableDeck2D({
  position,
  onClick,
  cardsRemaining,
  disabled = false,
  scale = 0.8,
}: ClickableDeck2DProps) {
  const cardWidth = 120 * scale;
  const cardHeight = 200 * scale;
  
  // Create stack effect
  const stackLayers = Math.min(cardsRemaining, 5);

  return (
    <div
      className={`
        absolute cursor-pointer transition-all duration-200
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
      `}
      style={{
        left: position.x,
        top: position.y,
        width: cardWidth,
        height: cardHeight,
        transform: 'translate(-50%, -50%)',
      }}
      onClick={() => !disabled && onClick()}
    >
      {/* Stack of cards */}
      {Array.from({ length: stackLayers }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-lg overflow-hidden shadow-lg"
          style={{
            width: cardWidth,
            height: cardHeight,
            top: -i * 2,
            left: -i * 1,
            zIndex: stackLayers - i,
          }}
        >
          <Image
            src={CARD_BACK_IMAGE}
            alt="Card deck"
            fill
            className="object-cover"
            sizes={`${cardWidth}px`}
          />
        </div>
      ))}
      
      {/* Count indicator */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-gray-400">
        {cardsRemaining} cards
      </div>
      
      {/* Glow effect when active */}
      {!disabled && (
        <div className="absolute inset-0 -z-10 rounded-lg bg-purple-500/20 blur-xl" />
      )}
    </div>
  );
}

// 2D Shuffle Animation
interface ShuffleAnimation2DProps {
  isShuffling: boolean;
  onComplete: () => void;
}

export function ShuffleAnimation2D({
  isShuffling,
  onComplete,
}: ShuffleAnimation2DProps) {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    if (!isShuffling) return;

    const phases = [1, 2, 3, 0]; // Animation phases
    let currentIndex = 0;

    const interval = setInterval(() => {
      currentIndex++;
      if (currentIndex >= phases.length) {
        clearInterval(interval);
        setTimeout(onComplete, 200);
      } else {
        setAnimationPhase(phases[currentIndex]);
      }
    }, 500);

    setAnimationPhase(phases[0]);

    return () => clearInterval(interval);
  }, [isShuffling, onComplete]);

  const cardPositions = Array.from({ length: 7 }).map((_, i) => {
    const baseAngle = (i / 7) * 360;
    const phase = animationPhase;
    
    // Different positions for each phase
    if (phase === 0) {
      return { x: 0, y: i * -3, rotation: 0, scale: 1 - i * 0.02 };
    } else if (phase === 1) {
      // Fan out
      const angle = -30 + (i * 10);
      return { x: i * 15 - 45, y: 0, rotation: angle, scale: 0.9 };
    } else if (phase === 2) {
      // Circle
      const angle = baseAngle * (Math.PI / 180);
      return { x: Math.cos(angle) * 80, y: Math.sin(angle) * 40, rotation: baseAngle, scale: 0.8 };
    } else {
      // Riffle
      return { x: i % 2 === 0 ? -40 : 40, y: i * -5, rotation: i % 2 === 0 ? -5 : 5, scale: 0.95 };
    }
  });

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className="relative w-32 h-52">
        {cardPositions.map((pos, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 w-24 h-40 rounded-lg overflow-hidden shadow-lg transition-all duration-500 ease-out"
            style={{
              transform: `translate(-50%, -50%) translate(${pos.x}px, ${pos.y}px) rotate(${pos.rotation}deg) scale(${pos.scale})`,
              zIndex: 7 - i,
            }}
          >
            <Image
              src={CARD_BACK_IMAGE}
              alt="Shuffling card"
              fill
              className="object-cover"
              sizes="96px"
            />
          </div>
        ))}
      </div>
      
      {/* Mystical glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-64 h-64 rounded-full bg-purple-500/20 blur-3xl animate-pulse" />
      </div>
      
      <p className="absolute bottom-8 left-1/2 -translate-x-1/2 text-purple-400 animate-pulse">
        Shuffling the deck...
      </p>
    </div>
  );
}

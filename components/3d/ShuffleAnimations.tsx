'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';
import * as THREE from 'three';
import { TarotCardBack } from './TarotCard3D';
import { ShuffleStyle } from '@/types';

interface ShuffleAnimationProps {
  style: ShuffleStyle;
  isShuffling: boolean;
  onComplete?: () => void;
  cardCount?: number;
}

// Number of visible cards during shuffle animation
const VISIBLE_CARDS = 12;

export function ShuffleAnimation({
  style,
  isShuffling,
  onComplete,
  cardCount = VISIBLE_CARDS,
}: ShuffleAnimationProps) {
  switch (style) {
    case 'riffle':
      return <RiffleShuffleAnimation isShuffling={isShuffling} onComplete={onComplete} cardCount={cardCount} />;
    case 'swirl':
      return <SwirlShuffleAnimation isShuffling={isShuffling} onComplete={onComplete} cardCount={cardCount} />;
    case 'fan':
      return <FanShuffleAnimation isShuffling={isShuffling} onComplete={onComplete} cardCount={cardCount} />;
    default:
      return <SwirlShuffleAnimation isShuffling={isShuffling} onComplete={onComplete} cardCount={cardCount} />;
  }
}

// Riffle Shuffle - Cards split and interleave
function RiffleShuffleAnimation({
  isShuffling,
  onComplete,
  cardCount,
}: {
  isShuffling: boolean;
  onComplete?: () => void;
  cardCount: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const hasCompletedRef = useRef(false);

  const cardPositions = useMemo(() => {
    return Array.from({ length: cardCount }, (_, i) => ({
      id: i,
      initialX: i < cardCount / 2 ? -0.8 : 0.8,
      finalX: 0,
      offsetZ: i * 0.01,
      delay: i * 0.05,
    }));
  }, [cardCount]);

  useFrame((_, delta) => {
    if (!isShuffling) {
      timeRef.current = 0;
      hasCompletedRef.current = false;
      return;
    }

    timeRef.current += delta;

    // Animation duration
    const duration = 2;
    const progress = Math.min(timeRef.current / duration, 1);

    if (progress >= 1 && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete?.();
    }

    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const cardData = cardPositions[i];
        if (!cardData) return;

        const cardProgress = Math.max(0, Math.min(1, (progress * duration - cardData.delay) / (duration - cardData.delay)));
        
        // Riffle motion: cards arc up and interleave
        const arcHeight = Math.sin(cardProgress * Math.PI) * 0.5;
        const xPos = cardData.initialX + (cardData.finalX - cardData.initialX) * cardProgress;
        
        child.position.x = xPos;
        child.position.y = arcHeight;
        child.position.z = cardData.offsetZ + cardProgress * 0.02 * (i % 2 === 0 ? 1 : -1);
        
        // Slight rotation during riffle
        child.rotation.z = Math.sin(cardProgress * Math.PI * 2) * 0.1;
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.5, 0]}>
      {cardPositions.map((card) => (
        <TarotCardBack
          key={card.id}
          position={[card.initialX, 0, card.offsetZ]}
          scale={0.7}
        />
      ))}
    </group>
  );
}

// Swirl Shuffle - Cards float and orbit in 3D space
function SwirlShuffleAnimation({
  isShuffling,
  onComplete,
  cardCount,
}: {
  isShuffling: boolean;
  onComplete?: () => void;
  cardCount: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const hasCompletedRef = useRef(false);

  const cardData = useMemo(() => {
    return Array.from({ length: cardCount }, (_, i) => ({
      id: i,
      angle: (i / cardCount) * Math.PI * 2,
      radius: 1.5 + Math.random() * 0.5,
      speed: 1 + Math.random() * 0.5,
      yOffset: (Math.random() - 0.5) * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));
  }, [cardCount]);

  useFrame((_, delta) => {
    if (!isShuffling) {
      timeRef.current = 0;
      hasCompletedRef.current = false;
      return;
    }

    timeRef.current += delta;

    const duration = 3;
    const progress = Math.min(timeRef.current / duration, 1);

    if (progress >= 1 && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete?.();
    }

    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const data = cardData[i];
        if (!data) return;

        const time = timeRef.current;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const easeIn = progress < 0.8 ? 1 : 1 - (progress - 0.8) / 0.2;

        // Swirling orbit
        const currentRadius = data.radius * easeIn;
        const currentAngle = data.angle + time * data.speed * 2;
        
        child.position.x = Math.cos(currentAngle) * currentRadius * easeIn;
        child.position.y = data.yOffset + Math.sin(time * 2 + data.phase) * 0.3 * easeIn;
        child.position.z = Math.sin(currentAngle) * currentRadius * 0.5 * easeIn;
        
        // Cards face the center and wobble
        child.rotation.y = -currentAngle + Math.PI;
        child.rotation.x = Math.sin(time * 3 + data.phase) * 0.2 * easeIn;
        child.rotation.z = Math.cos(time * 2 + data.phase) * 0.1 * easeIn;
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 1.5, 0]}>
      {cardData.map((card) => (
        <TarotCardBack
          key={card.id}
          position={[0, 0, 0]}
          scale={0.7}
        />
      ))}
    </group>
  );
}

// Fan Shuffle - Cards spread out in a fan and reassemble
function FanShuffleAnimation({
  isShuffling,
  onComplete,
  cardCount,
}: {
  isShuffling: boolean;
  onComplete?: () => void;
  cardCount: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const hasCompletedRef = useRef(false);

  const cardData = useMemo(() => {
    return Array.from({ length: cardCount }, (_, i) => ({
      id: i,
      fanAngle: ((i - cardCount / 2) / cardCount) * Math.PI * 0.8,
      stackOffset: i * 0.01,
    }));
  }, [cardCount]);

  useFrame((_, delta) => {
    if (!isShuffling) {
      timeRef.current = 0;
      hasCompletedRef.current = false;
      return;
    }

    timeRef.current += delta;

    const duration = 2.5;
    const progress = Math.min(timeRef.current / duration, 1);

    if (progress >= 1 && !hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onComplete?.();
    }

    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        const data = cardData[i];
        if (!data) return;

        // Fan out then back in
        let fanProgress: number;
        if (progress < 0.4) {
          // Fan out
          fanProgress = progress / 0.4;
        } else if (progress < 0.6) {
          // Hold
          fanProgress = 1;
        } else {
          // Fan back in
          fanProgress = 1 - (progress - 0.6) / 0.4;
        }

        const eased = 1 - Math.pow(1 - fanProgress, 3);
        
        // Fan position
        const fanRadius = 1.5 * eased;
        child.position.x = Math.sin(data.fanAngle) * fanRadius;
        child.position.y = -Math.cos(data.fanAngle) * fanRadius + 1;
        child.position.z = data.stackOffset + eased * 0.1;
        
        // Fan rotation
        child.rotation.z = data.fanAngle * eased;
        
        // Slight wobble
        child.rotation.x = Math.sin(timeRef.current * 5 + i) * 0.02 * eased;
      });
    }
  });

  return (
    <group ref={groupRef} position={[0, 1, 0]}>
      {cardData.map((card) => (
        <TarotCardBack
          key={card.id}
          position={[0, 0, card.stackOffset]}
          scale={0.7}
        />
      ))}
    </group>
  );
}

// Deck display - stacked cards for drawing
export function CardDeck({
  position = [0, 0, 0],
  cardsRemaining = 78,
  onDraw,
}: {
  position?: [number, number, number];
  cardsRemaining?: number;
  onDraw?: () => void;
}) {
  const visibleCards = Math.min(cardsRemaining, 8);

  return (
    <group position={position}>
      {Array.from({ length: visibleCards }, (_, i) => (
        <TarotCardBack
          key={i}
          position={[0, 0, i * 0.015]}
          scale={0.7}
          onClick={i === visibleCards - 1 ? onDraw : undefined}
        />
      ))}
    </group>
  );
}

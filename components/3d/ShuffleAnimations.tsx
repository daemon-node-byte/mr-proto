'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TarotCardBack } from './TarotCard3D';
import { ShuffleStyle } from '@/types';
import { generateCardAnimationData } from '@/lib/utils/cardUtils';

interface ShuffleAnimationProps {
  style: ShuffleStyle;
  isShuffling: boolean;
  onComplete?: () => void;
  cardCount?: number;
}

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

interface ShuffleComponentProps {
  isShuffling: boolean;
  onComplete?: () => void;
  cardCount: number;
}

// Riffle Shuffle - Cards split and interleave
function RiffleShuffleAnimation({ isShuffling, onComplete, cardCount }: ShuffleComponentProps) {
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
        const arcHeight = Math.sin(cardProgress * Math.PI) * 0.5;
        const xPos = cardData.initialX + (cardData.finalX - cardData.initialX) * cardProgress;
        
        child.position.x = xPos;
        child.position.y = arcHeight;
        child.position.z = cardData.offsetZ + cardProgress * 0.02 * (i % 2 === 0 ? 1 : -1);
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
function SwirlShuffleAnimation({ isShuffling, onComplete, cardCount }: ShuffleComponentProps) {
  const groupRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const hasCompletedRef = useRef(false);

  // Use seeded random for consistent animation data
  const cardData = useMemo(() => generateCardAnimationData(cardCount, 42), [cardCount]);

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
        const easeIn = progress < 0.8 ? 1 : 1 - (progress - 0.8) / 0.2;

        const currentRadius = data.radius * easeIn;
        const currentAngle = data.angle + time * data.speed * 2;
        
        child.position.x = Math.cos(currentAngle) * currentRadius * easeIn;
        child.position.y = data.yOffset + Math.sin(time * 2 + data.phase) * 0.3 * easeIn;
        child.position.z = Math.sin(currentAngle) * currentRadius * 0.5 * easeIn;
        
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
function FanShuffleAnimation({ isShuffling, onComplete, cardCount }: ShuffleComponentProps) {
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

        let fanProgress: number;
        if (progress < 0.4) {
          fanProgress = progress / 0.4;
        } else if (progress < 0.6) {
          fanProgress = 1;
        } else {
          fanProgress = 1 - (progress - 0.6) / 0.4;
        }

        const eased = 1 - Math.pow(1 - fanProgress, 3);
        const fanRadius = 1.5 * eased;
        
        child.position.x = Math.sin(data.fanAngle) * fanRadius;
        child.position.y = -Math.cos(data.fanAngle) * fanRadius + 1;
        child.position.z = data.stackOffset + eased * 0.1;
        child.rotation.z = data.fanAngle * eased;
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

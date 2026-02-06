'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { useSpring } from '@react-spring/three';
import * as THREE from 'three';
import { TextureLoader } from 'three';
import { TarotCard } from '@/types';

interface TarotCard3DProps {
  card?: TarotCard;
  isReversed?: boolean;
  isFlipped?: boolean;
  isSelected?: boolean;
  position?: [number, number, number];
  rotation?: [number, number, number];
  onClick?: () => void;
  onFlipComplete?: () => void;
  scale?: number;
}

// Card dimensions (standard tarot ratio is roughly 2.75 x 4.75 inches)
const CARD_WIDTH = 1.2;
const CARD_HEIGHT = 2;

// Base path for tarot card images
const TAROT_IMAGE_PATH = '/assets/images/tarot-deck';

// Helper function to get card image path from card data
function getCardImagePath(card: TarotCard): string {
  if (card.arcana === 'major') {
    return `${TAROT_IMAGE_PATH}/major${card.number}.webp`;
  } else {
    // Minor arcana: suit + number (e.g., cups1.webp, swords10.webp)
    return `${TAROT_IMAGE_PATH}/${card.suit}${card.number}.webp`;
  }
}

// Card back image path
const CARD_BACK_IMAGE = `${TAROT_IMAGE_PATH}/card_back.webp`;

export function TarotCard3D({
  card,
  isReversed = false,
  isFlipped = false,
  isSelected = false,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  onClick,
  onFlipComplete,
  scale = 1,
}: TarotCard3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Load textures
  const backTexture = useLoader(TextureLoader, CARD_BACK_IMAGE);
  const frontTexture = useLoader(
    TextureLoader, 
    card ? getCardImagePath(card) : CARD_BACK_IMAGE
  );

  // Configure textures with cloning to avoid mutation issues
  const { configuredBackTexture, configuredFrontTexture } = useMemo(() => {
    const back = backTexture.clone();
    back.colorSpace = THREE.SRGBColorSpace;
    back.minFilter = THREE.LinearFilter;
    back.magFilter = THREE.LinearFilter;

    const front = frontTexture.clone();
    front.colorSpace = THREE.SRGBColorSpace;
    front.minFilter = THREE.LinearFilter;
    front.magFilter = THREE.LinearFilter;

    return { configuredBackTexture: back, configuredFrontTexture: front };
  }, [backTexture, frontTexture]);

  // Spring animation for flip (local Y rotation)
  const { flipRotation, hoverScale } = useSpring({
    flipRotation: isFlipped ? Math.PI : 0,
    hoverScale: hovered ? 1.05 : 1,
    config: { mass: 1, tension: 180, friction: 24 },
    onRest: () => {
      if (isFlipped && onFlipComplete) {
        onFlipComplete();
      }
    },
  });

  // Subtle floating animation
  useFrame((state) => {
    if (innerRef.current) {
      // Apply flip rotation
      innerRef.current.rotation.y = flipRotation.get();
      // Apply reversed rotation if needed
      innerRef.current.rotation.z = (isReversed && isFlipped) ? Math.PI : 0;
      // Hover scale
      const s = hoverScale.get() * scale;
      innerRef.current.scale.set(s, s, s);
    }
    if (groupRef.current && isSelected) {
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.05 + 0.2;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Inner group for flip animation */}
      <group ref={innerRef}>
        {/* Card Back - shows card_back.webp */}
        <mesh position={[0, 0, 0.005]}>
          <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
          <meshBasicMaterial map={configuredBackTexture} />
        </mesh>

        {/* Card Front - shows card face image */}
        <mesh position={[0, 0, -0.005]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
          <meshBasicMaterial map={configuredFrontTexture} />
        </mesh>

        {/* Reversed indicator */}
        {isReversed && isFlipped && (
          <Text
            position={[0, 0.85, -0.02]}
            rotation={[0, Math.PI, 0]}
            fontSize={0.08}
            color="#ef4444"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000000"
          >
            REVERSED
          </Text>
        )}

        {/* Glow effect when selected */}
        {isSelected && (
          <pointLight
            position={[0, 0, 0.5]}
            intensity={0.5}
            color="#a855f7"
            distance={2}
          />
        )}
      </group>
    </group>
  );
}

// Card back only version for deck/shuffle display
export function TarotCardBack({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  onClick,
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  onClick?: () => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Load the card back texture with configuration
  const backTexture = useLoader(TextureLoader, CARD_BACK_IMAGE);

  // Set texture properties on the loaded texture's clone to avoid mutation issues
  const configuredTexture = useMemo(() => {
    const tex = backTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }, [backTexture]);

  const { hoverScale } = useSpring({
    hoverScale: hovered ? 1.02 : 1,
    config: { mass: 1, tension: 300, friction: 20 },
  });

  useFrame(() => {
    if (groupRef.current) {
      const s = hoverScale.get() * scale;
      groupRef.current.scale.set(s, s, s);
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Card front face with texture */}
      <mesh position={[0, 0, 0.005]}>
        <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
        <meshBasicMaterial map={configuredTexture} />
      </mesh>

      {/* Card back face with texture */}
      <mesh position={[0, 0, -0.005]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
        <meshBasicMaterial map={configuredTexture} />
      </mesh>
    </group>
  );
}

// Flying card that animates from deck position to target position while flipping
interface FlyingCardProps {
  card: TarotCard;
  isReversed: boolean;
  startPosition: [number, number, number];
  endPosition: [number, number, number];
  endRotation?: [number, number, number];
  scale?: number;
  onAnimationComplete?: () => void;
}

export function FlyingCard({
  card,
  isReversed,
  startPosition,
  endPosition,
  endRotation = [0, 0, 0],
  scale = 0.7,
  onAnimationComplete,
}: FlyingCardProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const [animationComplete, setAnimationComplete] = useState(false);

  // Load textures
  const backTexture = useLoader(TextureLoader, CARD_BACK_IMAGE);
  const frontTexture = useLoader(TextureLoader, getCardImagePath(card));

  // Configure textures with cloning to avoid mutation issues
  const { configuredBackTexture, configuredFrontTexture } = useMemo(() => {
    const back = backTexture.clone();
    back.colorSpace = THREE.SRGBColorSpace;
    back.minFilter = THREE.LinearFilter;
    back.magFilter = THREE.LinearFilter;

    const front = frontTexture.clone();
    front.colorSpace = THREE.SRGBColorSpace;
    front.minFilter = THREE.LinearFilter;
    front.magFilter = THREE.LinearFilter;

    return { configuredBackTexture: back, configuredFrontTexture: front };
  }, [backTexture, frontTexture]);

  // Animate position, rotation, and flip
  // Card starts upright (rotX=0), ends flat (rotX=-PI/2), with optional Z rotation for crossing cards
  const { posX, posY, posZ, rotX, rotY, rotZ, flipRotation } = useSpring({
    from: {
      posX: startPosition[0],
      posY: startPosition[1],
      posZ: startPosition[2],
      rotX: 0, // Start upright
      rotY: 0,
      rotZ: 0,
      flipRotation: 0,
    },
    to: {
      posX: endPosition[0],
      posY: endPosition[1],
      posZ: endPosition[2],
      rotX: endRotation[0], // End flat (-PI/2)
      rotY: endRotation[1], // Usually 0
      rotZ: endRotation[2], // Rotation on table surface (for crossing cards)
      flipRotation: Math.PI, // Flip to reveal face
    },
    config: { mass: 1, tension: 100, friction: 18 },
    onRest: () => {
      if (!animationComplete) {
        setAnimationComplete(true);
        onAnimationComplete?.();
      }
    },
  });

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.position.set(posX.get(), posY.get(), posZ.get());
      groupRef.current.rotation.set(rotX.get(), rotY.get(), rotZ.get());
    }
    if (innerRef.current) {
      // Flip around Y axis (local to the card)
      innerRef.current.rotation.y = flipRotation.get();
      // Apply reversed rotation when flipped
      innerRef.current.rotation.z = isReversed ? Math.PI : 0;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      <group ref={innerRef}>
        {/* Card Back */}
        <mesh position={[0, 0, 0.005]}>
          <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
          <meshBasicMaterial map={configuredBackTexture} />
        </mesh>

        {/* Card Front */}
        <mesh position={[0, 0, -0.005]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
          <meshBasicMaterial map={configuredFrontTexture} />
        </mesh>

        {/* Reversed indicator */}
        {isReversed && (
          <Text
            position={[0, 0.85, -0.02]}
            rotation={[0, Math.PI, 0]}
            fontSize={0.08}
            color="#ef4444"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000000"
          >
            REVERSED
          </Text>
        )}
      </group>
    </group>
  );
}

// Clickable deck for drawing cards
interface ClickableDeckProps {
  position: [number, number, number];
  onClick: () => void;
  cardsRemaining: number;
  disabled?: boolean;
}

export function ClickableDeck({
  position,
  onClick,
  cardsRemaining,
  disabled = false,
}: ClickableDeckProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const backTexture = useLoader(TextureLoader, CARD_BACK_IMAGE);

  // Clone and configure texture to avoid mutation issues
  const configuredTexture = useMemo(() => {
    const tex = backTexture.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  }, [backTexture]);

  const { hoverScale } = useSpring({
    hoverScale: hovered && !disabled ? 1.05 : 1,
    config: { mass: 1, tension: 300, friction: 20 },
  });

  useFrame(() => {
    if (groupRef.current) {
      const s = hoverScale.get() * 0.7;
      groupRef.current.scale.set(s, s, s);
    }
  });

  // Create stack of cards to show deck thickness
  const stackLayers = Math.min(cardsRemaining, 10);

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!disabled) {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Stack of cards */}
      {Array.from({ length: stackLayers }).map((_, i) => (
        <group key={i} position={[0, 0, i * 0.015]}>
          <mesh>
            <planeGeometry args={[CARD_WIDTH, CARD_HEIGHT]} />
            <meshBasicMaterial 
              map={configuredTexture}
              opacity={disabled ? 0.5 : 1}
              transparent={disabled}
            />
          </mesh>
        </group>
      ))}

      {/* Glow effect when hoverable */}
      {!disabled && (
        <pointLight
          position={[0, 0, 0.5]}
          intensity={hovered ? 0.8 : 0.3}
          color="#a855f7"
          distance={2}
        />
      )}
    </group>
  );
}

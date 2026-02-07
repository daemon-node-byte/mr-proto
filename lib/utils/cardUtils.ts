// Card dimensions (standard tarot ratio is roughly 2.75 x 4.75 inches)
export const CARD_WIDTH = 1.2;
export const CARD_HEIGHT = 2;

// Scene layout constants
export const DECK_POSITION: [number, number, number] = [-4.5, 1, 0];
export const SPREAD_SCALE_X = 5;
export const SPREAD_SCALE_Z = 3;
export const SPREAD_OFFSET_X = 0.5;
export const CARD_TABLE_HEIGHT = 0.05;

// Base path for tarot card images
export const TAROT_IMAGE_PATH = '/assets/images/tarot-deck';
export const CARD_BACK_IMAGE = `${TAROT_IMAGE_PATH}/card_back.webp`;

/**
 * Convert spread percentage coordinates (0-100) to 3D world position
 */
export function getCardPosition(x: number, y: number): [number, number, number] {
  return [
    ((x - 50) / 50) * SPREAD_SCALE_X + SPREAD_OFFSET_X,
    CARD_TABLE_HEIGHT,
    ((y - 50) / 50) * SPREAD_SCALE_Z,
  ];
}

/**
 * Convert degrees to radians
 */
export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Get card rotation for a card laying flat on the table
 * @param spreadRotation - Optional rotation in degrees from spread definition
 */
export function getCardRotation(spreadRotation?: number): [number, number, number] {
  const spreadRotationRad = spreadRotation ? degreesToRadians(spreadRotation) : 0;
  return [
    -Math.PI / 2, // Lay flat on table
    0,
    spreadRotationRad, // Rotate on the table surface (Z when flat)
  ];
}

/**
 * Get a seeded random number generator
 * This allows for deterministic "random" values in React components
 */
export function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

/**
 * Generate card animation data with consistent "random" values
 */
export function generateCardAnimationData(cardCount: number, seed: number = 42) {
  const random = seededRandom(seed);
  return Array.from({ length: cardCount }, (_, i) => ({
    id: i,
    angle: (i / cardCount) * Math.PI * 2,
    radius: 1.5 + random() * 0.5,
    speed: 1 + random() * 0.5,
    yOffset: (random() - 0.5) * 0.5,
    phase: random() * Math.PI * 2,
  }));
}

# Tarot Tool - AI Assistant Instructions

## Project Overview

This is an interactive **tarot card reading platform** with:
- 3D animated card drawing and shuffling
- Multiple spread layouts (Celtic Cross, Three Card, etc.)
- Journal/reading history with notes
- Custom spread creator
- LocalStorage persistence (designed for future multi-user support)

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x | App Router, React framework |
| React | 19.x | UI library |
| TypeScript | 5.x | Type safety |
| Three.js | 0.182.x | 3D rendering |
| @react-three/fiber | 9.x | React renderer for Three.js |
| @react-three/drei | 10.x | Three.js helpers |
| @react-spring/three | 10.x | 3D animations |
| Zustand | 5.x | State management with persistence |
| Tailwind CSS | 4.x | Styling |
| Lucide React | - | Icons |

## Project Structure

```
app/                    # Next.js App Router pages
├── reading/           # Main reading flow
├── journal/           # Reading history
├── spreads/           # Spread creator/viewer
├── settings/          # User preferences
└── layout.tsx         # Root layout with Navbar

components/
├── 3d/                # Three.js components (use 'use client')
│   ├── TarotCard3D.tsx    # Card rendering with textures
│   ├── TarotScene.tsx     # Canvas, lighting, camera
│   └── ShuffleAnimations.tsx  # Riffle/Swirl/Fan animations
├── reading/           # Reading flow UI components
│   ├── SpreadSelector.tsx
│   ├── QuestionPhase.tsx
│   └── ReadingComplete.tsx
└── ui/                # Shared UI components

lib/
├── data/
│   ├── deck.ts        # Full 78-card tarot deck data
│   └── spreads.ts     # Default spread definitions
├── storage/
│   └── storageService.ts  # LocalStorage abstraction
├── store/
│   └── tarotStore.ts  # Zustand store (state + actions)
└── utils/
    └── cardUtils.ts   # 3D positioning helpers, constants

types/
└── index.ts           # All TypeScript interfaces

public/assets/images/tarot-deck/  # Card images
```

## Key Patterns & Conventions

### 3D Components
- Always use `'use client'` directive
- Import via `dynamic()` with `{ ssr: false }` to avoid SSR issues
- Cards lay **flat on table** with rotation `[-Math.PI/2, 0, Z]`
- Use `meshBasicMaterial` for cards (no lighting dependency)
- Clone textures in `useMemo` to avoid React Compiler mutation errors

### Card Image Naming
```
public/assets/images/tarot-deck/
├── card_back.webp           # Card back
├── major0.webp - major21.webp   # Major Arcana (0=Fool, 21=World)
├── cups1.webp - cups14.webp     # Minor: Cups
├── wands1.webp - wands14.webp   # Minor: Wands
├── swords1.webp - swords14.webp # Minor: Swords
└── pentacles1.webp - pentacles14.webp  # Minor: Pentacles
```

### Spread Position System
- Positions use **percentage coordinates** (0-100) for x/y
- `getCardPosition()` in `cardUtils.ts` converts to 3D world coords
- Optional `rotation` in degrees for crossing cards (Celtic Cross)

### State Management (Zustand)
```typescript
// Hooks available from tarotStore.ts:
useAllSpreads()      // Default + custom spreads
useCurrentReading()  // Active reading state
useReadings()        // Reading history
useJournalEntries()  // Journal entries
useTarotStore(selector)  // Direct store access
```

### Animation Flow
1. **Shuffle Phase**: Cards animate (riffle/swirl/fan style)
2. **Drawing Phase**: Click deck → card flies to position while flipping
3. **Camera**: Animates to follow flying card using spring physics

## Important Implementation Details

### Avoiding Common Issues

1. **Math.random() in render**: Use `seededRandom()` from cardUtils for deterministic values
2. **Texture mutation**: Clone textures in `useMemo`, don't modify loader results directly
3. **Z-fighting**: Cards use two planes at z=±0.005 for front/back
4. **SSR errors**: All Three.js components must be dynamically imported

### Card Rotation for Flat Cards
When cards lay flat on a table:
- X rotation: `-Math.PI/2` (tilts to horizontal)
- Y rotation: `0` (unused when flat)
- Z rotation: Spread rotation in radians (rotates on table surface)

### Celtic Cross Crossing Card
Position 2 has `rotation: 90` in spread data, which rotates the card 90° on the table to "cross" the first card.

## File Responsibilities

| File | Responsibility |
|------|---------------|
| `tarotStore.ts` | All app state, reading logic, persistence |
| `TarotCard3D.tsx` | Card mesh, textures, flip animation |
| `TarotScene.tsx` | Canvas setup, lighting, animated camera |
| `cardUtils.ts` | Position math, constants, seeded random |
| `deck.ts` | Complete 78-card deck with meanings |
| `spreads.ts` | Default spread layouts |

## Future Considerations

- `userId` fields exist on types for multi-user support
- Storage service is abstracted for potential backend migration
- Settings include `shuffleStyle` preference (riffle/swirl/fan)
- Reversed cards are togglable in settings

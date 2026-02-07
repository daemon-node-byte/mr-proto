// Tarot Card Types

export type Suit = 'wands' | 'cups' | 'swords' | 'pentacles';
export type Arcana = 'major' | 'minor';

export interface TarotCard {
  id: string;
  name: string;
  arcana: Arcana;
  suit?: Suit;
  number: number;
  meanings: {
    upright: string[];
    reversed: string[];
  };
  keywords: {
    upright: string[];
    reversed: string[];
  };
  description: string;
}

export interface DrawnCard {
  card: TarotCard;
  isReversed: boolean;
  position: number;
  positionName: string;
}

// Spread Types

export interface SpreadPosition {
  id: string;
  name: string;
  description: string;
  x: number; // Position on canvas (0-100 percentage)
  y: number;
  rotation?: number; // Optional rotation in degrees
}

export interface Spread {
  id: string;
  name: string;
  description: string;
  positions: SpreadPosition[];
  isDefault: boolean;
  userId?: string; // For future multi-user support
  createdAt: string;
  updatedAt: string;
}

// Reading Types

export interface Reading {
  id: string;
  spreadId: string;
  spreadName: string;
  cards: DrawnCard[];
  question?: string;
  notes?: string;
  createdAt: string;
  userId?: string; // For future multi-user support
}

// Journal Types

export interface JournalEntry {
  id: string;
  readingId: string;
  title: string;
  content: string;
  mood?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
  userId?: string; // For future multi-user support
}

// Settings Types

export type ShuffleStyle = 'riffle' | 'swirl' | 'fan';
export type RenderMode = '2d' | '3d';

export interface UserSettings {
  shuffleStyle: ShuffleStyle;
  allowReversed: boolean;
  renderMode: RenderMode;
  userId?: string; // For future multi-user support
}

// Store Types

export interface TarotState {
  // Deck
  deck: TarotCard[];
  shuffledDeck: TarotCard[];
  
  // Current Reading
  currentReading: Reading | null;
  selectedSpread: Spread | null;
  drawnCards: DrawnCard[];
  isShuffling: boolean;
  isReading: boolean;
  
  // Journal
  journalEntries: JournalEntry[];
  
  // Spreads
  spreads: Spread[];
  customSpreads: Spread[];
  
  // Settings
  settings: UserSettings;
}

export interface TarotActions {
  // Deck actions
  shuffleDeck: () => void;
  resetDeck: () => void;
  
  // Reading actions
  startReading: (spread: Spread, question?: string) => void;
  drawCard: (positionIndex: number) => DrawnCard | null;
  completeReading: (notes?: string) => void;
  cancelReading: () => void;
  
  // Journal actions
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateJournalEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
  
  // Spread actions
  addCustomSpread: (spread: Omit<Spread, 'id' | 'createdAt' | 'updatedAt' | 'isDefault'>) => void;
  updateCustomSpread: (id: string, updates: Partial<Spread>) => void;
  deleteCustomSpread: (id: string) => void;
  
  // Settings actions
  updateSettings: (settings: Partial<UserSettings>) => void;
  
  // Persistence
  loadFromStorage: () => void;
  saveToStorage: () => void;
}

export type TarotStore = TarotState & TarotActions;

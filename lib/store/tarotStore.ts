import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  TarotCard, 
  DrawnCard, 
  Spread, 
  Reading, 
  JournalEntry, 
  UserSettings,
  ShuffleStyle,
  RenderMode 
} from '@/types';
import { tarotDeck } from '@/lib/data/deck';
import { defaultSpreads } from '@/lib/data/spreads';

interface TarotState {
  // Deck
  deck: TarotCard[];
  shuffledDeck: TarotCard[];
  
  // Current Reading
  currentReading: Reading | null;
  selectedSpread: Spread | null;
  drawnCards: DrawnCard[];
  isShuffling: boolean;
  isReading: boolean;
  currentQuestion: string;
  
  // History
  readings: Reading[];
  
  // Journal
  journalEntries: JournalEntry[];
  
  // Spreads
  customSpreads: Spread[];
  
  // Settings
  settings: UserSettings;
}

interface TarotActions {
  // Deck actions
  shuffleDeck: () => void;
  resetDeck: () => void;
  setShuffling: (isShuffling: boolean) => void;
  
  // Reading actions
  selectSpread: (spread: Spread) => void;
  setQuestion: (question: string) => void;
  startReading: () => void;
  drawCard: (positionIndex: number) => DrawnCard | null;
  revealCard: (positionIndex: number) => void;
  completeReading: (notes?: string) => void;
  cancelReading: () => void;
  
  // History actions
  deleteReading: (id: string) => void;
  
  // Journal actions
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt' | 'userId'>) => void;
  updateJournalEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
  
  // Spread actions
  addCustomSpread: (spread: Omit<Spread, 'id' | 'createdAt' | 'updatedAt' | 'isDefault' | 'userId'>) => void;
  updateCustomSpread: (id: string, updates: Partial<Spread>) => void;
  deleteCustomSpread: (id: string) => void;
  
  // Settings actions
  updateSettings: (settings: Partial<UserSettings>) => void;
  setShuffleStyle: (style: ShuffleStyle) => void;
  toggleReversed: () => void;
  setRenderMode: (mode: RenderMode) => void;
}

type TarotStore = TarotState & TarotActions;

// Fisher-Yates shuffle algorithm
const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Generate unique ID
const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

const defaultSettings: UserSettings = {
  shuffleStyle: 'swirl',
  allowReversed: true,
  renderMode: '3d',
};

export const useTarotStore = create<TarotStore>()(
  persist(
    (set, get) => ({
      // Initial state
      deck: tarotDeck,
      shuffledDeck: [...tarotDeck],
      currentReading: null,
      selectedSpread: null,
      drawnCards: [],
      isShuffling: false,
      isReading: false,
      currentQuestion: '',
      readings: [],
      journalEntries: [],
      customSpreads: [],
      settings: defaultSettings,

      // Deck actions
      shuffleDeck: () => {
        set({ shuffledDeck: shuffleArray(get().deck) });
      },

      resetDeck: () => {
        set({ shuffledDeck: [...get().deck] });
      },

      setShuffling: (isShuffling: boolean) => {
        set({ isShuffling });
      },

      // Reading actions
      selectSpread: (spread: Spread) => {
        set({ selectedSpread: spread });
      },

      setQuestion: (question: string) => {
        set({ currentQuestion: question });
      },

      startReading: () => {
        const { selectedSpread, currentQuestion } = get();
        if (!selectedSpread) return;

        // Shuffle before starting
        const shuffledDeck = shuffleArray(get().deck);

        set({
          isReading: true,
          drawnCards: [],
          shuffledDeck,
          currentReading: {
            id: generateId(),
            spreadId: selectedSpread.id,
            spreadName: selectedSpread.name,
            cards: [],
            question: currentQuestion || undefined,
            createdAt: new Date().toISOString(),
          },
        });
      },

      drawCard: (positionIndex: number) => {
        const { shuffledDeck, selectedSpread, drawnCards, settings } = get();
        
        if (!selectedSpread || positionIndex >= selectedSpread.positions.length) {
          return null;
        }

        // Check if position already has a card
        if (drawnCards.some(dc => dc.position === positionIndex)) {
          return null;
        }

        // Draw from top of shuffled deck
        const cardIndex = drawnCards.length;
        if (cardIndex >= shuffledDeck.length) {
          return null;
        }

        const card = shuffledDeck[cardIndex];
        const isReversed = settings.allowReversed && Math.random() < 0.5;
        const position = selectedSpread.positions[positionIndex];

        const drawnCard: DrawnCard = {
          card,
          isReversed,
          position: positionIndex,
          positionName: position.name,
        };

        set({
          drawnCards: [...drawnCards, drawnCard],
        });

        return drawnCard;
      },

      revealCard: (positionIndex: number) => {
        // This can be used to trigger reveal animation state if needed
        const { drawnCards } = get();
        const card = drawnCards.find(dc => dc.position === positionIndex);
        if (card) {
          // Card is already drawn, animation logic handled in component
        }
      },

      completeReading: (notes?: string) => {
        const { currentReading, drawnCards, readings } = get();
        
        if (!currentReading) return;

        const completedReading: Reading = {
          ...currentReading,
          cards: drawnCards,
          notes,
        };

        set({
          readings: [completedReading, ...readings],
          currentReading: null,
          isReading: false,
          drawnCards: [],
          selectedSpread: null,
          currentQuestion: '',
        });
      },

      cancelReading: () => {
        set({
          currentReading: null,
          isReading: false,
          drawnCards: [],
          selectedSpread: null,
          currentQuestion: '',
        });
      },

      // History actions
      deleteReading: (id: string) => {
        set({
          readings: get().readings.filter(r => r.id !== id),
        });
      },

      // Journal actions
      addJournalEntry: (entry) => {
        const newEntry: JournalEntry = {
          ...entry,
          id: generateId(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set({
          journalEntries: [newEntry, ...get().journalEntries],
        });
      },

      updateJournalEntry: (id: string, updates: Partial<JournalEntry>) => {
        set({
          journalEntries: get().journalEntries.map(entry =>
            entry.id === id
              ? { ...entry, ...updates, updatedAt: new Date().toISOString() }
              : entry
          ),
        });
      },

      deleteJournalEntry: (id: string) => {
        set({
          journalEntries: get().journalEntries.filter(e => e.id !== id),
        });
      },

      // Spread actions
      addCustomSpread: (spread) => {
        const newSpread: Spread = {
          ...spread,
          id: generateId(),
          isDefault: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set({
          customSpreads: [...get().customSpreads, newSpread],
        });
      },

      updateCustomSpread: (id: string, updates: Partial<Spread>) => {
        set({
          customSpreads: get().customSpreads.map(spread =>
            spread.id === id
              ? { ...spread, ...updates, updatedAt: new Date().toISOString() }
              : spread
          ),
        });
      },

      deleteCustomSpread: (id: string) => {
        set({
          customSpreads: get().customSpreads.filter(s => s.id !== id),
        });
      },

      // Settings actions
      updateSettings: (newSettings: Partial<UserSettings>) => {
        set({
          settings: { ...get().settings, ...newSettings },
        });
      },

      setShuffleStyle: (style: ShuffleStyle) => {
        set({
          settings: { ...get().settings, shuffleStyle: style },
        });
      },

      toggleReversed: () => {
        set({
          settings: { ...get().settings, allowReversed: !get().settings.allowReversed },
        });
      },

      setRenderMode: (mode: RenderMode) => {
        set({
          settings: { ...get().settings, renderMode: mode },
        });
      },
    }),
    {
      name: 'tarot-storage',
      partialize: (state) => ({
        readings: state.readings,
        journalEntries: state.journalEntries,
        customSpreads: state.customSpreads,
        settings: state.settings,
      }),
    }
  )
);

// Selector hooks for common patterns
export const useSettings = () => useTarotStore((state) => state.settings);
export const useReadings = () => useTarotStore((state) => state.readings);
export const useJournalEntries = () => useTarotStore((state) => state.journalEntries);
export const useAllSpreads = () => {
  const customSpreads = useTarotStore((state) => state.customSpreads);
  return [...defaultSpreads, ...customSpreads];
};
export const useCurrentReading = () => ({
  reading: useTarotStore((state) => state.currentReading),
  spread: useTarotStore((state) => state.selectedSpread),
  drawnCards: useTarotStore((state) => state.drawnCards),
  isReading: useTarotStore((state) => state.isReading),
  isShuffling: useTarotStore((state) => state.isShuffling),
});

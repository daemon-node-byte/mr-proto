import { Reading, JournalEntry, Spread, UserSettings } from '@/types';

const STORAGE_KEYS = {
  READINGS: 'tarot-readings',
  JOURNAL: 'tarot-journal',
  SPREADS: 'tarot-custom-spreads',
  SETTINGS: 'tarot-settings',
} as const;

// Default user ID for single-user mode (will be replaced with auth later)
const DEFAULT_USER_ID = 'local-user';

export interface IStorageService {
  // Readings
  saveReading(reading: Reading): void;
  getReadings(): Reading[];
  getReadingById(id: string): Reading | undefined;
  deleteReading(id: string): void;

  // Journal
  saveJournalEntry(entry: JournalEntry): void;
  getJournalEntries(): JournalEntry[];
  getJournalEntryById(id: string): JournalEntry | undefined;
  updateJournalEntry(id: string, updates: Partial<JournalEntry>): void;
  deleteJournalEntry(id: string): void;

  // Spreads
  saveCustomSpread(spread: Spread): void;
  getCustomSpreads(): Spread[];
  updateCustomSpread(id: string, updates: Partial<Spread>): void;
  deleteCustomSpread(id: string): void;

  // Settings
  saveSettings(settings: UserSettings): void;
  getSettings(): UserSettings;
}

class LocalStorageService implements IStorageService {
  private userId: string;

  constructor(userId: string = DEFAULT_USER_ID) {
    this.userId = userId;
  }

  private getItem<T>(key: string, defaultValue: T): T {
    if (typeof window === 'undefined') return defaultValue;
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private setItem<T>(key: string, value: T): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  // Readings
  saveReading(reading: Reading): void {
    const readings = this.getReadings();
    const readingWithUser = { ...reading, userId: this.userId };
    readings.push(readingWithUser);
    this.setItem(STORAGE_KEYS.READINGS, readings);
  }

  getReadings(): Reading[] {
    const readings = this.getItem<Reading[]>(STORAGE_KEYS.READINGS, []);
    return readings.filter(r => r.userId === this.userId || !r.userId);
  }

  getReadingById(id: string): Reading | undefined {
    return this.getReadings().find(r => r.id === id);
  }

  deleteReading(id: string): void {
    const readings = this.getItem<Reading[]>(STORAGE_KEYS.READINGS, []);
    const filtered = readings.filter(r => r.id !== id);
    this.setItem(STORAGE_KEYS.READINGS, filtered);
  }

  // Journal
  saveJournalEntry(entry: JournalEntry): void {
    const entries = this.getJournalEntries();
    const entryWithUser = { ...entry, userId: this.userId };
    entries.push(entryWithUser);
    this.setItem(STORAGE_KEYS.JOURNAL, entries);
  }

  getJournalEntries(): JournalEntry[] {
    const entries = this.getItem<JournalEntry[]>(STORAGE_KEYS.JOURNAL, []);
    return entries.filter(e => e.userId === this.userId || !e.userId);
  }

  getJournalEntryById(id: string): JournalEntry | undefined {
    return this.getJournalEntries().find(e => e.id === id);
  }

  updateJournalEntry(id: string, updates: Partial<JournalEntry>): void {
    const entries = this.getItem<JournalEntry[]>(STORAGE_KEYS.JOURNAL, []);
    const index = entries.findIndex(e => e.id === id);
    if (index !== -1) {
      entries[index] = { 
        ...entries[index], 
        ...updates, 
        updatedAt: new Date().toISOString() 
      };
      this.setItem(STORAGE_KEYS.JOURNAL, entries);
    }
  }

  deleteJournalEntry(id: string): void {
    const entries = this.getItem<JournalEntry[]>(STORAGE_KEYS.JOURNAL, []);
    const filtered = entries.filter(e => e.id !== id);
    this.setItem(STORAGE_KEYS.JOURNAL, filtered);
  }

  // Spreads
  saveCustomSpread(spread: Spread): void {
    const spreads = this.getCustomSpreads();
    const spreadWithUser = { ...spread, userId: this.userId, isDefault: false };
    spreads.push(spreadWithUser);
    this.setItem(STORAGE_KEYS.SPREADS, spreads);
  }

  getCustomSpreads(): Spread[] {
    const spreads = this.getItem<Spread[]>(STORAGE_KEYS.SPREADS, []);
    return spreads.filter(s => s.userId === this.userId || !s.userId);
  }

  updateCustomSpread(id: string, updates: Partial<Spread>): void {
    const spreads = this.getItem<Spread[]>(STORAGE_KEYS.SPREADS, []);
    const index = spreads.findIndex(s => s.id === id);
    if (index !== -1) {
      spreads[index] = { 
        ...spreads[index], 
        ...updates, 
        updatedAt: new Date().toISOString() 
      };
      this.setItem(STORAGE_KEYS.SPREADS, spreads);
    }
  }

  deleteCustomSpread(id: string): void {
    const spreads = this.getItem<Spread[]>(STORAGE_KEYS.SPREADS, []);
    const filtered = spreads.filter(s => s.id !== id);
    this.setItem(STORAGE_KEYS.SPREADS, filtered);
  }

  // Settings
  saveSettings(settings: UserSettings): void {
    const settingsWithUser = { ...settings, userId: this.userId };
    this.setItem(STORAGE_KEYS.SETTINGS, settingsWithUser);
  }

  getSettings(): UserSettings {
    const defaultSettings: UserSettings = {
      shuffleStyle: 'swirl',
      allowReversed: true,
      renderMode: '3d',
      userId: this.userId,
    };
    return this.getItem<UserSettings>(STORAGE_KEYS.SETTINGS, defaultSettings);
  }
}

// Singleton instance
export const storageService: IStorageService = new LocalStorageService();

// Factory for creating service with different user ID (for future multi-user)
export const createStorageService = (userId: string): IStorageService => {
  return new LocalStorageService(userId);
};

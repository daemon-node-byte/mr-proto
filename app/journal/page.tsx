'use client';

import { useState, useMemo } from 'react';
import { useTarotStore, useReadings, useJournalEntries } from '@/lib/store/tarotStore';
import { Reading, JournalEntry } from '@/types';
import { 
  BookOpen, 
  Calendar, 
  ChevronDown, 
  ChevronUp, 
  Edit2, 
  Trash2, 
  Search,
  Sparkles,
  X,
  Save
} from 'lucide-react';

export default function JournalPage() {
  const readings = useReadings();
  const journalEntries = useJournalEntries();
  const deleteReading = useTarotStore((s) => s.deleteReading);
  const addJournalEntry = useTarotStore((s) => s.addJournalEntry);
  const updateJournalEntry = useTarotStore((s) => s.updateJournalEntry);
  const deleteJournalEntry = useTarotStore((s) => s.deleteJournalEntry);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedReading, setExpandedReading] = useState<string | null>(null);
  const [editingEntry, setEditingEntry] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  // Filter readings based on search
  const filteredReadings = useMemo(() => {
    if (!searchQuery.trim()) return readings;
    
    const query = searchQuery.toLowerCase();
    return readings.filter(reading => 
      reading.spreadName.toLowerCase().includes(query) ||
      reading.question?.toLowerCase().includes(query) ||
      reading.notes?.toLowerCase().includes(query) ||
      reading.cards.some(card => card.card.name.toLowerCase().includes(query))
    );
  }, [readings, searchQuery]);

  // Group readings by date
  const groupedReadings = useMemo(() => {
    const groups: Record<string, Reading[]> = {};
    
    filteredReadings.forEach(reading => {
      const date = new Date(reading.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      if (!groups[date]) groups[date] = [];
      groups[date].push(reading);
    });
    
    return groups;
  }, [filteredReadings]);

  const handleToggleExpand = (readingId: string) => {
    setExpandedReading(expandedReading === readingId ? null : readingId);
  };

  const handleEditNotes = (reading: Reading) => {
    setEditingEntry(reading.id);
    setEditContent(reading.notes || '');
  };

  const handleSaveNotes = (readingId: string) => {
    // Find existing journal entry for this reading or create one
    const existingEntry = journalEntries.find(e => e.readingId === readingId);
    
    if (existingEntry) {
      updateJournalEntry(existingEntry.id, { content: editContent });
    } else {
      addJournalEntry({
        readingId,
        title: 'Reading Notes',
        content: editContent,
      });
    }
    
    setEditingEntry(null);
    setEditContent('');
  };

  const handleDeleteReading = (readingId: string) => {
    if (confirm('Are you sure you want to delete this reading?')) {
      deleteReading(readingId);
      // Also delete associated journal entries
      const associatedEntries = journalEntries.filter(e => e.readingId === readingId);
      associatedEntries.forEach(entry => deleteJournalEntry(entry.id));
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  if (readings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mb-6">
          <BookOpen className="h-10 w-10 text-purple-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Your Journal is Empty</h1>
        <p className="text-gray-400 text-center max-w-md mb-6">
          Complete your first tarot reading to start building your spiritual journal.
          Each reading will be saved here for reflection.
        </p>
        <a
          href="/reading"
          className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 transition-colors"
        >
          <Sparkles className="h-4 w-4" />
          Start a Reading
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Reading Journal</h1>
        <p className="text-gray-400">
          {readings.length} reading{readings.length !== 1 ? 's' : ''} saved
        </p>
      </div>

      {/* Search */}
      <div className="max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search readings, cards, or notes..."
            className="w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Readings by Date */}
      <div className="space-y-8">
        {Object.entries(groupedReadings).map(([date, dateReadings]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-4">
              <Calendar className="h-4 w-4 text-purple-400" />
              <h2 className="text-sm font-medium text-gray-400">{date}</h2>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            <div className="space-y-4">
              {dateReadings.map((reading) => {
                const isExpanded = expandedReading === reading.id;
                const isEditing = editingEntry === reading.id;
                const journalEntry = journalEntries.find(e => e.readingId === reading.id);

                return (
                  <div
                    key={reading.id}
                    className="rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
                  >
                    {/* Header */}
                    <button
                      onClick={() => handleToggleExpand(reading.id)}
                      className="w-full flex items-center justify-between p-4 text-left hover:bg-white/5 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                          <Sparkles className="h-5 w-5 text-purple-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{reading.spreadName}</h3>
                          <p className="text-sm text-gray-500">{formatTime(reading.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-gray-500">
                          {reading.cards.length} cards
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-5 w-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-gray-400" />
                        )}
                      </div>
                    </button>

                    {/* Expanded Content */}
                    {isExpanded && (
                      <div className="border-t border-white/10 p-4 space-y-4">
                        {/* Question */}
                        {reading.question && (
                          <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Question</p>
                            <p className="text-gray-300 italic">"{reading.question}"</p>
                          </div>
                        )}

                        {/* Cards */}
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Cards Drawn</p>
                          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {reading.cards
                              .sort((a, b) => a.position - b.position)
                              .map((drawnCard) => (
                                <div
                                  key={drawnCard.position}
                                  className="flex items-center gap-3 rounded-lg bg-black/30 p-3"
                                >
                                  <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center text-xs text-purple-400 font-medium">
                                    {drawnCard.position + 1}
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="text-sm text-white truncate">
                                      {drawnCard.card.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      {drawnCard.positionName}
                                      {drawnCard.isReversed && (
                                        <span className="text-red-400 ml-1">(Rev)</span>
                                      )}
                                    </p>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>

                        {/* Notes */}
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Notes</p>
                            {!isEditing && (
                              <button
                                onClick={() => handleEditNotes(reading)}
                                className="text-xs text-purple-400 hover:text-purple-300 flex items-center gap-1"
                              >
                                <Edit2 className="h-3 w-3" />
                                Edit
                              </button>
                            )}
                          </div>
                          
                          {isEditing ? (
                            <div className="space-y-2">
                              <textarea
                                value={editContent}
                                onChange={(e) => setEditContent(e.target.value)}
                                rows={3}
                                className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                                placeholder="Add your reflections..."
                              />
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleSaveNotes(reading.id)}
                                  className="flex items-center gap-1 rounded bg-purple-600 px-3 py-1 text-xs text-white hover:bg-purple-500"
                                >
                                  <Save className="h-3 w-3" />
                                  Save
                                </button>
                                <button
                                  onClick={() => setEditingEntry(null)}
                                  className="rounded border border-white/10 px-3 py-1 text-xs text-gray-400 hover:text-white"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <p className="text-sm text-gray-400">
                              {reading.notes || journalEntry?.content || 'No notes added yet'}
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex justify-end pt-2 border-t border-white/10">
                          <button
                            onClick={() => handleDeleteReading(reading.id)}
                            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-3 w-3" />
                            Delete Reading
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {filteredReadings.length === 0 && searchQuery && (
        <div className="text-center py-12">
          <p className="text-gray-400">No readings match your search</p>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useTarotStore, useAllSpreads, useCurrentReading } from '@/lib/store/tarotStore';
import { Spread, DrawnCard } from '@/types';
import { ChevronRight, RotateCcw, Save, Sparkles, HelpCircle } from 'lucide-react';

// Dynamically import 3D components to avoid SSR issues
const TarotScene = dynamic(
  () => import('@/components/3d/TarotScene').then((mod) => mod.TarotScene),
  { ssr: false, loading: () => <SceneLoadingPlaceholder /> }
);

const ReadingTable = dynamic(
  () => import('@/components/3d/TarotScene').then((mod) => mod.ReadingTable),
  { ssr: false }
);

const TarotCard3D = dynamic(
  () => import('@/components/3d/TarotCard3D').then((mod) => mod.TarotCard3D),
  { ssr: false }
);

const FlyingCard = dynamic(
  () => import('@/components/3d/TarotCard3D').then((mod) => mod.FlyingCard),
  { ssr: false }
);

const ClickableDeck = dynamic(
  () => import('@/components/3d/TarotCard3D').then((mod) => mod.ClickableDeck),
  { ssr: false }
);

const ShuffleAnimation = dynamic(
  () => import('@/components/3d/ShuffleAnimations').then((mod) => mod.ShuffleAnimation),
  { ssr: false }
);

function SceneLoadingPlaceholder() {
  return (
    <div className="w-full h-[500px] flex items-center justify-center bg-black/20 rounded-2xl">
      <div className="text-purple-400 animate-pulse flex items-center gap-2">
        <Sparkles className="h-6 w-6" />
        Loading mystical realm...
      </div>
    </div>
  );
}

type ReadingPhase = 'select-spread' | 'question' | 'shuffling' | 'drawing' | 'reading' | 'complete';

// Helper to calculate card position from spread percentage coordinates
const getCardPosition = (x: number, y: number): [number, number, number] => {
  const scaleX = 5;
  const scaleZ = 3;
  const offsetX = 0.5;
  return [
    ((x - 50) / 50) * scaleX + offsetX,
    0.05,
    ((y - 50) / 50) * scaleZ,
  ];
};

export default function ReadingPage() {
  const [phase, setPhase] = useState<ReadingPhase>('select-spread');
  const [question, setQuestion] = useState('');
  const [notes, setNotes] = useState('');
  const [flyingCardIndex, setFlyingCardIndex] = useState<number | null>(null);
  const [landedCards, setLandedCards] = useState<Set<number>>(new Set());
  
  const spreads = useAllSpreads();
  const { drawnCards, spread } = useCurrentReading();
  const settings = useTarotStore((s) => s.settings);
  const selectSpread = useTarotStore((s) => s.selectSpread);
  const setStoreQuestion = useTarotStore((s) => s.setQuestion);
  const startReading = useTarotStore((s) => s.startReading);
  const setShuffling = useTarotStore((s) => s.setShuffling);
  const drawCard = useTarotStore((s) => s.drawCard);
  const completeReading = useTarotStore((s) => s.completeReading);
  const cancelReading = useTarotStore((s) => s.cancelReading);

  // Current position to draw (sequential order)
  const nextPositionToDraw = drawnCards.length;

  // Calculate camera position and target based on current state
  const getCameraSettings = (): { position: [number, number, number]; target: [number, number, number] } => {
    // Default overview position - looking down at the table
    const defaultPosition: [number, number, number] = [0, 6, 5];
    const defaultTarget: [number, number, number] = [0, 0, 0];

    // When a card is flying, move camera to follow it to its destination
    if (flyingCardIndex !== null && spread) {
      const targetPos = spread.positions[flyingCardIndex];
      if (targetPos) {
        const cardPos = getCardPosition(targetPos.x, targetPos.y);
        // Position camera above and slightly behind the card position
        return {
          position: [cardPos[0], 3, cardPos[2] + 3],
          target: [cardPos[0], 0, cardPos[2]],
        };
      }
    }

    return { position: defaultPosition, target: defaultTarget };
  };

  const { position: cameraPosition, target: cameraTarget } = getCameraSettings();

  const handleSelectSpread = (selectedSpread: Spread) => {
    selectSpread(selectedSpread);
    setPhase('question');
  };

  const handleStartReading = () => {
    setStoreQuestion(question);
    setShuffling(true);
    setPhase('shuffling');
  };

  const handleShuffleComplete = () => {
    setShuffling(false);
    startReading();
    setPhase('drawing');
  };

  // Draw next card when clicking the deck
  const handleDeckClick = () => {
    if (!spread || flyingCardIndex !== null) return;
    
    const positionIndex = nextPositionToDraw;
    if (positionIndex >= spread.positions.length) return;
    
    // Draw the card and start flying animation
    drawCard(positionIndex);
    setFlyingCardIndex(positionIndex);
  };

  // Called when flying card animation completes
  const handleCardLanded = (positionIndex: number) => {
    setLandedCards(prev => new Set([...prev, positionIndex]));
    setFlyingCardIndex(null);
    
    // Check if all cards are drawn
    if (spread && positionIndex >= spread.positions.length - 1) {
      setTimeout(() => setPhase('reading'), 500);
    }
  };

  const handleComplete = () => {
    completeReading(notes || undefined);
    setPhase('complete');
  };

  const handleNewReading = () => {
    cancelReading();
    setQuestion('');
    setNotes('');
    setFlyingCardIndex(null);
    setLandedCards(new Set());
    setPhase('select-spread');
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-2">Tarot Reading</h1>
        <p className="text-gray-400">
          {phase === 'select-spread' && 'Choose a spread to begin your reading'}
          {phase === 'question' && 'Focus on your question or intention'}
          {phase === 'shuffling' && 'The cards are being shuffled...'}
          {phase === 'drawing' && 'Click the deck to draw your next card'}
          {phase === 'reading' && 'Review your reading'}
          {phase === 'complete' && 'Your reading has been saved'}
        </p>
      </div>

      {phase === 'select-spread' && (
        <SpreadSelector spreads={spreads} onSelect={handleSelectSpread} />
      )}

      {phase === 'question' && spread && (
        <QuestionPhase
          spread={spread}
          question={question}
          onQuestionChange={setQuestion}
          onStart={handleStartReading}
          onBack={() => setPhase('select-spread')}
        />
      )}

      {(phase === 'shuffling' || phase === 'drawing' || phase === 'reading') && spread && (
        <div className="space-y-6">
          {/* 3D Scene */}
          <div className="h-[500px] rounded-2xl overflow-hidden border border-white/10 bg-black/30">
            <TarotScene 
              enableOrbit={phase !== 'shuffling'} 
              cameraPosition={cameraPosition}
              cameraTarget={cameraTarget}
            >
              <ReadingTable>
                {phase === 'shuffling' ? (
                  <ShuffleAnimation
                    style={settings.shuffleStyle}
                    isShuffling={true}
                    onComplete={handleShuffleComplete}
                  />
                ) : (
                  <SpreadLayoutWithDeck
                    spread={spread}
                    drawnCards={drawnCards}
                    landedCards={landedCards}
                    flyingCardIndex={flyingCardIndex}
                    onDeckClick={handleDeckClick}
                    onCardLanded={handleCardLanded}
                    isDrawingPhase={phase === 'drawing'}
                  />
                )}
              </ReadingTable>
            </TarotScene>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4">
            {phase === 'drawing' && (
              <div className="text-center">
                <p className="text-gray-400">
                  Cards drawn: {drawnCards.length} / {spread.positions.length}
                </p>
                {drawnCards.length < spread.positions.length && (
                  <p className="text-purple-400 text-sm mt-1">
                    Click the deck to draw: {spread.positions[drawnCards.length]?.name}
                  </p>
                )}
              </div>
            )}
            {phase === 'reading' && (
              <button
                onClick={() => setPhase('complete')}
                className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 transition-colors"
              >
                View Full Reading
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      )}

      {phase === 'complete' && spread && (
        <ReadingComplete
          spread={spread}
          drawnCards={drawnCards}
          question={question}
          notes={notes}
          onNotesChange={setNotes}
          onSave={handleComplete}
          onNewReading={handleNewReading}
        />
      )}
    </div>
  );
}

// Spread Selection Component
function SpreadSelector({
  spreads,
  onSelect,
}: {
  spreads: Spread[];
  onSelect: (spread: Spread) => void;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {spreads.map((spread) => (
        <button
          key={spread.id}
          onClick={() => onSelect(spread)}
          className="group text-left rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-purple-500/50 hover:bg-white/10"
        >
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors">
            {spread.name}
          </h3>
          <p className="text-sm text-gray-400 mb-4">{spread.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">
              {spread.positions.length} card{spread.positions.length !== 1 ? 's' : ''}
            </span>
            {spread.isDefault && (
              <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-1 rounded-full">
                Default
              </span>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

// Question Input Phase
function QuestionPhase({
  spread,
  question,
  onQuestionChange,
  onStart,
  onBack,
}: {
  spread: Spread;
  question: string;
  onQuestionChange: (q: string) => void;
  onStart: () => void;
  onBack: () => void;
}) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="p-3 rounded-xl bg-purple-500/20">
            <Sparkles className="h-6 w-6 text-purple-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">{spread.name}</h2>
            <p className="text-gray-400">{spread.description}</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-300 mb-2 block">
              Your question or intention (optional)
            </span>
            <textarea
              value={question}
              onChange={(e) => onQuestionChange(e.target.value)}
              placeholder="What guidance are you seeking today?"
              rows={3}
              className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </label>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <HelpCircle className="h-4 w-4" />
            <span>Focus on your question as the cards shuffle</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          Choose Different Spread
        </button>
        <button
          onClick={onStart}
          className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 transition-colors"
        >
          Shuffle & Begin
          <Sparkles className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// Spread Layout with Deck on the side
function SpreadLayoutWithDeck({
  spread,
  drawnCards,
  landedCards,
  flyingCardIndex,
  onDeckClick,
  onCardLanded,
  isDrawingPhase,
}: {
  spread: Spread;
  drawnCards: DrawnCard[];
  landedCards: Set<number>;
  flyingCardIndex: number | null;
  onDeckClick: () => void;
  onCardLanded: (index: number) => void;
  isDrawingPhase: boolean;
}) {
  // Deck position (to the LEFT of the spread area, standing upright)
  const deckPosition: [number, number, number] = [-4.5, 1, 0];

  // Find the currently flying card
  const flyingCard = flyingCardIndex !== null 
    ? drawnCards.find(dc => dc.position === flyingCardIndex) 
    : null;
  const flyingPosition = flyingCardIndex !== null 
    ? spread.positions[flyingCardIndex] 
    : null;

  return (
    <group>
      {/* Clickable Deck - standing upright on the left */}
      <ClickableDeck
        position={deckPosition}
        onClick={onDeckClick}
        cardsRemaining={spread.positions.length - drawnCards.length}
        disabled={!isDrawingPhase || flyingCardIndex !== null || drawnCards.length >= spread.positions.length}
      />
      
      {/* Position placeholders and landed cards */}
      {spread.positions.map((position, index) => {
        const drawnCard = drawnCards.find(dc => dc.position === index);
        const hasLanded = landedCards.has(index);
        const pos3D = getCardPosition(position.x, position.y);
        const isCurrentlyFlying = flyingCardIndex === index;

        // Card rotation: lay flat on table (-90deg X), then apply spread rotation on Z (rotates card on table surface)
        const spreadRotationRad = position.rotation ? (position.rotation * Math.PI) / 180 : 0;
        const cardRotation: [number, number, number] = [
          -Math.PI / 2, // Lay flat on table
          0,
          spreadRotationRad, // Rotate on the table surface (Z when flat)
        ];

        // Show the card if it has landed
        if (drawnCard && hasLanded && !isCurrentlyFlying) {
          return (
            <TarotCard3D
              key={position.id}
              card={drawnCard.card}
              isReversed={drawnCard.isReversed}
              isFlipped={true}
              position={pos3D}
              rotation={cardRotation}
              scale={0.6}
            />
          );
        }

        // Show placeholder for positions not yet filled (flat on table)
        if (!drawnCard || !hasLanded) {
          const isNextToDraw = index === drawnCards.length;
          return (
            <group key={position.id} position={pos3D} rotation={[-Math.PI / 2, 0, 0]}>
              {/* Card-shaped outline */}
              <mesh>
                <planeGeometry args={[0.72, 1.2]} />
                <meshBasicMaterial
                  color={isNextToDraw ? "#a855f7" : "#4c1d95"}
                  opacity={isNextToDraw ? 0.6 : 0.3}
                  transparent
                />
              </mesh>
              {/* Glow effect for next position */}
              {isNextToDraw && (
                <pointLight
                  position={[0, 0.5, 0]}
                  intensity={0.5}
                  color="#a855f7"
                  distance={2}
                />
              )}
            </group>
          );
        }

        return null;
      })}

      {/* Flying card animation */}
      {flyingCard && flyingPosition && (
        <FlyingCard
          key={`flying-${flyingCardIndex}`}
          card={flyingCard.card}
          isReversed={flyingCard.isReversed}
          startPosition={deckPosition}
          endPosition={getCardPosition(flyingPosition.x, flyingPosition.y)}
          endRotation={[
            -Math.PI / 2, // Lay flat at end
            0,
            flyingPosition.rotation ? (flyingPosition.rotation * Math.PI) / 180 : 0, // Rotate on table surface
          ]}
          scale={0.6}
          onAnimationComplete={() => onCardLanded(flyingCardIndex!)}
        />
      )}
    </group>
  );
}

// Complete Reading View
function ReadingComplete({
  spread,
  drawnCards,
  question,
  notes,
  onNotesChange,
  onSave,
  onNewReading,
}: {
  spread: Spread;
  drawnCards: DrawnCard[];
  question: string;
  notes: string;
  onNotesChange: (notes: string) => void;
  onSave: () => void;
  onNewReading: () => void;
}) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave();
    setSaved(true);
  };

  return (
    <div className="space-y-8">
      {/* Question */}
      {question && (
        <div className="text-center">
          <p className="text-gray-400 text-sm mb-1">Your question</p>
          <p className="text-xl text-white italic">&ldquo;{question}&rdquo;</p>
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {drawnCards
          .sort((a, b) => a.position - b.position)
          .map((drawnCard) => {
            const position = spread.positions[drawnCard.position];
            return (
              <div
                key={drawnCard.position}
                className="rounded-2xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm text-purple-400">{position?.name}</p>
                    <h3 className="text-lg font-semibold text-white">
                      {drawnCard.card.name}
                      {drawnCard.isReversed && (
                        <span className="ml-2 text-sm text-red-400">(Reversed)</span>
                      )}
                    </h3>
                  </div>
                  <span className="text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
                    {drawnCard.card.arcana === 'major' ? 'Major' : drawnCard.card.suit}
                  </span>
                </div>
                
                <p className="text-sm text-gray-400 mb-4">{drawnCard.card.description}</p>
                
                <div className="space-y-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wide">
                    {drawnCard.isReversed ? 'Reversed Meaning' : 'Upright Meaning'}
                  </p>
                  <ul className="text-sm text-gray-300 space-y-1">
                    {(drawnCard.isReversed
                      ? drawnCard.card.meanings.reversed
                      : drawnCard.card.meanings.upright
                    )
                      .slice(0, 3)
                      .map((meaning, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-purple-400" />
                          {meaning}
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            );
          })}
      </div>

      {/* Notes */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <label className="block">
          <span className="text-sm font-medium text-gray-300 mb-2 block">
            Your reflections and notes
          </span>
          <textarea
            value={notes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Write your thoughts about this reading..."
            rows={4}
            disabled={saved}
            className="w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 disabled:opacity-50"
          />
        </label>
      </div>

      {/* Actions */}
      <div className="flex justify-center gap-4">
        {!saved ? (
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white hover:bg-purple-500 transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Reading
          </button>
        ) : (
          <div className="text-green-400 flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Reading saved to your journal
          </div>
        )}
        <button
          onClick={onNewReading}
          className="flex items-center gap-2 rounded-lg border border-white/10 px-6 py-3 text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          New Reading
        </button>
      </div>
    </div>
  );
}

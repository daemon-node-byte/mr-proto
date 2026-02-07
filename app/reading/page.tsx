'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { useTarotStore, useAllSpreads, useCurrentReading } from '@/lib/store/tarotStore';
import { Spread, DrawnCard } from '@/types';
import { ChevronRight, Sparkles } from 'lucide-react';
import { SpreadSelector, QuestionPhase, ReadingComplete } from '@/components/reading';
import { Reading2D } from '@/components/2d';
import { getCardPosition, getCardRotation, DECK_POSITION } from '@/lib/utils/cardUtils';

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

const PHASE_DESCRIPTIONS: Record<ReadingPhase, string> = {
  'select-spread': 'Choose a spread to begin your reading',
  'question': 'Focus on your question or intention',
  'shuffling': 'The cards are being shuffled...',
  'drawing': 'Click the deck to draw your next card',
  'reading': 'Review your reading',
  'complete': 'Your reading has been saved',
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

  // Calculate camera position based on flying card
  const getCameraSettings = () => {
    const defaultPosition: [number, number, number] = [0, 6, 5];
    const defaultTarget: [number, number, number] = [0, 0, 0];

    if (flyingCardIndex !== null && spread) {
      const targetPos = spread.positions[flyingCardIndex];
      if (targetPos) {
        const cardPos = getCardPosition(targetPos.x, targetPos.y);
        return {
          position: [cardPos[0], 3, cardPos[2] + 3] as [number, number, number],
          target: [cardPos[0], 0, cardPos[2]] as [number, number, number],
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

  const handleDeckClick = () => {
    if (!spread || flyingCardIndex !== null) return;
    
    const positionIndex = drawnCards.length;
    if (positionIndex >= spread.positions.length) return;
    
    drawCard(positionIndex);
    setFlyingCardIndex(positionIndex);
  };

  const handleCardLanded = (positionIndex: number) => {
    setLandedCards(prev => new Set([...prev, positionIndex]));
    setFlyingCardIndex(null);
    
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
        <p className="text-gray-400">{PHASE_DESCRIPTIONS[phase]}</p>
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
          {settings.renderMode === '3d' ? (
            /* 3D Rendering Mode */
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
          ) : (
            /* 2D Rendering Mode */
            <div className="border border-white/10 rounded-2xl overflow-hidden">
              <Reading2D
                spread={spread}
                drawnCards={drawnCards}
                landedCards={landedCards}
                flyingCardIndex={flyingCardIndex}
                onDeckClick={handleDeckClick}
                onCardLanded={handleCardLanded}
                isDrawingPhase={phase === 'drawing'}
                isShuffling={phase === 'shuffling'}
                onShuffleComplete={handleShuffleComplete}
              />
            </div>
          )}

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

// 3D Spread Layout Component
interface SpreadLayoutWithDeckProps {
  spread: Spread;
  drawnCards: DrawnCard[];
  landedCards: Set<number>;
  flyingCardIndex: number | null;
  onDeckClick: () => void;
  onCardLanded: (index: number) => void;
  isDrawingPhase: boolean;
}

function SpreadLayoutWithDeck({
  spread,
  drawnCards,
  landedCards,
  flyingCardIndex,
  onDeckClick,
  onCardLanded,
  isDrawingPhase,
}: SpreadLayoutWithDeckProps) {
  const flyingCard = flyingCardIndex !== null 
    ? drawnCards.find(dc => dc.position === flyingCardIndex) 
    : null;
  const flyingPosition = flyingCardIndex !== null 
    ? spread.positions[flyingCardIndex] 
    : null;

  return (
    <group>
      <ClickableDeck
        position={DECK_POSITION}
        onClick={onDeckClick}
        cardsRemaining={spread.positions.length - drawnCards.length}
        disabled={!isDrawingPhase || flyingCardIndex !== null || drawnCards.length >= spread.positions.length}
      />
      
      {spread.positions.map((position, index) => {
        const drawnCard = drawnCards.find(dc => dc.position === index);
        const hasLanded = landedCards.has(index);
        const pos3D = getCardPosition(position.x, position.y);
        const isCurrentlyFlying = flyingCardIndex === index;
        const cardRotation = getCardRotation(position.rotation);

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

        if (!drawnCard || !hasLanded) {
          const isNextToDraw = index === drawnCards.length;
          return (
            <group key={position.id} position={pos3D} rotation={[-Math.PI / 2, 0, 0]}>
              <mesh>
                <planeGeometry args={[0.72, 1.2]} />
                <meshBasicMaterial
                  color={isNextToDraw ? "#a855f7" : "#4c1d95"}
                  opacity={isNextToDraw ? 0.6 : 0.3}
                  transparent
                />
              </mesh>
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

      {flyingCard && flyingPosition && (
        <FlyingCard
          key={`flying-${flyingCardIndex}`}
          card={flyingCard.card}
          isReversed={flyingCard.isReversed}
          startPosition={DECK_POSITION}
          endPosition={getCardPosition(flyingPosition.x, flyingPosition.y)}
          endRotation={getCardRotation(flyingPosition.rotation)}
          scale={0.6}
          onAnimationComplete={() => onCardLanded(flyingCardIndex!)}
        />
      )}
    </group>
  );
}

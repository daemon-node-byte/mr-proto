import { TarotCard } from '@/types';

// Major Arcana (22 cards)
const majorArcana: TarotCard[] = [
  {
    id: 'major-0',
    name: 'The Fool',
    arcana: 'major',
    number: 0,
    description: 'The Fool represents new beginnings, innocence, and spontaneity.',
    meanings: {
      upright: ['New beginnings', 'Innocence', 'Spontaneity', 'Free spirit', 'Adventure'],
      reversed: ['Recklessness', 'Risk-taking', 'Naivety', 'Foolishness', 'Carelessness'],
    },
    keywords: {
      upright: ['beginnings', 'innocence', 'spontaneity', 'freedom'],
      reversed: ['reckless', 'naive', 'foolish', 'careless'],
    },
  },
  {
    id: 'major-1',
    name: 'The Magician',
    arcana: 'major',
    number: 1,
    description: 'The Magician represents manifestation, resourcefulness, and power.',
    meanings: {
      upright: ['Manifestation', 'Resourcefulness', 'Power', 'Inspired action', 'Skill'],
      reversed: ['Manipulation', 'Poor planning', 'Untapped talents', 'Deception', 'Trickery'],
    },
    keywords: {
      upright: ['manifestation', 'power', 'skill', 'action'],
      reversed: ['manipulation', 'deception', 'untapped', 'trickery'],
    },
  },
  {
    id: 'major-2',
    name: 'The High Priestess',
    arcana: 'major',
    number: 2,
    description: 'The High Priestess represents intuition, mystery, and the subconscious mind.',
    meanings: {
      upright: ['Intuition', 'Sacred knowledge', 'Divine feminine', 'Subconscious mind', 'Mystery'],
      reversed: ['Secrets', 'Disconnected from intuition', 'Withdrawal', 'Silence', 'Hidden agendas'],
    },
    keywords: {
      upright: ['intuition', 'mystery', 'wisdom', 'divine'],
      reversed: ['secrets', 'withdrawal', 'hidden', 'disconnected'],
    },
  },
  {
    id: 'major-3',
    name: 'The Empress',
    arcana: 'major',
    number: 3,
    description: 'The Empress represents fertility, abundance, and nurturing.',
    meanings: {
      upright: ['Femininity', 'Beauty', 'Nature', 'Nurturing', 'Abundance'],
      reversed: ['Creative block', 'Dependence', 'Emptiness', 'Smothering', 'Lack of growth'],
    },
    keywords: {
      upright: ['abundance', 'nurturing', 'fertility', 'nature'],
      reversed: ['blocked', 'dependent', 'empty', 'smothering'],
    },
  },
  {
    id: 'major-4',
    name: 'The Emperor',
    arcana: 'major',
    number: 4,
    description: 'The Emperor represents authority, structure, and a father figure.',
    meanings: {
      upright: ['Authority', 'Establishment', 'Structure', 'Father figure', 'Leadership'],
      reversed: ['Tyranny', 'Rigidity', 'Coldness', 'Domination', 'Lack of discipline'],
    },
    keywords: {
      upright: ['authority', 'structure', 'leadership', 'stability'],
      reversed: ['tyranny', 'rigidity', 'domination', 'cold'],
    },
  },
  {
    id: 'major-5',
    name: 'The Hierophant',
    arcana: 'major',
    number: 5,
    description: 'The Hierophant represents tradition, conformity, and spiritual wisdom.',
    meanings: {
      upright: ['Spiritual wisdom', 'Religious beliefs', 'Conformity', 'Tradition', 'Institutions'],
      reversed: ['Personal beliefs', 'Freedom', 'Challenging the status quo', 'Rebellion', 'Subversiveness'],
    },
    keywords: {
      upright: ['tradition', 'conformity', 'wisdom', 'institution'],
      reversed: ['rebellion', 'freedom', 'unconventional', 'challenging'],
    },
  },
  {
    id: 'major-6',
    name: 'The Lovers',
    arcana: 'major',
    number: 6,
    description: 'The Lovers represents love, harmony, and relationships.',
    meanings: {
      upright: ['Love', 'Harmony', 'Relationships', 'Values alignment', 'Choices'],
      reversed: ['Self-love', 'Disharmony', 'Imbalance', 'Misalignment of values', 'Indecision'],
    },
    keywords: {
      upright: ['love', 'harmony', 'partnership', 'choices'],
      reversed: ['disharmony', 'imbalance', 'misalignment', 'indecision'],
    },
  },
  {
    id: 'major-7',
    name: 'The Chariot',
    arcana: 'major',
    number: 7,
    description: 'The Chariot represents control, willpower, and determination.',
    meanings: {
      upright: ['Control', 'Willpower', 'Success', 'Action', 'Determination'],
      reversed: ['Self-discipline lacking', 'Opposition', 'Lack of direction', 'Aggression', 'Obstacles'],
    },
    keywords: {
      upright: ['control', 'willpower', 'success', 'determination'],
      reversed: ['lack of control', 'opposition', 'aggression', 'obstacles'],
    },
  },
  {
    id: 'major-8',
    name: 'Strength',
    arcana: 'major',
    number: 8,
    description: 'Strength represents courage, patience, and inner strength.',
    meanings: {
      upright: ['Strength', 'Courage', 'Persuasion', 'Influence', 'Compassion'],
      reversed: ['Inner strength lacking', 'Self-doubt', 'Low energy', 'Raw emotion', 'Weakness'],
    },
    keywords: {
      upright: ['courage', 'patience', 'compassion', 'influence'],
      reversed: ['self-doubt', 'weakness', 'insecurity', 'raw emotion'],
    },
  },
  {
    id: 'major-9',
    name: 'The Hermit',
    arcana: 'major',
    number: 9,
    description: 'The Hermit represents soul-searching, introspection, and inner guidance.',
    meanings: {
      upright: ['Soul-searching', 'Introspection', 'Being alone', 'Inner guidance', 'Contemplation'],
      reversed: ['Isolation', 'Loneliness', 'Withdrawal', 'Lost your way', 'Anti-social'],
    },
    keywords: {
      upright: ['introspection', 'solitude', 'guidance', 'wisdom'],
      reversed: ['isolation', 'loneliness', 'withdrawal', 'lost'],
    },
  },
  {
    id: 'major-10',
    name: 'Wheel of Fortune',
    arcana: 'major',
    number: 10,
    description: 'The Wheel of Fortune represents good luck, karma, and life cycles.',
    meanings: {
      upright: ['Good luck', 'Karma', 'Life cycles', 'Destiny', 'Turning point'],
      reversed: ['Bad luck', 'Resistance to change', 'Breaking cycles', 'Unwelcome changes', 'Lack of control'],
    },
    keywords: {
      upright: ['luck', 'karma', 'destiny', 'cycles'],
      reversed: ['bad luck', 'resistance', 'setbacks', 'lack of control'],
    },
  },
  {
    id: 'major-11',
    name: 'Justice',
    arcana: 'major',
    number: 11,
    description: 'Justice represents fairness, truth, and cause and effect.',
    meanings: {
      upright: ['Justice', 'Fairness', 'Truth', 'Cause and effect', 'Law'],
      reversed: ['Unfairness', 'Lack of accountability', 'Dishonesty', 'Injustice', 'Avoiding responsibility'],
    },
    keywords: {
      upright: ['justice', 'fairness', 'truth', 'balance'],
      reversed: ['unfairness', 'dishonesty', 'injustice', 'avoiding'],
    },
  },
  {
    id: 'major-12',
    name: 'The Hanged Man',
    arcana: 'major',
    number: 12,
    description: 'The Hanged Man represents pause, surrender, and new perspective.',
    meanings: {
      upright: ['Pause', 'Surrender', 'Letting go', 'New perspectives', 'Sacrifice'],
      reversed: ['Delays', 'Resistance', 'Stalling', 'Indecision', 'Needless sacrifice'],
    },
    keywords: {
      upright: ['surrender', 'pause', 'sacrifice', 'perspective'],
      reversed: ['delays', 'resistance', 'stalling', 'indecision'],
    },
  },
  {
    id: 'major-13',
    name: 'Death',
    arcana: 'major',
    number: 13,
    description: 'Death represents endings, change, and transformation.',
    meanings: {
      upright: ['Endings', 'Change', 'Transformation', 'Transition', 'Release'],
      reversed: ['Resistance to change', 'Fear of change', 'Stagnation', 'Decay', 'Holding on'],
    },
    keywords: {
      upright: ['endings', 'transformation', 'transition', 'release'],
      reversed: ['resistance', 'stagnation', 'fear', 'holding on'],
    },
  },
  {
    id: 'major-14',
    name: 'Temperance',
    arcana: 'major',
    number: 14,
    description: 'Temperance represents balance, moderation, and patience.',
    meanings: {
      upright: ['Balance', 'Moderation', 'Patience', 'Purpose', 'Meaning'],
      reversed: ['Imbalance', 'Excess', 'Self-healing', 'Re-alignment', 'Lack of patience'],
    },
    keywords: {
      upright: ['balance', 'moderation', 'patience', 'harmony'],
      reversed: ['imbalance', 'excess', 'impatience', 'discord'],
    },
  },
  {
    id: 'major-15',
    name: 'The Devil',
    arcana: 'major',
    number: 15,
    description: 'The Devil represents shadow self, attachment, and addiction.',
    meanings: {
      upright: ['Shadow self', 'Attachment', 'Addiction', 'Restriction', 'Sexuality'],
      reversed: ['Releasing limiting beliefs', 'Exploring dark thoughts', 'Detachment', 'Freedom', 'Reclaiming power'],
    },
    keywords: {
      upright: ['attachment', 'addiction', 'shadow', 'bondage'],
      reversed: ['release', 'freedom', 'detachment', 'reclaiming'],
    },
  },
  {
    id: 'major-16',
    name: 'The Tower',
    arcana: 'major',
    number: 16,
    description: 'The Tower represents sudden change, upheaval, and revelation.',
    meanings: {
      upright: ['Sudden change', 'Upheaval', 'Chaos', 'Revelation', 'Awakening'],
      reversed: ['Personal transformation', 'Fear of change', 'Averting disaster', 'Delaying the inevitable', 'Resistance'],
    },
    keywords: {
      upright: ['upheaval', 'chaos', 'revelation', 'awakening'],
      reversed: ['avoiding', 'fear', 'delaying', 'resistance'],
    },
  },
  {
    id: 'major-17',
    name: 'The Star',
    arcana: 'major',
    number: 17,
    description: 'The Star represents hope, faith, and rejuvenation.',
    meanings: {
      upright: ['Hope', 'Faith', 'Purpose', 'Renewal', 'Spirituality'],
      reversed: ['Lack of faith', 'Despair', 'Self-trust issues', 'Disconnection', 'Hopelessness'],
    },
    keywords: {
      upright: ['hope', 'faith', 'renewal', 'inspiration'],
      reversed: ['despair', 'hopelessness', 'disconnection', 'faithless'],
    },
  },
  {
    id: 'major-18',
    name: 'The Moon',
    arcana: 'major',
    number: 18,
    description: 'The Moon represents illusion, fear, and anxiety.',
    meanings: {
      upright: ['Illusion', 'Fear', 'Anxiety', 'Subconscious', 'Intuition'],
      reversed: ['Release of fear', 'Repressed emotion', 'Inner confusion', 'Clarity', 'Understanding'],
    },
    keywords: {
      upright: ['illusion', 'fear', 'intuition', 'subconscious'],
      reversed: ['clarity', 'release', 'understanding', 'truth'],
    },
  },
  {
    id: 'major-19',
    name: 'The Sun',
    arcana: 'major',
    number: 19,
    description: 'The Sun represents positivity, fun, and success.',
    meanings: {
      upright: ['Positivity', 'Fun', 'Warmth', 'Success', 'Vitality'],
      reversed: ['Inner child', 'Feeling down', 'Overly optimistic', 'Sadness', 'Lack of enthusiasm'],
    },
    keywords: {
      upright: ['joy', 'success', 'vitality', 'positivity'],
      reversed: ['sadness', 'pessimism', 'blocked', 'low energy'],
    },
  },
  {
    id: 'major-20',
    name: 'Judgement',
    arcana: 'major',
    number: 20,
    description: 'Judgement represents reflection, reckoning, and awakening.',
    meanings: {
      upright: ['Judgement', 'Rebirth', 'Inner calling', 'Absolution', 'Self-evaluation'],
      reversed: ['Self-doubt', 'Inner critic', 'Ignoring the call', 'Fear of death', 'Lack of self-awareness'],
    },
    keywords: {
      upright: ['rebirth', 'calling', 'reflection', 'awakening'],
      reversed: ['self-doubt', 'criticism', 'ignoring', 'avoiding'],
    },
  },
  {
    id: 'major-21',
    name: 'The World',
    arcana: 'major',
    number: 21,
    description: 'The World represents completion, integration, and accomplishment.',
    meanings: {
      upright: ['Completion', 'Integration', 'Accomplishment', 'Travel', 'Wholeness'],
      reversed: ['Seeking closure', 'Short-cuts', 'Delays', 'Emptiness', 'Unfinished business'],
    },
    keywords: {
      upright: ['completion', 'wholeness', 'accomplishment', 'fulfillment'],
      reversed: ['incomplete', 'delays', 'emptiness', 'shortcuts'],
    },
  },
];

// Helper to create minor arcana cards
const createMinorArcanaCard = (
  suit: 'wands' | 'cups' | 'swords' | 'pentacles',
  number: number,
  name: string,
  description: string,
  meanings: { upright: string[]; reversed: string[] },
  keywords: { upright: string[]; reversed: string[] }
): TarotCard => ({
  id: `${suit}-${number}`,
  name,
  arcana: 'minor',
  suit,
  number,
  description,
  meanings,
  keywords,
});

// Wands (Fire - Creativity, Passion, Energy)
const wands: TarotCard[] = [
  createMinorArcanaCard('wands', 1, 'Ace of Wands', 'Inspiration, new opportunities, growth, potential.',
    { upright: ['Inspiration', 'New opportunities', 'Growth', 'Potential', 'Creative spark'], reversed: ['Lack of energy', 'Lack of passion', 'Boredom', 'Delays', 'Missed opportunity'] },
    { upright: ['inspiration', 'potential', 'creativity', 'beginning'], reversed: ['delays', 'boredom', 'lack of energy', 'missed'] }
  ),
  createMinorArcanaCard('wands', 2, 'Two of Wands', 'Future planning, progress, decisions, discovery.',
    { upright: ['Future planning', 'Progress', 'Decisions', 'Discovery', 'Personal power'], reversed: ['Fear of unknown', 'Lack of planning', 'Playing safe', 'Bad planning', 'Overanalyzing'] },
    { upright: ['planning', 'decisions', 'progress', 'discovery'], reversed: ['fear', 'safe', 'overanalyzing', 'stuck'] }
  ),
  createMinorArcanaCard('wands', 3, 'Three of Wands', 'Progress, expansion, foresight, overseas opportunities.',
    { upright: ['Progress', 'Expansion', 'Foresight', 'Long-term success', 'Overseas opportunities'], reversed: ['Obstacles', 'Delays', 'Frustration', 'Playing small', 'Lack of foresight'] },
    { upright: ['expansion', 'progress', 'foresight', 'growth'], reversed: ['obstacles', 'delays', 'frustration', 'limited'] }
  ),
  createMinorArcanaCard('wands', 4, 'Four of Wands', 'Celebration, joy, harmony, relaxation, homecoming.',
    { upright: ['Celebration', 'Joy', 'Harmony', 'Relaxation', 'Homecoming'], reversed: ['Personal celebration', 'Inner harmony', 'Conflict', 'Transition', 'Lack of support'] },
    { upright: ['celebration', 'harmony', 'joy', 'home'], reversed: ['conflict', 'transition', 'instability', 'tension'] }
  ),
  createMinorArcanaCard('wands', 5, 'Five of Wands', 'Conflict, disagreements, competition, tension, diversity.',
    { upright: ['Conflict', 'Disagreements', 'Competition', 'Tension', 'Diversity'], reversed: ['Inner conflict', 'Conflict avoidance', 'Tension release', 'Compromise', 'Harmony'] },
    { upright: ['conflict', 'competition', 'tension', 'struggle'], reversed: ['resolution', 'compromise', 'harmony', 'avoiding'] }
  ),
  createMinorArcanaCard('wands', 6, 'Six of Wands', 'Success, public recognition, progress, self-confidence.',
    { upright: ['Success', 'Public recognition', 'Progress', 'Self-confidence', 'Victory'], reversed: ['Private achievement', 'Failure', 'Lack of recognition', 'Fall from grace', 'Egotism'] },
    { upright: ['success', 'recognition', 'victory', 'confidence'], reversed: ['failure', 'ego', 'fall', 'unrecognized'] }
  ),
  createMinorArcanaCard('wands', 7, 'Seven of Wands', 'Challenge, competition, protection, perseverance.',
    { upright: ['Challenge', 'Competition', 'Protection', 'Perseverance', 'Standing your ground'], reversed: ['Giving up', 'Overwhelmed', 'Exhaustion', 'Yielding', 'Admitting defeat'] },
    { upright: ['challenge', 'defense', 'perseverance', 'standing ground'], reversed: ['giving up', 'overwhelmed', 'exhausted', 'defeat'] }
  ),
  createMinorArcanaCard('wands', 8, 'Eight of Wands', 'Movement, fast paced change, action, alignment, air travel.',
    { upright: ['Movement', 'Fast paced change', 'Action', 'Alignment', 'Quick decisions'], reversed: ['Delays', 'Frustration', 'Resisting change', 'Internal alignment', 'Slowing down'] },
    { upright: ['speed', 'action', 'movement', 'progress'], reversed: ['delays', 'frustration', 'slow', 'resistance'] }
  ),
  createMinorArcanaCard('wands', 9, 'Nine of Wands', 'Resilience, courage, persistence, test of faith, boundaries.',
    { upright: ['Resilience', 'Courage', 'Persistence', 'Test of faith', 'Boundaries'], reversed: ['Exhaustion', 'Fatigue', 'Questioning motivation', 'Giving up', 'Overwhelmed'] },
    { upright: ['resilience', 'persistence', 'courage', 'determination'], reversed: ['exhaustion', 'giving up', 'overwhelmed', 'doubt'] }
  ),
  createMinorArcanaCard('wands', 10, 'Ten of Wands', 'Burden, extra responsibility, hard work, completion.',
    { upright: ['Burden', 'Extra responsibility', 'Hard work', 'Completion', 'Overextended'], reversed: ['Letting go', 'Delegating', 'Breaking free', 'Burnout', 'Inability to delegate'] },
    { upright: ['burden', 'responsibility', 'hard work', 'stress'], reversed: ['release', 'delegation', 'burnout', 'freedom'] }
  ),
  createMinorArcanaCard('wands', 11, 'Page of Wands', 'Inspiration, ideas, discovery, limitless potential, free spirit.',
    { upright: ['Inspiration', 'Ideas', 'Discovery', 'Limitless potential', 'Free spirit'], reversed: ['Newly formed ideas', 'Redirecting energy', 'Self-limiting beliefs', 'Lack of direction', 'Procrastination'] },
    { upright: ['inspiration', 'discovery', 'potential', 'enthusiasm'], reversed: ['hesitation', 'procrastination', 'lack of direction', 'self-doubt'] }
  ),
  createMinorArcanaCard('wands', 12, 'Knight of Wands', 'Energy, passion, adventure, impulsiveness.',
    { upright: ['Energy', 'Passion', 'Inspired action', 'Adventure', 'Impulsiveness'], reversed: ['Passion project', 'Haste', 'Scattered energy', 'Delays', 'Frustration'] },
    { upright: ['energy', 'passion', 'adventure', 'action'], reversed: ['haste', 'scattered', 'delays', 'reckless'] }
  ),
  createMinorArcanaCard('wands', 13, 'Queen of Wands', 'Courage, confidence, independence, social butterfly, determination.',
    { upright: ['Courage', 'Confidence', 'Independence', 'Warmth', 'Determination'], reversed: ['Self-respect', 'Self-confidence', 'Introverted', 'Jealousy', 'Demanding'] },
    { upright: ['confidence', 'courage', 'warmth', 'determination'], reversed: ['jealousy', 'demanding', 'introverted', 'insecure'] }
  ),
  createMinorArcanaCard('wands', 14, 'King of Wands', 'Natural leader, vision, entrepreneur, honor.',
    { upright: ['Natural leader', 'Vision', 'Entrepreneur', 'Honor', 'Charisma'], reversed: ['Impulsiveness', 'Haste', 'Ruthless', 'High expectations', 'Domineering'] },
    { upright: ['leadership', 'vision', 'charisma', 'honor'], reversed: ['impulsive', 'ruthless', 'domineering', 'arrogant'] }
  ),
];

// Cups (Water - Emotions, Relationships, Feelings)
const cups: TarotCard[] = [
  createMinorArcanaCard('cups', 1, 'Ace of Cups', 'Love, new relationships, compassion, creativity.',
    { upright: ['Love', 'New relationships', 'Compassion', 'Creativity', 'Emotional fulfillment'], reversed: ['Self-love', 'Intuition blocked', 'Repressed emotions', 'Emptiness', 'Sadness'] },
    { upright: ['love', 'compassion', 'creativity', 'new feelings'], reversed: ['blocked', 'repressed', 'emptiness', 'sadness'] }
  ),
  createMinorArcanaCard('cups', 2, 'Two of Cups', 'Unified love, partnership, mutual attraction.',
    { upright: ['Unified love', 'Partnership', 'Mutual attraction', 'Connection', 'Harmony'], reversed: ['Self-love', 'Break-up', 'Disharmony', 'Distrust', 'Imbalance'] },
    { upright: ['partnership', 'love', 'connection', 'harmony'], reversed: ['break-up', 'disharmony', 'imbalance', 'distrust'] }
  ),
  createMinorArcanaCard('cups', 3, 'Three of Cups', 'Celebration, friendship, creativity, collaborations.',
    { upright: ['Celebration', 'Friendship', 'Creativity', 'Collaborations', 'Community'], reversed: ['Independence', 'Alone time', 'Hardcore partying', 'Gossip', 'Isolation'] },
    { upright: ['celebration', 'friendship', 'creativity', 'joy'], reversed: ['isolation', 'gossip', 'excess', 'independence'] }
  ),
  createMinorArcanaCard('cups', 4, 'Four of Cups', 'Meditation, contemplation, apathy, reevaluation.',
    { upright: ['Meditation', 'Contemplation', 'Apathy', 'Reevaluation', 'Disconnection'], reversed: ['Clarity', 'Awareness', 'Acceptance', 'Choosing happiness', 'Depression'] },
    { upright: ['contemplation', 'apathy', 'meditation', 'introspection'], reversed: ['clarity', 'awareness', 'acceptance', 'moving on'] }
  ),
  createMinorArcanaCard('cups', 5, 'Five of Cups', 'Regret, failure, disappointment, pessimism.',
    { upright: ['Regret', 'Failure', 'Disappointment', 'Pessimism', 'Grief'], reversed: ['Personal setbacks', 'Self-forgiveness', 'Moving on', 'Acceptance', 'Finding peace'] },
    { upright: ['regret', 'grief', 'disappointment', 'loss'], reversed: ['acceptance', 'moving on', 'forgiveness', 'healing'] }
  ),
  createMinorArcanaCard('cups', 6, 'Six of Cups', 'Revisiting the past, childhood memories, innocence, joy.',
    { upright: ['Revisiting the past', 'Childhood memories', 'Innocence', 'Joy', 'Nostalgia'], reversed: ['Living in the past', 'Forgiveness', 'Lacking playfulness', 'Moving forward', 'Independence'] },
    { upright: ['nostalgia', 'memories', 'innocence', 'joy'], reversed: ['stuck in past', 'moving forward', 'independence', 'letting go'] }
  ),
  createMinorArcanaCard('cups', 7, 'Seven of Cups', 'Opportunities, choices, wishful thinking, illusion.',
    { upright: ['Opportunities', 'Choices', 'Wishful thinking', 'Illusion', 'Fantasy'], reversed: ['Alignment', 'Personal values', 'Overwhelmed by choices', 'Clarity', 'Reality check'] },
    { upright: ['choices', 'fantasy', 'illusion', 'possibilities'], reversed: ['clarity', 'reality', 'focus', 'alignment'] }
  ),
  createMinorArcanaCard('cups', 8, 'Eight of Cups', 'Disappointment, abandonment, withdrawal, escapism.',
    { upright: ['Disappointment', 'Abandonment', 'Withdrawal', 'Escapism', 'Walking away'], reversed: ['Trying one more time', 'Fear of moving on', 'Stagnation', 'Monotony', 'Acceptance'] },
    { upright: ['walking away', 'disappointment', 'searching', 'leaving'], reversed: ['fear of change', 'stagnation', 'staying', 'acceptance'] }
  ),
  createMinorArcanaCard('cups', 9, 'Nine of Cups', 'Contentment, satisfaction, gratitude, wish come true.',
    { upright: ['Contentment', 'Satisfaction', 'Gratitude', 'Wish come true', 'Luxury'], reversed: ['Inner happiness', 'Materialism', 'Dissatisfaction', 'Indulgence', 'Shattered dreams'] },
    { upright: ['satisfaction', 'contentment', 'gratitude', 'wishes fulfilled'], reversed: ['dissatisfaction', 'greed', 'materialism', 'unfulfilled'] }
  ),
  createMinorArcanaCard('cups', 10, 'Ten of Cups', 'Divine love, blissful relationships, harmony, alignment.',
    { upright: ['Divine love', 'Blissful relationships', 'Harmony', 'Alignment', 'Family'], reversed: ['Disconnection', 'Misalignment', 'Values conflict', 'Broken home', 'Disharmony'] },
    { upright: ['happiness', 'family', 'harmony', 'fulfillment'], reversed: ['broken', 'disharmony', 'misalignment', 'conflict'] }
  ),
  createMinorArcanaCard('cups', 11, 'Page of Cups', 'Creative opportunities, intuitive messages, curiosity, possibility.',
    { upright: ['Creative opportunities', 'Intuitive messages', 'Curiosity', 'Possibility', 'Inner child'], reversed: ['New ideas', 'Doubting intuition', 'Creative block', 'Emotional immaturity', 'Escapism'] },
    { upright: ['creativity', 'intuition', 'curiosity', 'possibility'], reversed: ['blocked', 'immaturity', 'doubt', 'escapism'] }
  ),
  createMinorArcanaCard('cups', 12, 'Knight of Cups', 'Creativity, romance, charm, imagination, beauty.',
    { upright: ['Creativity', 'Romance', 'Charm', 'Imagination', 'Beauty'], reversed: ['Overactive imagination', 'Unrealistic', 'Jealousy', 'Moodiness', 'Disappointment'] },
    { upright: ['romance', 'charm', 'creativity', 'imagination'], reversed: ['unrealistic', 'moody', 'jealousy', 'fantasy'] }
  ),
  createMinorArcanaCard('cups', 13, 'Queen of Cups', 'Compassion, calm, comfort, intuition, healing.',
    { upright: ['Compassion', 'Calm', 'Comfort', 'Intuition', 'Healing'], reversed: ['Inner feelings', 'Self-care', 'Sensitivity', 'Emotional security', 'Codependency'] },
    { upright: ['compassion', 'intuition', 'healing', 'nurturing'], reversed: ['codependency', 'insecurity', 'oversensitive', 'needy'] }
  ),
  createMinorArcanaCard('cups', 14, 'King of Cups', 'Emotionally balanced, compassionate, diplomatic.',
    { upright: ['Emotionally balanced', 'Compassionate', 'Diplomatic', 'Calm', 'Wise'], reversed: ['Self-compassion', 'Inner feelings', 'Moodiness', 'Emotionally manipulative', 'Withdrawn'] },
    { upright: ['balance', 'compassion', 'wisdom', 'calm'], reversed: ['moody', 'manipulative', 'withdrawn', 'cold'] }
  ),
];

// Swords (Air - Intellect, Thoughts, Communication)
const swords: TarotCard[] = [
  createMinorArcanaCard('swords', 1, 'Ace of Swords', 'Breakthroughs, new ideas, mental clarity, success.',
    { upright: ['Breakthroughs', 'New ideas', 'Mental clarity', 'Success', 'Raw power'], reversed: ['Inner clarity', 'Re-thinking', 'Confusion', 'Brutality', 'Chaos'] },
    { upright: ['clarity', 'breakthrough', 'truth', 'new ideas'], reversed: ['confusion', 'chaos', 'brutality', 'blocked'] }
  ),
  createMinorArcanaCard('swords', 2, 'Two of Swords', 'Difficult decisions, weighing options, an impasse, avoidance.',
    { upright: ['Difficult decisions', 'Weighing options', 'An impasse', 'Avoidance', 'Stalemate'], reversed: ['Indecision', 'Confusion', 'Information overload', 'Overly cautious', 'Emotional turmoil'] },
    { upright: ['decisions', 'stalemate', 'blocked', 'avoidance'], reversed: ['indecision', 'confusion', 'overwhelmed', 'turmoil'] }
  ),
  createMinorArcanaCard('swords', 3, 'Three of Swords', 'Heartbreak, emotional pain, sorrow, grief, hurt.',
    { upright: ['Heartbreak', 'Emotional pain', 'Sorrow', 'Grief', 'Hurt'], reversed: ['Negative self-talk', 'Releasing pain', 'Optimism', 'Forgiveness', 'Recovery'] },
    { upright: ['heartbreak', 'sorrow', 'grief', 'pain'], reversed: ['healing', 'recovery', 'forgiveness', 'releasing'] }
  ),
  createMinorArcanaCard('swords', 4, 'Four of Swords', 'Rest, relaxation, meditation, contemplation, recuperation.',
    { upright: ['Rest', 'Relaxation', 'Meditation', 'Contemplation', 'Recuperation'], reversed: ['Exhaustion', 'Burn-out', 'Deep contemplation', 'Stagnation', 'Restlessness'] },
    { upright: ['rest', 'recovery', 'meditation', 'peace'], reversed: ['exhaustion', 'restlessness', 'burnout', 'stagnation'] }
  ),
  createMinorArcanaCard('swords', 5, 'Five of Swords', 'Conflict, disagreements, competition, defeat, winning at all costs.',
    { upright: ['Conflict', 'Disagreements', 'Competition', 'Defeat', 'Winning at all costs'], reversed: ['Reconciliation', 'Resolution', 'Compromise', 'Revenge', 'Regret'] },
    { upright: ['conflict', 'defeat', 'hostility', 'loss'], reversed: ['resolution', 'reconciliation', 'compromise', 'regret'] }
  ),
  createMinorArcanaCard('swords', 6, 'Six of Swords', 'Transition, change, rite of passage, releasing baggage.',
    { upright: ['Transition', 'Change', 'Rite of passage', 'Releasing baggage', 'Moving on'], reversed: ['Personal transition', 'Resistance', 'Unfinished business', 'Trapped', 'Slow healing'] },
    { upright: ['transition', 'moving on', 'change', 'healing'], reversed: ['stuck', 'resistance', 'unfinished', 'trapped'] }
  ),
  createMinorArcanaCard('swords', 7, 'Seven of Swords', 'Betrayal, deception, getting away with something, strategy.',
    { upright: ['Betrayal', 'Deception', 'Getting away with something', 'Strategy', 'Cunning'], reversed: ['Imposter syndrome', 'Self-deceit', 'Keeping secrets', 'Coming clean', 'Rethinking approach'] },
    { upright: ['deception', 'strategy', 'cunning', 'theft'], reversed: ['confession', 'coming clean', 'self-deceit', 'imposter'] }
  ),
  createMinorArcanaCard('swords', 8, 'Eight of Swords', 'Negative thoughts, self-imposed restriction, imprisonment, victim mentality.',
    { upright: ['Negative thoughts', 'Self-imposed restriction', 'Imprisonment', 'Victim mentality', 'Trapped'], reversed: ['Self-limiting beliefs', 'Inner critic', 'Releasing negative thoughts', 'Open to new perspectives', 'Freedom'] },
    { upright: ['trapped', 'restricted', 'victim', 'helpless'], reversed: ['freedom', 'release', 'new perspective', 'empowerment'] }
  ),
  createMinorArcanaCard('swords', 9, 'Nine of Swords', 'Anxiety, worry, fear, depression, nightmares.',
    { upright: ['Anxiety', 'Worry', 'Fear', 'Depression', 'Nightmares'], reversed: ['Inner turmoil', 'Deep-seated fears', 'Secrets', 'Releasing worry', 'Hope'] },
    { upright: ['anxiety', 'worry', 'fear', 'nightmares'], reversed: ['hope', 'releasing', 'recovery', 'facing fears'] }
  ),
  createMinorArcanaCard('swords', 10, 'Ten of Swords', 'Painful endings, deep wounds, betrayal, loss, crisis.',
    { upright: ['Painful endings', 'Deep wounds', 'Betrayal', 'Loss', 'Crisis'], reversed: ['Recovery', 'Regeneration', 'Resisting an inevitable end', 'Hitting rock bottom', 'Rising up'] },
    { upright: ['ending', 'betrayal', 'loss', 'rock bottom'], reversed: ['recovery', 'rising', 'regeneration', 'surviving'] }
  ),
  createMinorArcanaCard('swords', 11, 'Page of Swords', 'New ideas, curiosity, thirst for knowledge, new ways of communicating.',
    { upright: ['New ideas', 'Curiosity', 'Thirst for knowledge', 'New ways of communicating', 'Mental agility'], reversed: ['Self-expression', 'All talk no action', 'Haste', 'Scattered thoughts', 'Cynicism'] },
    { upright: ['curiosity', 'ideas', 'communication', 'mental agility'], reversed: ['scattered', 'hasty', 'cynical', 'all talk'] }
  ),
  createMinorArcanaCard('swords', 12, 'Knight of Swords', 'Ambitious, action-oriented, driven to succeed, fast-thinking.',
    { upright: ['Ambitious', 'Action-oriented', 'Driven to succeed', 'Fast-thinking', 'Assertive'], reversed: ['Restless', 'Unfocused', 'Impulsive', 'Burn-out', 'Rude'] },
    { upright: ['action', 'ambition', 'assertive', 'driven'], reversed: ['impulsive', 'rude', 'unfocused', 'restless'] }
  ),
  createMinorArcanaCard('swords', 13, 'Queen of Swords', 'Independent, unbiased judgement, clear boundaries, direct communication.',
    { upright: ['Independent', 'Unbiased judgement', 'Clear boundaries', 'Direct communication', 'Honest'], reversed: ['Overly emotional', 'Easily influenced', 'Bitchy', 'Cold-hearted', 'Cruel'] },
    { upright: ['independence', 'clarity', 'honest', 'direct'], reversed: ['cold', 'cruel', 'bitter', 'emotional'] }
  ),
  createMinorArcanaCard('swords', 14, 'King of Swords', 'Mental clarity, intellectual power, authority, truth.',
    { upright: ['Mental clarity', 'Intellectual power', 'Authority', 'Truth', 'Ethical'], reversed: ['Inner truth', 'Misuse of power', 'Manipulation', 'Harsh', 'Judgmental'] },
    { upright: ['authority', 'truth', 'clarity', 'intellect'], reversed: ['manipulation', 'harsh', 'judgmental', 'power misuse'] }
  ),
];

// Pentacles (Earth - Material, Physical, Practical)
const pentacles: TarotCard[] = [
  createMinorArcanaCard('pentacles', 1, 'Ace of Pentacles', 'A new financial or career opportunity, manifestation, abundance.',
    { upright: ['New financial opportunity', 'Manifestation', 'Abundance', 'Prosperity', 'Security'], reversed: ['Lost opportunity', 'Lack of planning', 'Scarcity mindset', 'Instability', 'Missed chance'] },
    { upright: ['opportunity', 'manifestation', 'abundance', 'prosperity'], reversed: ['missed', 'scarcity', 'instability', 'lost'] }
  ),
  createMinorArcanaCard('pentacles', 2, 'Two of Pentacles', 'Multiple priorities, time management, prioritization, adaptability.',
    { upright: ['Multiple priorities', 'Time management', 'Prioritization', 'Adaptability', 'Balance'], reversed: ['Over-committed', 'Disorganization', 'Reprioritization', 'Overwhelmed', 'Messiness'] },
    { upright: ['balance', 'adaptability', 'priorities', 'juggling'], reversed: ['overwhelmed', 'disorganized', 'imbalanced', 'overcommitted'] }
  ),
  createMinorArcanaCard('pentacles', 3, 'Three of Pentacles', 'Teamwork, collaboration, learning, implementation.',
    { upright: ['Teamwork', 'Collaboration', 'Learning', 'Implementation', 'Skill development'], reversed: ['Disharmony', 'Misalignment', 'Working alone', 'Lack of teamwork', 'Apathy'] },
    { upright: ['teamwork', 'collaboration', 'skill', 'learning'], reversed: ['disharmony', 'alone', 'misalignment', 'poor work'] }
  ),
  createMinorArcanaCard('pentacles', 4, 'Four of Pentacles', 'Saving money, security, conservatism, scarcity, control.',
    { upright: ['Saving money', 'Security', 'Conservatism', 'Scarcity', 'Control'], reversed: ['Over-spending', 'Greed', 'Self-protection', 'Hoarding', 'Letting go'] },
    { upright: ['security', 'savings', 'control', 'possession'], reversed: ['greed', 'hoarding', 'overspending', 'insecurity'] }
  ),
  createMinorArcanaCard('pentacles', 5, 'Five of Pentacles', 'Financial loss, poverty, lack mindset, isolation, worry.',
    { upright: ['Financial loss', 'Poverty', 'Lack mindset', 'Isolation', 'Worry'], reversed: ['Recovery from loss', 'Spiritual poverty', 'Positive changes', 'End of hard times', 'Improvement'] },
    { upright: ['loss', 'poverty', 'hardship', 'isolation'], reversed: ['recovery', 'improvement', 'hope', 'end of hardship'] }
  ),
  createMinorArcanaCard('pentacles', 6, 'Six of Pentacles', 'Giving, receiving, sharing wealth, generosity, charity.',
    { upright: ['Giving', 'Receiving', 'Sharing wealth', 'Generosity', 'Charity'], reversed: ['Self-care', 'Unpaid debts', 'One-sided charity', 'Power dynamics', 'Strings attached'] },
    { upright: ['generosity', 'giving', 'receiving', 'sharing'], reversed: ['debt', 'selfishness', 'strings attached', 'imbalanced'] }
  ),
  createMinorArcanaCard('pentacles', 7, 'Seven of Pentacles', 'Long-term view, sustainable results, perseverance, investment.',
    { upright: ['Long-term view', 'Sustainable results', 'Perseverance', 'Investment', 'Patience'], reversed: ['Lack of long-term vision', 'Limited success', 'Impatience', 'Not seeing results', 'Frustration'] },
    { upright: ['patience', 'investment', 'perseverance', 'long-term'], reversed: ['impatience', 'frustration', 'no results', 'wasted effort'] }
  ),
  createMinorArcanaCard('pentacles', 8, 'Eight of Pentacles', 'Apprenticeship, repetitive tasks, mastery, skill development.',
    { upright: ['Apprenticeship', 'Repetitive tasks', 'Mastery', 'Skill development', 'Diligence'], reversed: ['Self-development', 'Perfectionism', 'Misdirected activity', 'Lack of focus', 'No ambition'] },
    { upright: ['mastery', 'skill', 'diligence', 'craftsmanship'], reversed: ['perfectionism', 'unfocused', 'no ambition', 'shortcuts'] }
  ),
  createMinorArcanaCard('pentacles', 9, 'Nine of Pentacles', 'Abundance, luxury, self-sufficiency, financial independence.',
    { upright: ['Abundance', 'Luxury', 'Self-sufficiency', 'Financial independence', 'Success'], reversed: ['Self-worth', 'Over-investment', 'Hustling', 'Living beyond means', 'Superficiality'] },
    { upright: ['abundance', 'luxury', 'independence', 'success'], reversed: ['overwork', 'superficial', 'living beyond means', 'hustling'] }
  ),
  createMinorArcanaCard('pentacles', 10, 'Ten of Pentacles', 'Wealth, financial security, family, long-term success, contribution.',
    { upright: ['Wealth', 'Financial security', 'Family', 'Long-term success', 'Legacy'], reversed: ['Financial failure', 'Loneliness', 'Loss', 'Family disputes', 'Fleeting success'] },
    { upright: ['wealth', 'legacy', 'family', 'security'], reversed: ['loss', 'family conflict', 'financial failure', 'no legacy'] }
  ),
  createMinorArcanaCard('pentacles', 11, 'Page of Pentacles', 'Manifestation, financial opportunity, skill development.',
    { upright: ['Manifestation', 'Financial opportunity', 'Skill development', 'New venture', 'Studiousness'], reversed: ['Lack of progress', 'Procrastination', 'Learn from failure', 'Poor focus', 'Laziness'] },
    { upright: ['opportunity', 'learning', 'skill', 'manifestation'], reversed: ['procrastination', 'laziness', 'unfocused', 'no progress'] }
  ),
  createMinorArcanaCard('pentacles', 12, 'Knight of Pentacles', 'Hard work, productivity, routine, conservatism.',
    { upright: ['Hard work', 'Productivity', 'Routine', 'Conservatism', 'Methodical'], reversed: ['Self-discipline', 'Boredom', 'Laziness', 'Obsessed with work', 'Stubbornness'] },
    { upright: ['hard work', 'routine', 'reliable', 'methodical'], reversed: ['lazy', 'stubborn', 'bored', 'workaholic'] }
  ),
  createMinorArcanaCard('pentacles', 13, 'Queen of Pentacles', 'Nurturing, practical, providing financially, a working parent.',
    { upright: ['Nurturing', 'Practical', 'Providing financially', 'Working parent', 'Generous'], reversed: ['Self-care neglect', 'Work-home conflict', 'Smothering', 'Financial dependence', 'Jealousy'] },
    { upright: ['nurturing', 'practical', 'generous', 'grounded'], reversed: ['neglect', 'smothering', 'jealous', 'unbalanced'] }
  ),
  createMinorArcanaCard('pentacles', 14, 'King of Pentacles', 'Wealth, business, leadership, security, discipline, abundance.',
    { upright: ['Wealth', 'Business', 'Leadership', 'Security', 'Discipline'], reversed: ['Financially inept', 'Obsessed with wealth', 'Stubborn', 'Greedy', 'Materialistic'] },
    { upright: ['wealth', 'success', 'leadership', 'security'], reversed: ['greedy', 'materialistic', 'stubborn', 'financially inept'] }
  ),
];

// Complete deck
export const tarotDeck: TarotCard[] = [
  ...majorArcana,
  ...wands,
  ...cups,
  ...swords,
  ...pentacles,
];

// Helper functions
export const getMajorArcana = (): TarotCard[] => majorArcana;
export const getMinorArcana = (): TarotCard[] => [...wands, ...cups, ...swords, ...pentacles];
export const getSuitCards = (suit: 'wands' | 'cups' | 'swords' | 'pentacles'): TarotCard[] => {
  switch (suit) {
    case 'wands': return wands;
    case 'cups': return cups;
    case 'swords': return swords;
    case 'pentacles': return pentacles;
  }
};
export const getCardById = (id: string): TarotCard | undefined => tarotDeck.find(card => card.id === id);

export type JourneyStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const TOTAL_STEPS = 7;

export interface StepMeta {
  step: JourneyStep;
  title: string;
  chapterLabel: string;
  musicMood: 'emotional' | 'celebration';
}

export const STEP_METADATA: Record<JourneyStep, StepMeta> = {
  1: {
    step: 1,
    title: 'A Mysterious Welcome',
    chapterLabel: 'Chapter I',
    musicMood: 'emotional',
  },
  2: {
    step: 2,
    title: 'How Special Are You?',
    chapterLabel: 'Chapter II',
    musicMood: 'emotional',
  },
  3: {
    step: 3,
    title: 'A Little Emotional Moment',
    chapterLabel: 'Chapter III',
    musicMood: 'emotional',
  },
  4: {
    step: 4,
    title: 'Memories & Feelings',
    chapterLabel: 'Chapter IV',
    musicMood: 'emotional',
  },
  5: {
    step: 5,
    title: 'A Heartfelt Letter',
    chapterLabel: 'Chapter V',
    musicMood: 'emotional',
  },
  6: {
    step: 6,
    title: 'The Birthday Reveal',
    chapterLabel: 'Chapter VI',
    musicMood: 'celebration',
  },
  7: {
    step: 7,
    title: 'Final Blessings',
    chapterLabel: 'Chapter VII',
    musicMood: 'celebration',
  },
};

export interface MemoryItem {
  id: string;
  src: string | null;
  caption: string;
  subtitle: string;
  aspect: 'portrait' | 'landscape';
  isUserUploaded?: boolean;
}

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'memory-1',
    src: '/assets/aistudio/image_3f0d4641.png',
    caption: 'The unforgettable moments.',
    subtitle: 'Standing side by side, always having each other’s back',
    aspect: 'portrait',
  },
  {
    id: 'memory-2',
    src: '/assets/aistudio/image_d33c58a5.png',
    caption: 'Forever brothers, forever friends.',
    subtitle: 'Celebrations that turn into stories we carry for life',
    aspect: 'landscape',
  },
  {
    id: 'memory-3',
    src: null,
    caption: 'Our crazy memories.',
    subtitle: 'Add another favorite photo of us together',
    aspect: 'landscape',
  },
  {
    id: 'memory-4',
    src: null,
    caption: "The laughter we'll never forget.",
    subtitle: 'Upload a candid moment you treasure',
    aspect: 'portrait',
  },
];

export const EMOTIONAL_LINES: readonly string[] = [
  'Thank you for being there.',
  'Thank you for all the memories.',
  'Thank you for the laughter and endless moments.',
  'And most importantly, thank you for being my brother.',
];

export const LETTER_PARAGRAPHS: readonly string[] = [
  'Dear Brother,',
  "Words can never completely explain how much you mean to me. We've shared countless memories, laughed over silly things, experienced different moments and created stories that will stay with us forever.",
  "No matter where life takes us, you'll always have a special place in my heart.",
  'I pray that Allah blesses you with endless happiness, good health, success, peace and everything your heart wishes for.',
  "Never stop smiling, never stop dreaming and always remember that I'll be there for you.",
  'Love you, Brother! ❤️',
];

export const FINAL_BLESSINGS_PARAGRAPHS: readonly string[] = [
  'May Allah grant you a life full of happiness, success, good health, endless opportunities and beautiful memories.',
  'May every coming year be better than the last.',
  'Keep shining, keep smiling and keep winning!',
  'Happy Birthday Once Again, My Brother! ❤️',
];

export function clampStep(value: number): JourneyStep {
  if (!Number.isFinite(value)) return 1;
  const rounded = Math.round(value);
  if (rounded < 1) return 1;
  if (rounded > TOTAL_STEPS) return TOTAL_STEPS as JourneyStep;
  return rounded as JourneyStep;
}

export function getNextStep(current: JourneyStep): JourneyStep {
  return current < TOTAL_STEPS ? ((current + 1) as JourneyStep) : current;
}

export function getPreviousStep(current: JourneyStep): JourneyStep {
  return current > 1 ? ((current - 1) as JourneyStep) : current;
}

export function calculateProgressPercent(step: JourneyStep): number {
  return Math.round((step / TOTAL_STEPS) * 100);
}

export function parseInitialStepFromSearch(search: string): JourneyStep {
  if (!search) return 1;
  const params = new URLSearchParams(search);
  const stepParam = params.get('step');
  if (stepParam) {
    const parsed = Number(stepParam);
    if (!Number.isNaN(parsed)) {
      return clampStep(parsed);
    }
  }
  if (params.get('autostart') === '1') {
    return 4;
  }
  return 1;
}

export function updateMemoryPhoto(
  memories: MemoryItem[],
  id: string,
  newSrc: string
): MemoryItem[] {
  if (!newSrc.trim()) return memories;
  return memories.map((item) =>
    item.id === id
      ? {
          ...item,
          src: newSrc,
          isUserUploaded: true,
        }
      : item
  );
}

export function areAllCandlesBlown(candles: boolean[]): boolean {
  return candles.length > 0 && candles.every((lit) => !lit);
}

export function createInitialCandles(count = 5): boolean[] {
  return Array.from({ length: count }, () => true);
}

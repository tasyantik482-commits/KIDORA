import { QuestionItem, QuestionOption, QuestionVisualAid } from '../types/game';

const TONES: Array<'sky' | 'mint' | 'yellow' | 'orange' | 'purple'> = [
  'sky',
  'mint',
  'yellow',
  'orange',
  'purple',
];

export function shuffleList<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function pickRandomQuestions(bank: QuestionItem[], count = 10): QuestionItem[] {
  if (bank.length <= count) {
    return shuffleList(bank);
  }
  return shuffleList(bank).slice(0, count);
}

export function buildTextOptions(
  correctLabel: string,
  wrongLabels: string[],
  visualType?: QuestionOption['visualType']
): QuestionOption[] {
  const uniqueWrong = wrongLabels.filter((w) => w !== correctLabel).slice(0, 3);
  const all = shuffleList([
    { label: correctLabel, isCorrect: true },
    ...uniqueWrong.map((label) => ({ label, isCorrect: false })),
  ]);
  return all.map((item, idx) => ({
    id: `opt-${idx}-${item.label}`,
    label: item.label,
    visualType,
    colorTone: TONES[idx % TONES.length],
    isCorrect: item.isCorrect,
  }));
}

export function buildScatterOptions(
  target: string,
  distractors: string[],
  visualType: QuestionOption['visualType']
): QuestionOption[] {
  const pool = shuffleList([
    { label: target, isCorrect: true },
    ...distractors
      .filter((d) => d !== target)
      .slice(0, 5)
      .map((label) => ({ label, isCorrect: false })),
  ]);
  return pool.map((item, idx) => ({
    id: `sc-${idx}-${item.label}`,
    label: item.label,
    visualType,
    colorTone: TONES[idx % TONES.length],
    isCorrect: item.isCorrect,
  }));
}

export function buildPictureOptions(
  correct: { key: string; label: string },
  wrongs: Array<{ key: string; label: string }>,
  showLabels = false
): QuestionOption[] {
  const all = shuffleList([
    { ...correct, isCorrect: true },
    ...wrongs
      .filter((w) => w.key !== correct.key)
      .slice(0, 3)
      .map((w) => ({ ...w, isCorrect: false })),
  ]);
  return all.map((item, idx) => ({
    id: `pic-${idx}-${item.key}`,
    label: showLabels ? item.label : '',
    visualType: 'picture-card',
    visualKey: item.key,
    colorTone: TONES[idx % TONES.length],
    isCorrect: item.isCorrect,
  }));
}

export function makeSelectQ(params: {
  id: string;
  prompt: string;
  hint: string;
  explanation: string;
  voicePrompt?: string;
  options: QuestionOption[];
  visualAid?: QuestionVisualAid;
}): QuestionItem {
  return {
    id: params.id,
    prompt: params.prompt,
    hint: params.hint,
    explanation: params.explanation,
    voicePrompt: params.voicePrompt || params.prompt,
    mode: 'select',
    visualAid: params.visualAid,
    options: params.options,
  };
}

export function makeScatterQ(params: {
  id: string;
  prompt: string;
  hint: string;
  explanation: string;
  voicePrompt?: string;
  target: string;
  distractors: string[];
  visualType: QuestionOption['visualType'];
  visualAid?: QuestionVisualAid;
}): QuestionItem {
  return {
    id: params.id,
    prompt: params.prompt,
    hint: params.hint,
    explanation: params.explanation,
    voicePrompt: params.voicePrompt || params.prompt,
    mode: 'scatter',
    visualAid: params.visualAid,
    options: buildScatterOptions(params.target, params.distractors, params.visualType),
  };
}

export function makeWordQ(params: {
  id: string;
  prompt: string;
  hint: string;
  explanation: string;
  targetWord: string;
  extraLetters?: string[];
  pictureKey?: string;
}): QuestionItem {
  const letters = params.targetWord.split('');
  const extras = (params.extraLetters || []).slice(0, 2);
  const pool = shuffleList([...letters, ...extras]);
  return {
    id: params.id,
    prompt: params.prompt,
    hint: params.hint,
    explanation: params.explanation,
    voicePrompt: params.prompt,
    mode: 'build-word',
    targetWord: params.targetWord,
    letterPool: pool,
    visualAid: params.pictureKey ? { kind: 'word-picture', pictureKey: params.pictureKey } : undefined,
    options: [],
  };
}

export function makeSequenceQ(params: {
  id: string;
  prompt: string;
  hint: string;
  explanation: string;
  targetSequence: string[];
  pictureKey?: string;
}): QuestionItem {
  // Ensure scrambled sequence is never identical to targetSequence if length >= 2
  let scrambled = shuffleList(params.targetSequence);
  if (params.targetSequence.length >= 2 && scrambled.join('|') === params.targetSequence.join('|')) {
    scrambled = [...params.targetSequence.slice(1), params.targetSequence[0]];
  }
  return {
    id: params.id,
    prompt: params.prompt,
    hint: params.hint,
    explanation: params.explanation,
    voicePrompt: params.prompt,
    mode: 'build-sequence',
    targetSequence: params.targetSequence,
    sequencePool: scrambled,
    visualAid: params.pictureKey ? { kind: 'word-picture', pictureKey: params.pictureKey } : undefined,
    options: [],
  };
}

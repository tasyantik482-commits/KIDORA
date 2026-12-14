export type AppPage =
  | 'home'
  | 'categories'
  | 'bahasa-menu'
  | 'math-menu'
  | 'knowledge-menu'
  | 'adventure'
  | 'level-select'
  | 'play'
  | 'results'
  | 'guide'
  | 'about';

export type CategoryId = 'bahasa' | 'matematika' | 'pengetahuan';

export type DifficultyLevel = 'Mudah' | 'Sedang' | 'Menantang';

export type MascotMood = 'idle' | 'greeting' | 'happy' | 'thinking' | 'celebration';

export type HandGestureMode = 'point' | 'pinch' | 'open_palm' | 'drag';

export type GameMechanicType =
  | 'hunt-letter'
  | 'guess-picture'
  | 'build-word'
  | 'syllable'
  | 'reading'
  | 'sentence'
  | 'hunt-number'
  | 'count-objects'
  | 'visual-math'
  | 'shape-2d'
  | 'shape-3d'
  | 'fraction'
  | 'pattern'
  | 'knowledge';

export type CountableObjectKey =
  | 'apple'
  | 'banana'
  | 'orange'
  | 'star'
  | 'duck'
  | 'book'
  | 'ball'
  | 'car'
  | 'leaf';

export interface GameLevelInfo {
  levelNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  description: string;
  difficultyLabel: string;
  difficultyMeter: number;
  accentColor: 'mint' | 'sky' | 'yellow' | 'orange' | 'purple';
  iconKind: 'sprout' | 'compass' | 'rocket' | 'crown' | 'trophy';
}

export interface GameCatalogItem {
  id: string;
  category: CategoryId;
  title: string;
  shortDesc: string;
  difficulty: DifficultyLevel;
  mechanic: GameMechanicType;
  accent: 'sky' | 'mint' | 'yellow' | 'orange' | 'purple';
  artKind: string;
}

export interface QuestionOption {
  id: string;
  label: string;
  subLabel?: string;
  visualType?:
    | 'letter-block'
    | 'number-token'
    | 'picture-card'
    | 'shape-2d'
    | 'shape-3d'
    | 'fraction-pie'
    | 'word-card';
  visualKey?: string;
  colorTone?: 'sky' | 'mint' | 'yellow' | 'orange' | 'purple';
  isCorrect: boolean;
}

export interface QuestionVisualAid {
  kind:
    | 'addition-apples'
    | 'subtraction-apples'
    | 'count-apples'
    | 'compare-groups'
    | 'division-baskets'
    | 'reading-passage'
    | 'pattern-sequence'
    | 'fraction-prompt'
    | 'word-picture'
    | 'clue-cards'
    | 'multiplication-groups';
  objectKey?: CountableObjectKey;
  rightObjectKey?: CountableObjectKey;
  leftLabel?: string;
  rightLabel?: string;
  leftCount?: number;
  rightCount?: number;
  totalCount?: number;
  passageTitle?: string;
  passageBody?: string;
  sequenceItems?: string[];
  fractionNum?: number;
  fractionDen?: number;
  pictureKey?: string;
  groupSize?: number;
  groups?: number;
  clues?: string[];
}

export interface QuestionItem {
  id: string;
  prompt: string;
  hint: string;
  explanation: string;
  voicePrompt: string;
  mode: 'select' | 'scatter' | 'build-word' | 'build-sequence';
  targetWord?: string;
  letterPool?: string[];
  targetSequence?: string[];
  sequencePool?: string[];
  visualAid?: QuestionVisualAid;
  options: QuestionOption[];
}

export interface GameSessionResult {
  gameId: string;
  gameTitle: string;
  category: CategoryId;
  levelNumber: number;
  score: number;
  correctCount: number;
  wrongCount: number;
  starsEarned: number;
  durationSeconds: number;
}

export interface SoundSettings {
  sfxEnabled: boolean;
  voiceEnabled: boolean;
  volume: number;
}

export interface PlayerProgress {
  totalStars: number;
  levelStars: Record<string, number>;
  levelScores: Record<string, number>;
  lastGameId?: string;
}

export interface AdventureNode {
  id: string;
  stepNumber: number;
  title: string;
  subtitle: string;
  gameId: string;
  category: CategoryId;
  levelNumber: number;
}

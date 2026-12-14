import {
  ArrowLeft,
  CheckCircle2,
  Compass,
  Crown,
  Play,
  Rocket,
  Sprout,
  Star,
  Trophy,
} from 'lucide-react';
import { GAME_LEVELS } from '../data/games';
import { AppPage, GameCatalogItem, GameLevelInfo, PlayerProgress } from '../types/game';
import { GameCardArt } from './GameArtwork';

interface LevelSelectViewProps {
  game: GameCatalogItem;
  selectedLevel: number;
  onChangeLevel: (level: number) => void;
  onStartPlay: (levelNumber: number) => void;
  onBack: (page: AppPage) => void;
  progress: PlayerProgress;
}

const ACCENT_MAP: Record<
  GameLevelInfo['accentColor'],
  { cardBg: string; iconBg: string; btn: string; bar: string; numBadge: string }
> = {
  mint: {
    cardBg: 'border-emerald-200 hover:border-emerald-400',
    iconBg: 'bg-emerald-100 text-emerald-600',
    btn: 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700',
    bar: 'bg-emerald-500',
    numBadge: 'text-emerald-700',
  },
  sky: {
    cardBg: 'border-sky-200 hover:border-sky-400',
    iconBg: 'bg-sky-100 text-sky-600',
    btn: 'bg-sky-500 hover:bg-sky-400 border-sky-700',
    bar: 'bg-sky-500',
    numBadge: 'text-sky-700',
  },
  yellow: {
    cardBg: 'border-amber-200 hover:border-amber-400',
    iconBg: 'bg-amber-100 text-amber-600',
    btn: 'bg-amber-500 hover:bg-amber-400 border-amber-700',
    bar: 'bg-amber-500',
    numBadge: 'text-amber-700',
  },
  orange: {
    cardBg: 'border-orange-200 hover:border-orange-400',
    iconBg: 'bg-orange-100 text-orange-600',
    btn: 'bg-orange-500 hover:bg-orange-400 border-orange-700',
    bar: 'bg-orange-500',
    numBadge: 'text-orange-700',
  },
  purple: {
    cardBg: 'border-violet-200 hover:border-violet-400',
    iconBg: 'bg-violet-100 text-violet-600',
    btn: 'bg-violet-500 hover:bg-violet-400 border-violet-700',
    bar: 'bg-violet-500',
    numBadge: 'text-violet-700',
  },
};

function LevelBadgeIcon({ kind, className }: { kind: GameLevelInfo['iconKind']; className?: string }) {
  switch (kind) {
    case 'sprout':
      return <Sprout className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'trophy':
    default:
      return <Trophy className={className} />;
  }
}

export function LevelSelectView({
  game,
  selectedLevel,
  onChangeLevel,
  onStartPlay,
  onBack,
  progress,
}: LevelSelectViewProps) {
  const backTarget: AppPage =
    game.category === 'bahasa'
      ? 'bahasa-menu'
      : game.category === 'matematika'
        ? 'math-menu'
        : 'knowledge-menu';

  const categoryLabel =
    game.category === 'bahasa'
      ? 'Dunia Bahasa'
      : game.category === 'matematika'
        ? 'Dunia Matematika'
        : 'Dunia Pengetahuan';

  const completedCount = GAME_LEVELS.filter(
    (lvl) => (progress.levelStars[`${game.id}:${lvl.levelNumber}`] || 0) > 0
  ).length;
  const gameStars = GAME_LEVELS.reduce(
    (sum, lvl) => sum + (progress.levelStars[`${game.id}:${lvl.levelNumber}`] || 0),
    0
  );

  return (
    <div className="flex flex-col gap-5 pb-4">
      {/* Top Bar + Selected Game Summary */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onBack(backTarget)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-sky-200 text-slate-700 hover:text-sky-800 font-bold text-xs sm:text-sm shadow-xs toy-btn cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Daftar Permainan
          </button>

          <p className="text-xs sm:text-sm font-bold text-emerald-700">
            Semua Level Terbuka · Pilih level mana saja untuk mulai belajar
          </p>
        </div>

        <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-sky-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-24 h-20 rounded-2xl bg-sky-50 flex items-center justify-center shrink-0 p-2 overflow-hidden">
              <div className="scale-75 origin-center">
                <GameCardArt artKind={game.artKind} />
              </div>
            </div>
            <div className="space-y-1 min-w-0">
              <div className="text-xs font-bold text-sky-600">
                KIDORA · {categoryLabel}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 truncate">
                {game.title}
              </h1>
              <p className="text-slate-600 text-xs sm:text-sm">{game.shortDesc}</p>
            </div>
          </div>

          {/* Game Progress Meter (Informational Only) */}
          <div className="w-full md:w-64 bg-sky-50/80 rounded-2xl p-4 border border-sky-100 space-y-1.5 shrink-0">
            <div className="flex items-center justify-between text-xs font-bold text-slate-600">
              <span>Pencapaian Level</span>
              <span className="tabular-nums">{completedCount} / 5 Dimainkan</span>
            </div>
            <div className="h-2.5 bg-white rounded-full overflow-hidden border border-sky-200 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-sky-500 rounded-full transition-all duration-300"
                style={{ width: `${(completedCount / 5) * 100}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-amber-700">
              <span>Total Bintang</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                {gameStars} / 15
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* All 5 Levels Open & Selectable */}
      <section aria-labelledby="choose-level-heading" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="choose-level-heading" className="font-display text-xl sm:text-2xl font-bold text-slate-800">
            Pilih Level (1 – 5)
          </h2>
          <p className="text-xs text-slate-500">
            Bebas memilih tingkat kesulitan sesuai kebutuhan belajarmu
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
          {GAME_LEVELS.map((lvl) => {
            const stars = progress.levelStars[`${game.id}:${lvl.levelNumber}`] || 0;
            const bestScore = progress.levelScores[`${game.id}:${lvl.levelNumber}`] || 0;
            const isSelected = selectedLevel === lvl.levelNumber;
            const style = ACCENT_MAP[lvl.accentColor];

            return (
              <div
                key={lvl.levelNumber}
                onClick={() => onChangeLevel(lvl.levelNumber)}
                className={`relative rounded-3xl p-4 sm:p-5 border-2 border-b-4 transition-all flex flex-col justify-between gap-4 bg-white ${style.cardBg} shadow-sm hover:shadow-md cursor-pointer ${
                  isSelected ? 'ring-4 ring-sky-300' : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Top Row: Icon + Stars */}
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-12 h-12 rounded-2xl border-b-4 border-black/10 flex items-center justify-center shadow-xs shrink-0 ${style.iconBg}`}
                    >
                      <LevelBadgeIcon kind={lvl.iconKind} className="w-6 h-6" />
                    </div>

                    <div className="flex flex-col items-end gap-1">
                      <div className="flex items-center gap-0.5" aria-label={`${stars} dari 3 bintang`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-4 h-4 ${
                              s <= stars ? 'fill-amber-400 text-amber-500' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                      {bestScore > 0 && (
                        <span className="text-[11px] font-bold text-sky-700 tabular-nums">
                          Skor: {bestScore}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Level Number, Difficulty Name & Description */}
                  <div className="space-y-1">
                    <p className={`text-xs font-bold tabular-nums ${style.numBadge}`}>
                      Level {lvl.levelNumber}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display text-xl font-bold leading-tight text-slate-800">
                        {lvl.subtitle}
                      </h3>
                      {stars > 0 && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs leading-snug text-slate-600">{lvl.description}</p>
                  </div>

                  {/* Difficulty Indicator Bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold">
                      <span className="text-slate-500">Kesulitan</span>
                      <span className="text-slate-700">{lvl.difficultyLabel}</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {[1, 2, 3, 4, 5].map((pip) => (
                        <div
                          key={pip}
                          className={`h-1.5 rounded-full ${
                            pip <= lvl.difficultyMeter ? style.bar : 'bg-slate-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Always-Open Action Button */}
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onChangeLevel(lvl.levelNumber);
                      onStartPlay(lvl.levelNumber);
                    }}
                    className={`w-full py-2.5 rounded-xl border-b-4 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 toy-btn cursor-pointer whitespace-nowrap ${style.btn}`}
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    {stars > 0 ? 'Main Lagi' : 'Mulai Level'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import { ArrowLeft, ChevronLeft, ChevronRight, Play, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BAHASA_GAMES, KNOWLEDGE_GAMES, MATH_GAMES } from '../data/games';
import { AppPage, CategoryId, DifficultyLevel, GameCatalogItem, PlayerProgress } from '../types/game';
import { GameCardArt } from './GameArtwork';

interface GameCatalogViewProps {
  category: CategoryId;
  onNavigate: (page: AppPage) => void;
  onSelectGame: (game: GameCatalogItem) => void;
  progress: PlayerProgress;
}

type DifficultyFilter = 'all' | DifficultyLevel;

const PAGE_SIZE = 8;

const ACCENT_STYLES: Record<GameCatalogItem['accent'], { bg: string; btn: string }> = {
  sky: { bg: 'bg-sky-50', btn: 'bg-sky-500 hover:bg-sky-400 border-sky-700' },
  mint: { bg: 'bg-emerald-50', btn: 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700' },
  yellow: { bg: 'bg-amber-50', btn: 'bg-amber-500 hover:bg-amber-400 border-amber-700' },
  orange: { bg: 'bg-orange-50', btn: 'bg-orange-500 hover:bg-orange-400 border-orange-700' },
  purple: { bg: 'bg-violet-50', btn: 'bg-violet-500 hover:bg-violet-400 border-violet-700' },
};

export function GameCatalogView({
  category,
  onNavigate,
  onSelectGame,
  progress,
}: GameCatalogViewProps) {
  const [diffFilter, setDiffFilter] = useState<DifficultyFilter>('all');
  const [pageIdx, setPageIdx] = useState(0);

  useEffect(() => {
    setDiffFilter('all');
    setPageIdx(0);
  }, [category]);

  const games =
    category === 'bahasa'
      ? BAHASA_GAMES
      : category === 'matematika'
        ? MATH_GAMES
        : KNOWLEDGE_GAMES;

  const filteredGames =
    diffFilter === 'all' ? games : games.filter((g) => g.difficulty === diffFilter);

  const totalPages = Math.max(1, Math.ceil(filteredGames.length / PAGE_SIZE));
  const safePageIdx = Math.min(pageIdx, totalPages - 1);
  const visibleGames = filteredGames.slice(safePageIdx * PAGE_SIZE, (safePageIdx + 1) * PAGE_SIZE);

  const getGameProgress = (gameId: string) => {
    let completed = 0;
    let totalStars = 0;
    for (let lvl = 1; lvl <= 5; lvl++) {
      const s = progress.levelStars[`${gameId}:${lvl}`] || 0;
      if (s > 0) completed += 1;
      totalStars += s;
    }
    return { completed, totalStars };
  };

  const title =
    category === 'bahasa'
      ? 'Dunia Bahasa'
      : category === 'matematika'
        ? 'Dunia Matematika'
        : 'Dunia Pengetahuan';

  const subtitle =
    category === 'bahasa'
      ? '8 permainan huruf, suku kata, gambar & cerita'
      : category === 'matematika'
        ? '11 permainan berhitung, operasi bilangan & geometri'
        : '6 permainan alam, hewan, tata surya & budaya';

  return (
    <div className="flex flex-col gap-5 pb-2">
      {/* Compact Header & Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => onNavigate('categories')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-slate-700 hover:text-sky-800 font-bold text-xs sm:text-sm shadow-xs toy-btn cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            Kategori
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-800 truncate">
              {title}
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">{subtitle}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Difficulty segmented filter tabs */}
          <div className="flex items-center gap-1 p-1 bg-white border border-sky-100 rounded-xl shadow-xs">
            {[
              { id: 'all' as DifficultyFilter, label: 'Semua' },
              { id: 'Mudah' as DifficultyFilter, label: 'Mudah' },
              { id: 'Sedang' as DifficultyFilter, label: 'Sedang' },
              { id: 'Menantang' as DifficultyFilter, label: 'Menantang' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setDiffFilter(tab.id);
                  setPageIdx(0);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  diffFilter === tab.id
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-sky-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Page switcher when > 8 games (e.g., Math World) so everything fits in 1 screen */}
          {totalPages > 1 && (
            <div className="flex items-center gap-1 p-1 bg-white border border-sky-100 rounded-xl shadow-xs">
              <button
                type="button"
                disabled={safePageIdx === 0}
                onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
                aria-label="Halaman sebelumnya"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:bg-sky-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPageIdx(idx)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold tabular-nums cursor-pointer ${
                    safePageIdx === idx
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-600 hover:bg-sky-50'
                  }`}
                >
                  Hal {idx + 1}
                </button>
              ))}
              <button
                type="button"
                disabled={safePageIdx === totalPages - 1}
                onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
                aria-label="Halaman berikutnya"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:bg-sky-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Clean Grid */}
      <div
        className={`grid gap-4 items-stretch ${
          visibleGames.length <= 6
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {visibleGames.map((game) => {
          const style = ACCENT_STYLES[game.accent];
          const stats = getGameProgress(game.id);
          return (
            <article
              key={game.id}
              className="bg-white rounded-3xl border-2 border-sky-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden"
            >
              <div className="flex-1 flex flex-col">
                <div className={`${style.bg} h-24 xl:h-28 px-4 flex items-center justify-center border-b border-slate-100 overflow-hidden shrink-0`}>
                  <div className="scale-75 xl:scale-90 origin-center">
                    <GameCardArt artKind={game.artKind} />
                  </div>
                </div>

                <div className="p-3.5 space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                    <span>
                      Level {stats.completed}/5 · {game.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1 text-amber-600 tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {stats.totalStars}/15
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-slate-800 leading-tight truncate">
                    {game.title}
                  </h2>

                  <p className="text-xs text-slate-600 leading-snug line-clamp-2">
                    {game.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-3.5 pb-3.5 pt-1 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectGame(game)}
                  className={`w-full py-2.5 rounded-xl ${style.btn} border-b-4 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 toy-btn cursor-pointer whitespace-nowrap`}
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  PILIH LEVEL
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

import { ArrowLeft, Compass, Play, Star } from 'lucide-react';
import { ADVENTURE_NODES, ALL_GAMES } from '../data/games';
import { AdventureNode, AppPage, GameCatalogItem, PlayerProgress } from '../types/game';
import { MascotKoko } from './MascotKoko';

interface AdventureMapViewProps {
  onNavigate: (page: AppPage) => void;
  onLaunchMission: (game: GameCatalogItem, levelNumber: number) => void;
  progress: PlayerProgress;
}

export function AdventureMapView({
  onNavigate,
  onLaunchMission,
  progress,
}: AdventureMapViewProps) {
  const handleStartNode = (node: AdventureNode) => {
    const game = ALL_GAMES.find((g) => g.id === node.gameId) || ALL_GAMES[0];
    onLaunchMission(game, node.levelNumber);
  };

  return (
    <div className="flex flex-col gap-4 pb-2">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 shrink-0">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-slate-700 hover:text-sky-800 font-bold text-xs sm:text-sm shadow-xs toy-btn cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 tabular-nums">
          <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
          Total Bintang: {progress.totalStars}
        </div>
      </div>

      {/* Compact Adventure Hero Banner */}
      <div className="shrink-0 bg-gradient-to-r from-sky-500 via-sky-400 to-emerald-400 rounded-3xl px-6 py-4 text-white shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-100">
            <Compass className="w-4 h-4" />
            KIDORA · Jalur Misi Matematika, Bahasa &amp; Pengetahuan
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold">
            Peta Petualangan Ilmu
          </h1>
          <p className="text-sky-50 text-xs sm:text-sm">
            Ikuti pos 1 hingga pos 8 bersama Koko dari Level Pemula hingga puncak Master!
          </p>
        </div>

        <div className="hidden md:block shrink-0">
          <MascotKoko mood="greeting" size="sm" />
        </div>
      </div>

      {/* 8-Node 2x4 Path Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {ADVENTURE_NODES.map((node) => {
          const key = `${node.gameId}:${node.levelNumber}`;
          const earnedStars = progress.levelStars[key] || 0;
          const catLabel =
            node.category === 'bahasa'
              ? 'Dunia Bahasa'
              : node.category === 'matematika'
                ? 'Dunia Matematika'
                : 'Dunia Pengetahuan';
          const btnClass =
            node.category === 'bahasa'
              ? 'bg-violet-500 hover:bg-violet-400 border-violet-700'
              : node.category === 'matematika'
                ? 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700'
                : 'bg-orange-500 hover:bg-orange-400 border-orange-700';
          const badgeBg =
            earnedStars > 0
              ? 'bg-amber-400 text-amber-950'
              : node.category === 'bahasa'
                ? 'bg-violet-500 text-white'
                : node.category === 'matematika'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-orange-500 text-white';

          return (
            <div
              key={node.id}
              className="bg-white rounded-3xl p-4 border-2 border-sky-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-xl font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums ${badgeBg}`}
                    >
                      {node.stepNumber}
                    </span>
                    <span className="text-[11px] font-bold text-slate-500 truncate">
                      {catLabel}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 tabular-nums shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {earnedStars}/3
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-lg font-bold text-slate-800 leading-tight truncate">
                    {node.title}
                  </h2>
                  <p className="text-xs text-slate-600 line-clamp-1">{node.subtitle}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleStartNode(node)}
                className={`w-full py-2.5 rounded-xl border-b-4 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-1.5 toy-btn cursor-pointer whitespace-nowrap ${btnClass}`}
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                Mainkan Misi
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

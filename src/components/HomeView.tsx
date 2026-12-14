import { ArrowRight, BookOpen, Calculator, Compass, Globe2, Hand, Play, Star } from 'lucide-react';
import { useState } from 'react';
import { ASSET_PATHS, GAME_LEVELS } from '../data/games';
import { AppPage, PlayerProgress } from '../types/game';
import { MascotKoko } from './MascotKoko';

interface HomeViewProps {
  onNavigate: (page: AppPage) => void;
  onQuickSelectLevel: (level: number) => void;
  progress: PlayerProgress;
  onSpeakGreeting: () => void;
}

export function HomeView({
  onNavigate,
  onQuickSelectLevel,
  progress,
  onSpeakGreeting,
}: HomeViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  const completedLevelsCount = Object.values(progress.levelStars).filter((s) => s > 0).length;

  return (
    <div className="flex flex-col gap-5 pb-2">
      {/* Row 1: Hero Dashboard + Mascot Koko Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Hero Card */}
        <div className="lg:col-span-8 min-h-[280px] sm:min-h-[300px] relative overflow-hidden rounded-3xl border-2 border-sky-100 shadow-md bg-gradient-to-br from-sky-500 via-sky-400 to-emerald-300 flex items-center">
          {!heroImgError && (
            <img
              src={ASSET_PATHS.heroBackdrop}
              alt="Taman Bermain Edukasi 3D KIDORA"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-sky-950/80 via-sky-900/60 to-sky-900/25" />

          <div className="relative z-10 w-full px-6 py-5 sm:px-8 sm:py-6 flex flex-col justify-between gap-4 text-white">
            <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-bold text-amber-200">
              <span>KIDORA · Petualangan Penemuan dan Belajar Anak</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-4 h-4 fill-amber-300 text-amber-300" />
                {progress.totalStars} Bintang
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{completedLevelsCount} Level Selesai</span>
            </div>

            <div className="space-y-1.5 max-w-xl">
              <h1 className="font-display text-3xl sm:text-4xl xl:text-5xl font-bold leading-tight text-balance drop-shadow-sm">
                Halo Juara! Ayo Belajar Sambil Bermain
              </h1>
              <p className="text-sm sm:text-base text-sky-50 font-medium leading-snug">
                Jelajahi, Bermain, dan Belajar! Pilih dunia favoritmu dan kumpulkan bintang bersama Koko.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('categories')}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-orange-500 hover:bg-orange-400 border-b-4 border-orange-700 text-white font-display font-bold text-lg shadow-md toy-btn cursor-pointer whitespace-nowrap shrink-0"
              >
                <Play className="w-5 h-5 fill-white" />
                MULAI BERMAIN
              </button>

              <button
                type="button"
                onClick={() => onNavigate('adventure')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/95 hover:bg-white border-b-4 border-sky-200 text-sky-900 font-display font-bold text-sm shadow-sm toy-btn cursor-pointer whitespace-nowrap shrink-0"
              >
                <Compass className="w-4 h-4 text-amber-500" />
                Peta Petualangan
              </button>

              <button
                type="button"
                onClick={() => onNavigate('guide')}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-sky-900/55 hover:bg-sky-900/75 border border-white/30 text-white font-display font-bold text-sm toy-btn cursor-pointer whitespace-nowrap shrink-0"
              >
                <Hand className="w-4 h-4 text-sky-200" />
                Panduan
              </button>
            </div>
          </div>
        </div>

        {/* Mascot 3D & Player Summary Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl border-2 border-sky-100 shadow-sm px-5 py-4 flex flex-col items-center justify-between gap-2">
          <MascotKoko
            mood="greeting"
            use3DRender
            size="md"
            message="Halo teman-teman, ayo belajar bersama!"
            onSpeak={onSpeakGreeting}
          />
          <div className="w-full pt-2 border-t border-sky-100 flex items-center justify-between text-xs font-bold text-slate-600 tabular-nums">
            <span>Sistem 5 Level</span>
            <span className="text-sky-700">Pemula hingga Master</span>
          </div>
        </div>
      </section>

      {/* Row 2: 3 Category Cards (Math, Language, Knowledge) */}
      <section aria-labelledby="worlds-heading" className="shrink-0">
        <h2 id="worlds-heading" className="sr-only">
          Pilih Dunia Belajar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {/* 1. Dunia Matematika */}
          <button
            type="button"
            onClick={() => onNavigate('math-menu')}
            className="group text-left bg-white rounded-3xl p-4 sm:p-5 border-2 border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all toy-btn cursor-pointer flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-emerald-600">11 Permainan · Level 1–5</p>
                <h3 className="font-display text-xl font-bold text-slate-800 truncate">
                  Dunia Matematika
                </h3>
                <p className="text-xs text-slate-600 line-clamp-1">
                  Berhitung, operasi angka, bangun ruang &amp; pecahan.
                </p>
              </div>
            </div>
            <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* 2. Dunia Bahasa */}
          <button
            type="button"
            onClick={() => onNavigate('bahasa-menu')}
            className="group text-left bg-white rounded-3xl p-4 sm:p-5 border-2 border-violet-100 hover:border-violet-300 shadow-sm hover:shadow-md transition-all toy-btn cursor-pointer flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-violet-600">8 Permainan · Level 1–5</p>
                <h3 className="font-display text-xl font-bold text-slate-800 truncate">
                  Dunia Bahasa
                </h3>
                <p className="text-xs text-slate-600 line-clamp-1">
                  Huruf A–Z, suku kata, gambar, dan membaca cerita.
                </p>
              </div>
            </div>
            <span className="w-9 h-9 rounded-xl bg-violet-50 text-violet-600 group-hover:bg-violet-500 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>

          {/* 3. Dunia Pengetahuan */}
          <button
            type="button"
            onClick={() => onNavigate('knowledge-menu')}
            className="group text-left bg-white rounded-3xl p-4 sm:p-5 border-2 border-orange-100 hover:border-orange-300 shadow-sm hover:shadow-md transition-all toy-btn cursor-pointer flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                <Globe2 className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-orange-600">6 Permainan · Level 1–5</p>
                <h3 className="font-display text-xl font-bold text-slate-800 truncate">
                  Dunia Pengetahuan
                </h3>
                <p className="text-xs text-slate-600 line-clamp-1">
                  Hewan, alam, tata surya, profesi &amp; budaya Nusantara.
                </p>
              </div>
            </div>
            <span className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </section>

      {/* Row 3: Compact 5-Level Quick Progress Bar */}
      <section
        aria-labelledby="levels-heading"
        className="bg-white rounded-2xl px-5 py-3.5 border-2 border-sky-100 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3"
      >
        <div className="shrink-0">
          <h2 id="levels-heading" className="font-display text-base font-bold text-slate-800">
            Tingkatan Level KIDORA
          </h2>
          <p className="text-xs text-slate-500">Semua level terbuka · Pilih bebas</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 flex-1 lg:max-w-4xl">
          {GAME_LEVELS.map((lvl) => (
            <button
              key={lvl.levelNumber}
              type="button"
              onClick={() => onQuickSelectLevel(lvl.levelNumber)}
              className="px-3 py-2 rounded-xl bg-sky-50/80 hover:bg-sky-100 border border-sky-200 text-left transition-colors toy-btn cursor-pointer"
            >
              <p className="text-[11px] font-bold text-sky-600 tabular-nums">
                Level {lvl.levelNumber}
              </p>
              <p className="font-display font-bold text-xs sm:text-sm text-sky-950 truncate">
                {lvl.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

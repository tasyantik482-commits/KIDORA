import { ArrowLeft, BookOpen, Calculator, Globe2, Play } from 'lucide-react';
import { useState } from 'react';
import { ASSET_PATHS } from '../data/games';
import { AppPage } from '../types/game';

interface CategoryViewProps {
  onNavigate: (page: AppPage) => void;
}

export function CategoryView({ onNavigate }: CategoryViewProps) {
  const [bahasaErr, setBahasaErr] = useState(false);
  const [mathErr, setMathErr] = useState(false);
  const [knowErr, setKnowErr] = useState(false);

  return (
    <div className="flex flex-col gap-5 pb-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-sky-200 text-slate-700 hover:text-sky-800 font-bold text-xs sm:text-sm shadow-xs toy-btn cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <div className="text-right hidden sm:block">
          <p className="text-xs font-bold text-sky-600">KIDORA · Semua Level Terbuka (Level 1–5)</p>
        </div>
      </div>

      <div className="text-center max-w-2xl mx-auto space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 text-balance">
          Pilih Dunia Pembelajaranmu!
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Jelajahi, Bermain, dan Belajar! Pilih dunia favoritmu dan mainkan level mana saja.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl w-full mx-auto items-stretch">
        {/* Kartu 1: DUNIA MATEMATIKA */}
        <div className="bg-white rounded-3xl border-2 border-emerald-100 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="flex-1 flex flex-col">
            <div className="h-36 sm:h-44 lg:h-48 xl:h-56 bg-gradient-to-br from-emerald-100 to-amber-100 relative overflow-hidden shrink-0">
              {!mathErr ? (
                <img
                  src={ASSET_PATHS.mathWorld}
                  alt="Ilustrasi 3D Dunia Matematika"
                  referrerPolicy="no-referrer"
                  onError={() => setMathErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Calculator className="w-16 h-16 text-emerald-500" />
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-1.5">
              <div className="text-xs font-bold text-emerald-600">
                11 Permainan · Level 1–5
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-800">
                Dunia Matematika
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-snug">
                Ayo berhitung, mengenal bangun ruang, dan pecahkan tantangan angka!
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-5 pb-4 sm:pb-5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('math-menu')}
              className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-b-4 border-emerald-700 text-white font-display font-bold text-base inline-flex items-center justify-center gap-2 toy-btn cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-white" />
              MULAI MATEMATIKA
            </button>
          </div>
        </div>

        {/* Kartu 2: DUNIA BAHASA */}
        <div className="bg-white rounded-3xl border-2 border-violet-100 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="flex-1 flex flex-col">
            <div className="h-36 sm:h-44 lg:h-48 xl:h-56 bg-gradient-to-br from-violet-100 to-sky-100 relative overflow-hidden shrink-0">
              {!bahasaErr ? (
                <img
                  src={ASSET_PATHS.bahasaWorld}
                  alt="Ilustrasi 3D Dunia Bahasa"
                  referrerPolicy="no-referrer"
                  onError={() => setBahasaErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <BookOpen className="w-16 h-16 text-violet-500" />
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-1.5">
              <div className="text-xs font-bold text-violet-600">
                8 Permainan · Level 1–5
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-800">
                Dunia Bahasa
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-snug">
                Ayo mengenal huruf A-Z, menyusun suku kata, dan membaca cerita seru!
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-5 pb-4 sm:pb-5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('bahasa-menu')}
              className="w-full py-3 rounded-2xl bg-violet-500 hover:bg-violet-400 border-b-4 border-violet-700 text-white font-display font-bold text-base inline-flex items-center justify-center gap-2 toy-btn cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-white" />
              MULAI BAHASA
            </button>
          </div>
        </div>

        {/* Kartu 3: DUNIA PENGETAHUAN */}
        <div className="bg-white rounded-3xl border-2 border-orange-100 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="flex-1 flex flex-col">
            <div className="h-36 sm:h-44 lg:h-48 xl:h-56 bg-gradient-to-br from-amber-100 to-sky-100 relative overflow-hidden shrink-0">
              {!knowErr ? (
                <img
                  src={ASSET_PATHS.heroBackdrop}
                  alt="Ilustrasi 3D Dunia Pengetahuan Umum"
                  referrerPolicy="no-referrer"
                  onError={() => setKnowErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Globe2 className="w-16 h-16 text-orange-500" />
                </div>
              )}
            </div>

            <div className="p-4 sm:p-5 space-y-1.5">
              <div className="text-xs font-bold text-orange-600">
                6 Permainan · Level 1–5
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-800">
                Dunia Pengetahuan
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm leading-snug">
                Kenali hewan, alam, antariksa, profesi, dan budaya Nusantara!
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-5 pb-4 sm:pb-5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('knowledge-menu')}
              className="w-full py-3 rounded-2xl bg-orange-500 hover:bg-orange-400 border-b-4 border-orange-700 text-white font-display font-bold text-base inline-flex items-center justify-center gap-2 toy-btn cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-white" />
              MULAI PENGETAHUAN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

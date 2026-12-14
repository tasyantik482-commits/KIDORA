import { ArrowLeft, BookOpen, Calculator, Compass, Hand, Play, Sparkles } from 'lucide-react';
import { AppPage } from '../types/game';
import { BrandLogoMark } from './GameArtwork';
import { MascotKoko } from './MascotKoko';

interface AboutViewProps {
  onNavigate: (page: AppPage) => void;
  onReplaySplash: () => void;
}

export function AboutView({ onNavigate, onReplaySplash }: AboutViewProps) {
  return (
    <div className="flex flex-col gap-5 pb-2">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-slate-700 hover:text-sky-800 font-bold text-xs sm:text-sm shadow-xs toy-btn cursor-pointer whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>

        <p className="text-xs font-bold text-sky-700 hidden sm:block">
          Tentang Aplikasi KIDORA
        </p>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Brand Info + 4 Feature Summary Tiles */}
        <section className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-6 border-2 border-sky-100 shadow-sm flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <BrandLogoMark className="w-11 h-11 shrink-0" />
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-sky-900">
                  KID<span className="text-orange-500">ORA</span>
                </h1>
                <p className="text-xs sm:text-sm font-bold text-sky-700">
                  Petualangan Penemuan dan Belajar Anak · Jelajahi, Bermain, dan Belajar!
                </p>
              </div>
            </div>

            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              KIDORA adalah aplikasi game edukasi interaktif bernuansa 3D kartun yang ceria.
              Anak-anak belajar melalui 5 level bertingkat (Pemula hingga Master) bersama maskot Koko
              serta dukungan antarmuka yang siap integrasi kamera pelacakan tangan.
            </p>
          </div>

          {/* 2x2 Feature Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-sky-50/70 rounded-2xl p-3.5 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <Calculator className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-slate-800">Dunia Matematika</h2>
                <p className="text-xs text-slate-600">11 permainan angka, hitung &amp; geometri.</p>
              </div>
            </div>

            <div className="bg-sky-50/70 rounded-2xl p-3.5 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center shrink-0">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-slate-800">Dunia Bahasa</h2>
                <p className="text-xs text-slate-600">8 permainan huruf, kata &amp; membaca.</p>
              </div>
            </div>

            <div className="bg-sky-50/70 rounded-2xl p-3.5 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-slate-800">5 Level Bertingkat</h2>
                <p className="text-xs text-slate-600">Pemula, Dasar, Menengah, Mahir &amp; Master.</p>
              </div>
            </div>

            <div className="bg-sky-50/70 rounded-2xl p-3.5 border border-sky-100 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                <Hand className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-slate-800">Pelacakan Tangan</h2>
                <p className="text-xs text-slate-600">Siap integrasi kamera MediaPipe.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-400 border-b-4 border-orange-700 text-white font-display font-bold text-sm toy-btn cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-white" />
              Mulai Bermain
            </button>

            <button
              type="button"
              onClick={onReplaySplash}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 font-bold text-xs sm:text-sm toy-btn cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              Lihat Pembuka KIDORA
            </button>
          </div>
        </section>

        {/* Right: Mascot Showcase + Creator Identity */}
        <aside className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex-1 bg-white rounded-3xl p-5 border-2 border-sky-100 shadow-sm flex flex-col items-center justify-center">
            <MascotKoko
              mood="greeting"
              use3DRender
              size="md"
              message="Selamat datang di KIDORA! Jelajahi, Bermain, dan Belajar!"
            />
          </div>

          <section className="shrink-0 bg-gradient-to-r from-sky-50 to-emerald-50 rounded-3xl p-5 border-2 border-sky-100 space-y-1">
            <p className="text-xs font-bold text-sky-700">Identitas Pembuat</p>
            <h2 className="font-display text-2xl font-bold text-slate-800">Created by tasya.edu</h2>
            <p className="text-xs text-slate-600 leading-snug">
              Dikembangkan untuk menghadirkan pengalaman belajar yang ceria, interaktif, dan ramah anak.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

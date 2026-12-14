import { ArrowLeft, Camera, Hand, Move, Play, Sparkles, Sun } from 'lucide-react';
import { useState } from 'react';
import { ASSET_PATHS } from '../data/games';
import { AppPage } from '../types/game';
import { PictureIllustration } from './GameArtwork';
import { MascotKoko } from './MascotKoko';

interface GuideViewProps {
  onNavigate: (page: AppPage) => void;
}

export function GuideView({ onNavigate }: GuideViewProps) {
  const [imgErr, setImgErr] = useState(false);
  const [practiceStars, setPracticeStars] = useState(0);
  const [pinched, setPinched] = useState(false);

  const steps = [
    {
      title: '1. Arahkan Telunjuk',
      desc: 'Gerakkan jari telunjuk di depan kamera untuk menunjuk huruf, angka, atau gambar.',
      icon: Hand,
      accent: 'bg-sky-50 text-sky-600',
    },
    {
      title: '2. Gerakan Jepit',
      desc: 'Dekatkan telunjuk dan ibu jari untuk mengambil atau memilih jawaban.',
      icon: Sparkles,
      accent: 'bg-orange-50 text-orange-600',
    },
    {
      title: '3. Telapak & Geser',
      desc: 'Tahan jepit untuk menggeser balok kata, atau buka telapak tangan untuk jeda.',
      icon: Move,
      accent: 'bg-violet-50 text-violet-600',
    },
    {
      title: '4. Posisi Tangan Jelas',
      desc: 'Pastikan seluruh telapak tangan masuk di dalam bingkai kamera.',
      icon: Camera,
      accent: 'bg-emerald-50 text-emerald-600',
    },
    {
      title: '5. Jarak Ideal 40–70 cm',
      desc: 'Jaga jarak nyaman dari layar laptop agar gerakan tangan terbaca utuh.',
      icon: Hand,
      accent: 'bg-amber-50 text-amber-600',
    },
    {
      title: '6. Pencahayaan Terang',
      desc: 'Bermain di ruangan terang agar jari-jari terlihat jelas oleh kamera.',
      icon: Sun,
      accent: 'bg-sky-50 text-sky-600',
    },
  ];

  return (
    <div className="flex flex-col gap-5 pb-2">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-sky-200 text-slate-700 hover:text-sky-800 font-bold text-xs sm:text-sm shadow-xs toy-btn cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Beranda
          </button>
          <div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-800">
              Panduan Bermain Gerakan Tangan
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              Siap dimainkan dengan mouse/sentuhan maupun pelacakan tangan kamera MediaPipe
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('categories')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 border-b-4 border-orange-700 text-white font-display font-bold text-sm toy-btn cursor-pointer whitespace-nowrap"
        >
          <Play className="w-4 h-4 fill-white" />
          Mulai Pilih Permainan
        </button>
      </div>

      {/* Main Split: Left Illustration & Practice Sandbox | Right 6 Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex-1 bg-white rounded-3xl p-4 border-2 border-sky-100 shadow-sm flex flex-col justify-between gap-3">
            <div className="h-44 sm:h-52 rounded-2xl overflow-hidden bg-sky-50 border border-sky-100">
              {!imgErr ? (
                <img
                  src={ASSET_PATHS.guideHands}
                  alt="Ilustrasi 3D cara menunjuk dan melakukan jepit di depan monitor"
                  referrerPolicy="no-referrer"
                  onError={() => setImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <MascotKoko mood="greeting" size="md" />
                </div>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-snug shrink-0">
              Gunakan gerakan jari atau klik langsung pada huruf, angka, dan gambar pilihanmu!
            </p>
          </div>

          {/* Interactive Virtual Practice Sandbox */}
          <div className="shrink-0 bg-gradient-to-r from-sky-500 to-emerald-400 rounded-3xl p-4 text-white shadow-md flex items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                Latihan Jepit Virtual
              </h2>
              <p className="text-sky-50 text-xs leading-snug">
                Klik bintang emas untuk mencoba simulasi gerakan jepit.
              </p>
              <p className="font-display font-bold text-sm text-amber-200 tabular-nums">
                Bintang Tertangkap: {practiceStars}
              </p>
            </div>

            <button
              type="button"
              onMouseDown={() => setPinched(true)}
              onMouseUp={() => setPinched(false)}
              onClick={() => setPracticeStars((prev) => prev + 1)}
              className={`bg-white/95 hover:bg-white rounded-2xl p-3 shadow-lg transition-transform cursor-pointer flex flex-col items-center gap-1 shrink-0 ${
                pinched ? 'scale-90' : 'hover:scale-105'
              }`}
            >
              <PictureIllustration pictureKey="star" className="w-14 h-14" />
              <span className="font-display font-bold text-xs text-slate-800 whitespace-nowrap">
                Jepit Bintang!
              </span>
            </button>
          </div>
        </div>

        {/* Right Column: 6 Compact Steps */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-stretch">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="bg-white rounded-3xl p-4 border-2 border-sky-100 shadow-xs flex flex-col justify-center gap-2"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${step.accent} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-base sm:text-lg font-bold text-slate-800 leading-tight">
                    {step.title}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-snug">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

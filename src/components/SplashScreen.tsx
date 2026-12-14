import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { BrandLogoMark } from './GameArtwork';
import { MascotKoko } from './MascotKoko';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 1600;
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct >= 100) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 220);
      }
    }, 30);

    return () => window.clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-sky-400 via-sky-300 to-emerald-200 flex flex-col items-center justify-between p-4 sm:p-6 text-center overflow-hidden">
      <div className="h-2" />

      {/* Center Brand & Mascot */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md w-full bg-white/95 backdrop-blur-md rounded-[2rem] border-4 border-white shadow-2xl p-6 sm:p-8 flex flex-col items-center gap-3.5"
      >
        <BrandLogoMark className="w-12 h-12 shadow-sm rounded-2xl" />

        <MascotKoko mood="greeting" size="md" use3DRender />

        <div className="space-y-1">
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-sky-900">
            KID<span className="text-orange-500">ORA</span>
          </h1>
          <p className="font-display text-sm sm:text-base font-semibold text-sky-700">
            Petualangan Penemuan dan Belajar Anak
          </p>
          <p className="text-xs sm:text-sm font-bold text-emerald-700">
            Jelajahi, Bermain, dan Belajar!
          </p>
        </div>

        {/* Loading Bar */}
        <div className="w-full max-w-xs space-y-1.5">
          <div className="h-3 bg-sky-100 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-sky-500 via-emerald-400 to-amber-400 rounded-full transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs font-bold text-slate-500 tabular-nums">
            Menyiapkan dunia belajar... {progress}%
          </p>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-400 border-b-4 border-orange-700 text-white font-display font-bold text-base toy-btn cursor-pointer whitespace-nowrap"
        >
          Masuk Sekarang
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Creator Identity */}
      <p className="text-xs sm:text-sm font-bold text-sky-950/85 tracking-wide">
        Created by tasya.edu
      </p>
    </div>
  );
}

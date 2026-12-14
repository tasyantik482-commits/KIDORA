import { ArrowRight, CheckCircle2, Clock, Home, RotateCcw, Sparkles, Star, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { GAME_LEVELS } from '../data/games';
import { GameSessionResult, SoundSettings } from '../types/game';
import { playCelebrationSound, speakIndonesian } from '../utils/sound';
import { MascotKoko } from './MascotKoko';

interface ResultsViewProps {
  result: GameSessionResult;
  soundSettings: SoundSettings;
  onPlayAgain: () => void;
  onNextLevel: () => void;
  onBackToMenu: () => void;
}

const CONFETTI_PIECES = [
  { x: '10%', color: 'bg-sky-400', delay: 0 },
  { x: '22%', color: 'bg-amber-400', delay: 0.1 },
  { x: '35%', color: 'bg-emerald-400', delay: 0.2 },
  { x: '48%', color: 'bg-orange-400', delay: 0.05 },
  { x: '60%', color: 'bg-violet-400', delay: 0.15 },
  { x: '74%', color: 'bg-sky-400', delay: 0.25 },
  { x: '88%', color: 'bg-amber-400', delay: 0.08 },
];

export function ResultsView({
  result,
  soundSettings,
  onPlayAgain,
  onNextLevel,
  onBackToMenu,
}: ResultsViewProps) {
  const levelInfo =
    GAME_LEVELS.find((l) => l.levelNumber === result.levelNumber) || GAME_LEVELS[0];
  const nextLevelInfo = GAME_LEVELS.find((l) => l.levelNumber === result.levelNumber + 1);

  useEffect(() => {
    playCelebrationSound(soundSettings);
    if (soundSettings.voiceEnabled) {
      speakIndonesian(
        `Wah, hebat sekali! Kamu menyelesaikan ${result.gameTitle} ${levelInfo.title} dengan skor ${result.score}!`,
        soundSettings
      );
    }
  }, [levelInfo.title, result.gameTitle, result.score, soundSettings]);

  const mins = Math.floor(result.durationSeconds / 60);
  const secs = result.durationSeconds % 60;
  const formattedDuration = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="relative flex-1 flex items-center justify-center py-2 overflow-hidden">
      {/* Confetti celebration particles */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden" aria-hidden="true">
        {CONFETTI_PIECES.map((piece, idx) => (
          <motion.div
            key={idx}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{ y: 160, opacity: 0, rotate: 360 }}
            transition={{ duration: 2.2, delay: piece.delay, repeat: Infinity, repeatDelay: 0.6 }}
            style={{ left: piece.x }}
            className={`absolute w-3 h-3 rounded-sm ${piece.color}`}
          />
        ))}
      </div>

      <div className="relative bg-white rounded-3xl border-2 border-sky-100 shadow-xl max-w-3xl w-full p-6 sm:p-8 text-center space-y-6">
        <div className="flex flex-col items-center gap-3">
          <MascotKoko
            mood="celebration"
            size="sm"
            message={
              nextLevelInfo
                ? `Hebat sekali! Ayo coba ${nextLevelInfo.title} atau pilih level favoritmu!`
                : 'Luar biasa! Kamu berhasil menyelesaikan Level Master!'
            }
          />

          <div className="space-y-1">
            <p className="text-xs font-bold text-sky-600">
              KIDORA · {result.gameTitle} · {levelInfo.title} Selesai
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-800">
              Selamat, Juara!
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-emerald-600">
              Jelajahi, Bermain, dan Belajar!
            </p>
          </div>

          {nextLevelInfo && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              Siap Lanjut ke {nextLevelInfo.title}
            </div>
          )}

          {/* Animated Stars */}
          <div className="flex items-center justify-center gap-2.5">
            {[1, 2, 3].map((s) => {
              const earned = s <= result.starsEarned;
              return (
                <motion.div
                  key={s}
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: s * 0.14, type: 'spring', stiffness: 260 }}
                >
                  <Star
                    className={`w-11 h-11 sm:w-12 sm:h-12 ${
                      earned ? 'fill-amber-400 text-amber-500 drop-shadow-sm' : 'text-slate-200'
                    }`}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-sky-50 rounded-2xl p-3.5 border border-sky-100">
            <p className="text-xs font-bold text-slate-500">Total Skor</p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-sky-700 tabular-nums mt-0.5">
              {result.score}
            </p>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-3.5 border border-emerald-100">
            <p className="text-xs font-bold text-slate-500 inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Jawaban Benar
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-700 tabular-nums mt-0.5">
              {result.correctCount}
            </p>
          </div>

          <div className="bg-rose-50 rounded-2xl p-3.5 border border-rose-100">
            <p className="text-xs font-bold text-slate-500 inline-flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5 text-rose-500" />
              Coba Lagi
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-rose-600 tabular-nums mt-0.5">
              {result.wrongCount}
            </p>
          </div>

          <div className="bg-amber-50 rounded-2xl p-3.5 border border-amber-100">
            <p className="text-xs font-bold text-slate-500 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              Durasi
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold text-amber-700 tabular-nums mt-0.5">
              {formattedDuration}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onPlayAgain}
            className="px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 text-white font-display font-bold text-base inline-flex items-center gap-2 toy-btn cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            MAIN LAGI
          </button>

          {result.levelNumber < 5 && (
            <button
              type="button"
              onClick={onNextLevel}
              className="px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-b-4 border-emerald-700 text-white font-display font-bold text-base inline-flex items-center gap-2 toy-btn cursor-pointer whitespace-nowrap"
            >
              LEVEL BERIKUTNYA
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onBackToMenu}
            className="px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 border-b-4 border-slate-300 text-slate-700 font-display font-bold text-base inline-flex items-center gap-2 toy-btn cursor-pointer whitespace-nowrap"
          >
            <Home className="w-4 h-4" />
            PILIH LEVEL LAIN
          </button>
        </div>
      </div>
    </div>
  );
}

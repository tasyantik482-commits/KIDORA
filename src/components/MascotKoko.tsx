import { motion } from 'motion/react';
import { Volume2 } from 'lucide-react';
import { useState } from 'react';
import { ASSET_PATHS } from '../data/games';
import { MascotMood } from '../types/game';

interface MascotKokoProps {
  mood?: MascotMood;
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  use3DRender?: boolean;
  onSpeak?: () => void;
}

export function MascotKoko({
  mood = 'idle',
  message,
  size = 'md',
  use3DRender = false,
  onSpeak,
}: MascotKokoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const animationVariant = (() => {
    switch (mood) {
      case 'greeting':
        return { y: [0, -8, 0], rotate: [0, -4, 4, 0] };
      case 'happy':
        return { y: [0, -14, 0], scale: [1, 1.06, 1] };
      case 'thinking':
        return { rotate: [0, -6, -4, 0], y: [0, -2, 0] };
      case 'celebration':
        return { y: [0, -18, 0, -12, 0], rotate: [-4, 5, -5, 0] };
      case 'idle':
      default:
        return { y: [0, -5, 0] };
    }
  })();

  const sizeClass =
    size === 'lg' ? 'w-44 h-44 sm:w-52 sm:h-52' : size === 'sm' ? 'w-24 h-24' : 'w-32 h-32';

  return (
    <div className="flex flex-col items-center gap-3">
      {message && (
        <div className="relative bg-white border-2 border-sky-200 rounded-2xl px-4 py-3 shadow-sm max-w-xs text-center">
          <p className="text-sm sm:text-base font-semibold text-slate-700 leading-snug">{message}</p>
          {onSpeak && (
            <button
              type="button"
              onClick={onSpeak}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Dengarkan Koko
            </button>
          )}
          <div className="w-3.5 h-3.5 bg-white border-r-2 border-b-2 border-sky-200 rotate-45 mx-auto -mb-5 mt-1" />
        </div>
      )}

      <motion.div
        animate={animationVariant}
        transition={{
          duration: mood === 'celebration' ? 1.1 : mood === 'idle' ? 3 : 0.7,
          repeat: mood === 'idle' || mood === 'celebration' ? Infinity : 0,
          ease: 'easeInOut',
        }}
        className={`${sizeClass} relative flex items-center justify-center shrink-0`}
      >
        {use3DRender && !imgFailed ? (
          <div className="w-full h-full rounded-[2rem] overflow-hidden border-4 border-white shadow-lg bg-sky-50">
            <img
              src={ASSET_PATHS.mascotOwl}
              alt="Koko si Burung Hantu Penjelajah"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <svg
            viewBox="0 0 160 160"
            className="w-full h-full drop-shadow-md"
            aria-label={`Maskot Koko sedang ${mood}`}
          >
            <defs>
              <radialGradient id="kokoBody" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#A7F3D0" />
                <stop offset="65%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#059669" />
              </radialGradient>
              <linearGradient id="kokoWing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7DD3FC" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>

            {/* Feet */}
            <ellipse cx="64" cy="142" rx="11" ry="6" fill="#FB923C" />
            <ellipse cx="96" cy="142" rx="11" ry="6" fill="#FB923C" />

            {/* Left & Right Wings */}
            <motion.ellipse
              cx="28"
              cy="96"
              rx="15"
              ry="28"
              fill="url(#kokoWing)"
              animate={
                mood === 'greeting' || mood === 'celebration'
                  ? { rotate: [-15, -45, -15] }
                  : { rotate: 12 }
              }
              transition={{ duration: 0.6, repeat: mood === 'celebration' ? Infinity : 1 }}
              style={{ transformOrigin: '38px 88px' }}
            />
            <ellipse cx="132" cy="96" rx="15" ry="28" transform="rotate(-12 132 96)" fill="url(#kokoWing)" />

            {/* Main Body */}
            <ellipse cx="80" cy="88" rx="48" ry="52" fill="url(#kokoBody)" />
            <ellipse cx="80" cy="102" rx="33" ry="32" fill="#ECFDF5" />

            {/* Ear tufts */}
            <polygon points="38,52 32,26 56,42" fill="#34D399" />
            <polygon points="122,52 128,26 104,42" fill="#34D399" />

            {/* Yellow Explorer Scarf */}
            <path d="M44 102c18 10 54 10 72 0 2 8-4 14-12 14H56c-8 0-14-6-12-14z" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <path d="M84 110l12 20h-14l-6-18z" fill="#EAB308" />

            {/* Eyes */}
            <circle cx="62" cy="70" r="15" fill="white" stroke="#047857" strokeWidth="2" />
            <circle cx="98" cy="70" r="15" fill="white" stroke="#047857" strokeWidth="2" />
            {mood === 'happy' || mood === 'celebration' ? (
              <>
                <path d="M54 70q8-9 16 0" stroke="#1E293B" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M90 70q8-9 16 0" stroke="#1E293B" strokeWidth="4" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle cx={mood === 'thinking' ? '64' : '62'} cy={mood === 'thinking' ? '67' : '70'} r="7" fill="#1E293B" />
                <circle cx={mood === 'thinking' ? '100' : '98'} cy={mood === 'thinking' ? '67' : '70'} r="7" fill="#1E293B" />
                <circle cx="60" cy="67" r="2.5" fill="white" />
                <circle cx="96" cy="67" r="2.5" fill="white" />
              </>
            )}

            {/* Beak */}
            <polygon points="73,77 87,77 80,89" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" strokeLinejoin="round" />

            {/* Orange Explorer Goggles on Forehead */}
            <rect x="44" y="40" width="72" height="8" rx="4" fill="#475569" />
            <circle cx="60" cy="42" r="12" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
            <circle cx="100" cy="42" r="12" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
            <circle cx="60" cy="42" r="7" fill="#BAE6FD" />
            <circle cx="100" cy="42" r="7" fill="#BAE6FD" />
          </svg>
        )}
      </motion.div>
    </div>
  );
}

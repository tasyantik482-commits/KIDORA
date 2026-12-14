import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { useState } from 'react';
import { AppPage, SoundSettings } from '../types/game';
import { BrandLogoMark } from './GameArtwork';

interface TopBarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  soundSettings: SoundSettings;
  onOpenSoundSettings: () => void;
}

const NAV_ITEMS: Array<{ id: AppPage; label: string }> = [
  { id: 'bahasa-menu', label: 'Bahasa' },
  { id: 'math-menu', label: 'Matematika' },
  { id: 'knowledge-menu', label: 'Pengetahuan' },
  { id: 'adventure', label: 'Petualangan' },
  { id: 'guide', label: 'Panduan' },
];

export function TopBar({
  currentPage,
  onNavigate,
  soundSettings,
  onOpenSoundSettings,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isSoundOff = !soundSettings.sfxEnabled && !soundSettings.voiceEnabled;

  return (
    <header className="sticky top-0 z-40 shrink-0 bg-white/95 backdrop-blur-md border-b border-sky-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-15 flex items-center justify-between gap-6">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl"
        >
          <BrandLogoMark className="w-9 h-9 transition-transform duration-150 group-hover:scale-105" />
          <span className="font-display text-2xl font-bold tracking-tight text-sky-900">
            KID<span className="text-orange-500">ORA</span>
          </span>
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1.5 text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-lg ${
                  active ? 'text-sky-700' : 'text-slate-600 hover:text-sky-700'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-1 bg-sky-500 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Sound toggle & primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSoundSettings}
            aria-label="Pengaturan suara"
            title="Pengaturan suara"
            className="w-10 h-10 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          >
            {isSoundOff ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('categories');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-400 border-b-4 border-orange-700 text-white font-display font-bold text-sm tracking-wide toy-btn cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            Mulai Bermain
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="md:hidden w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-sky-100 bg-white px-4 py-4 space-y-2 shadow-lg">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigate(item.id);
                }}
                className={`w-full text-left px-4 py-3 rounded-2xl font-bold text-base transition-colors cursor-pointer ${
                  active ? 'bg-sky-50 text-sky-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('about');
            }}
            className={`w-full text-left px-4 py-3 rounded-2xl font-bold text-base transition-colors cursor-pointer ${
              currentPage === 'about' ? 'bg-sky-50 text-sky-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            Tentang KIDORA
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('categories');
            }}
            className="w-full py-3 rounded-2xl bg-orange-500 border-b-4 border-orange-700 text-white font-display font-bold text-base text-center cursor-pointer"
          >
            Mulai Bermain
          </button>
        </div>
      )}
    </header>
  );
}

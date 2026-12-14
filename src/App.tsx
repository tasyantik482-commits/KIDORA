import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { AdventureMapView } from './components/AdventureMapView';
import { CategoryView } from './components/CategoryView';
import { GameCatalogView } from './components/GameCatalogView';
import { GamePlayView } from './components/GamePlayView';
import { GuideView } from './components/GuideView';
import { HomeView } from './components/HomeView';
import { LevelSelectView } from './components/LevelSelectView';
import { ResultsView } from './components/ResultsView';
import { SoundModal } from './components/SoundModal';
import { SplashScreen } from './components/SplashScreen';
import { TopBar } from './components/TopBar';
import { ALL_GAMES } from './data/games';
import {
  AppPage,
  GameCatalogItem,
  GameSessionResult,
  PlayerProgress,
  SoundSettings,
} from './types/game';
import { playClickSound, speakIndonesian } from './utils/sound';

const STORAGE_PROGRESS_KEY = 'kidora_progress_v2';
const STORAGE_SOUND_KEY = 'kidora_sound_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  totalStars: 0,
  levelStars: {},
  levelScores: {},
};

const DEFAULT_SOUND: SoundSettings = {
  sfxEnabled: true,
  voiceEnabled: true,
  volume: 80,
};

export default function App() {
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [currentPage, setCurrentPage] = useState<AppPage>('home');
  const [selectedGame, setSelectedGame] = useState<GameCatalogItem>(ALL_GAMES[1]);
  const [selectedLevel, setSelectedLevel] = useState<number>(1);
  const [lastResult, setLastResult] = useState<GameSessionResult | null>(null);
  const [sessionKey, setSessionKey] = useState<number>(1);
  const [soundModalOpen, setSoundModalOpen] = useState(false);

  const [progress, setProgress] = useState<PlayerProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROGRESS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PlayerProgress;
        return {
          totalStars: parsed.totalStars || 0,
          levelStars: parsed.levelStars || {},
          levelScores: parsed.levelScores || {},
          lastGameId: parsed.lastGameId,
        };
      }
      return DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [soundSettings, setSoundSettings] = useState<SoundSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SOUND_KEY);
      return saved ? (JSON.parse(saved) as SoundSettings) : DEFAULT_SOUND;
    } catch {
      return DEFAULT_SOUND;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SOUND_KEY, JSON.stringify(soundSettings));
    } catch {
      // Ignore storage errors
    }
  }, [soundSettings]);

  const navigateTo = (page: AppPage) => {
    playClickSound(soundSettings);
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectGame = (game: GameCatalogItem) => {
    playClickSound(soundSettings);
    setSelectedGame(game);
    setSelectedLevel(1);
    setCurrentPage('level-select');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchMission = (game: GameCatalogItem, levelNumber: number) => {
    playClickSound(soundSettings);
    setSelectedGame(game);
    setSelectedLevel(levelNumber);
    setSessionKey((prev) => prev + 1);
    setCurrentPage('play');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPlay = (levelNumber: number) => {
    playClickSound(soundSettings);
    setSelectedLevel(levelNumber);
    setSessionKey((prev) => prev + 1);
    setCurrentPage('play');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishSession = (result: GameSessionResult) => {
    setLastResult(result);
    const levelKey = `${result.gameId}:${result.levelNumber}`;
    setProgress((prev) => {
      const prevStars = prev.levelStars[levelKey] || 0;
      const prevScore = prev.levelScores[levelKey] || 0;
      const nextStarsMap = {
        ...prev.levelStars,
        [levelKey]: Math.max(prevStars, result.starsEarned),
      };
      const nextScoresMap = {
        ...prev.levelScores,
        [levelKey]: Math.max(prevScore, result.score),
      };
      const nextTotal = Object.values(nextStarsMap).reduce((sum, s) => sum + s, 0);
      return {
        totalStars: nextTotal,
        levelStars: nextStarsMap,
        levelScores: nextScoresMap,
        lastGameId: result.gameId,
      };
    });
    setCurrentPage('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSelectLevel = (levelNumber: number) => {
    playClickSound(soundSettings);
    setSelectedLevel(levelNumber);
    setCurrentPage('categories');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getCatalogPageForCategory = (category: GameCatalogItem['category']): AppPage => {
    if (category === 'bahasa') return 'bahasa-menu';
    if (category === 'matematika') return 'math-menu';
    return 'knowledge-menu';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F9FF] overflow-x-hidden">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <TopBar
        currentPage={currentPage}
        onNavigate={navigateTo}
        soundSettings={soundSettings}
        onOpenSoundSettings={() => {
          playClickSound(soundSettings);
          setSoundModalOpen(true);
        }}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={navigateTo}
            onQuickSelectLevel={handleQuickSelectLevel}
            progress={progress}
            onSpeakGreeting={() =>
              speakIndonesian('Halo teman-teman, selamat datang di Kidora! Ayo belajar bersama!', {
                ...soundSettings,
                voiceEnabled: true,
              })
            }
          />
        )}

        {currentPage === 'categories' && <CategoryView onNavigate={navigateTo} />}

        {currentPage === 'bahasa-menu' && (
          <GameCatalogView
            category="bahasa"
            onNavigate={navigateTo}
            onSelectGame={handleSelectGame}
            progress={progress}
          />
        )}

        {currentPage === 'math-menu' && (
          <GameCatalogView
            category="matematika"
            onNavigate={navigateTo}
            onSelectGame={handleSelectGame}
            progress={progress}
          />
        )}

        {currentPage === 'knowledge-menu' && (
          <GameCatalogView
            category="pengetahuan"
            onNavigate={navigateTo}
            onSelectGame={handleSelectGame}
            progress={progress}
          />
        )}

        {currentPage === 'adventure' && (
          <AdventureMapView
            onNavigate={navigateTo}
            onLaunchMission={handleLaunchMission}
            progress={progress}
          />
        )}

        {currentPage === 'level-select' && (
          <LevelSelectView
            game={selectedGame}
            selectedLevel={selectedLevel}
            onChangeLevel={(lvl) => {
              playClickSound(soundSettings);
              setSelectedLevel(lvl);
            }}
            onStartPlay={handleStartPlay}
            onBack={navigateTo}
            progress={progress}
          />
        )}

        {currentPage === 'play' && (
          <GamePlayView
            key={sessionKey}
            game={selectedGame}
            levelNumber={selectedLevel}
            soundSettings={soundSettings}
            onFinishSession={handleFinishSession}
            onExitToMenu={() => navigateTo(getCatalogPageForCategory(selectedGame.category))}
          />
        )}

        {currentPage === 'results' && lastResult && (
          <ResultsView
            result={lastResult}
            soundSettings={soundSettings}
            onPlayAgain={() => {
              playClickSound(soundSettings);
              setSessionKey((prev) => prev + 1);
              setCurrentPage('play');
            }}
            onNextLevel={() => {
              playClickSound(soundSettings);
              setSelectedLevel((prev) => Math.min(5, prev + 1));
              setSessionKey((prev) => prev + 1);
              setCurrentPage('play');
            }}
            onBackToMenu={() => navigateTo('level-select')}
          />
        )}

        {currentPage === 'guide' && <GuideView onNavigate={navigateTo} />}

        {currentPage === 'about' && (
          <AboutView
            onNavigate={navigateTo}
            onReplaySplash={() => {
              playClickSound(soundSettings);
              setShowSplash(true);
            }}
          />
        )}
      </main>

      <footer className="shrink-0 border-t border-sky-100 bg-white/95 py-3 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-0.5 text-center sm:text-left">
            <span className="font-bold text-slate-700">KIDORA</span>
            <span aria-hidden="true">·</span>
            <span>Jelajahi, Bermain, dan Belajar!</span>
            <span aria-hidden="true">·</span>
            <span className="font-bold text-sky-700">Created by tasya.edu</span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('guide')}
              className="hover:text-sky-700 font-semibold cursor-pointer whitespace-nowrap"
            >
              Panduan Bermain
            </button>
            <button
              type="button"
              onClick={() => navigateTo('adventure')}
              className="hover:text-sky-700 font-semibold cursor-pointer whitespace-nowrap"
            >
              Peta Petualangan
            </button>
            <button
              type="button"
              onClick={() => navigateTo('about')}
              className="hover:text-sky-700 font-semibold cursor-pointer whitespace-nowrap"
            >
              Tentang Aplikasi
            </button>
          </div>
        </div>
      </footer>

      <SoundModal
        open={soundModalOpen}
        onClose={() => setSoundModalOpen(false)}
        settings={soundSettings}
        onChange={setSoundSettings}
      />
    </div>
  );
}

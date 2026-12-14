import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CameraOff,
  CheckCircle2,
  Clock,
  Hand,
  HelpCircle,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Star,
  Volume2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { GAME_LEVELS } from '../data/games';
import { generateQuestionsForSession } from '../data/questions';
import {
  GameCatalogItem,
  GameSessionResult,
  HandGestureMode,
  MascotMood,
  QuestionOption,
  SoundSettings,
} from '../types/game';
import {
  playClickSound,
  playPinchSound,
  playSuccessSound,
  playTryAgainSound,
  speakIndonesian,
  stopSpeaking,
} from '../utils/sound';
import {
  FractionPieVisual,
  PictureIllustration,
  Shape2DVisual,
  Shape3DVisual,
  ToyObject3D,
} from './GameArtwork';
import { MascotKoko } from './MascotKoko';

interface GamePlayViewProps {
  game: GameCatalogItem;
  levelNumber: number;
  soundSettings: SoundSettings;
  onFinishSession: (result: GameSessionResult) => void;
  onExitToMenu: () => void;
}

const TONE_CLASSES: Record<string, string> = {
  sky: 'bg-sky-400 hover:bg-sky-300 border-sky-600 text-white',
  mint: 'bg-emerald-400 hover:bg-emerald-300 border-emerald-600 text-white',
  yellow: 'bg-amber-300 hover:bg-amber-200 border-amber-500 text-slate-900',
  orange: 'bg-orange-400 hover:bg-orange-300 border-orange-600 text-white',
  purple: 'bg-violet-400 hover:bg-violet-300 border-violet-600 text-white',
};

const SCATTER_POSITIONS = [
  'top-[10%] left-[8%]',
  'top-[12%] right-[10%]',
  'top-[42%] left-[18%]',
  'top-[40%] right-[16%]',
  'bottom-[10%] left-[12%]',
  'bottom-[12%] right-[12%]',
];

export function GamePlayView({
  game,
  levelNumber,
  soundSettings,
  onFinishSession,
  onExitToMenu,
}: GamePlayViewProps) {
  const questions = useMemo(
    () => generateQuestionsForSession(game, levelNumber),
    [game, levelNumber]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [paused, setPaused] = useState(false);

  const [mascotMood, setMascotMood] = useState<MascotMood>('greeting');
  const [mascotMsg, setMascotMsg] = useState('Ayo perhatikan soalnya bersama Koko!');
  const [showHint, setShowHint] = useState(false);
  const [feedbackState, setFeedbackState] = useState<'none' | 'correct' | 'wrong'>('none');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  // Word builder & sequence builder states
  const [builtLetters, setBuiltLetters] = useState<Array<{ poolIdx: number; char: string }>>([]);
  const [builtSequence, setBuiltSequence] = useState<Array<{ poolIdx: number; label: string }>>([]);
  const [pendingNextStats, setPendingNextStats] = useState<{
    correct: number;
    wrong: number;
    score: number;
  } | null>(null);

  // Hand tracking UI readiness & virtual cursor preview
  const [activeGesture, setActiveGesture] = useState<HandGestureMode>('point');
  const [isPinching, setIsPinching] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  // Contained local webcam preview
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraNotice, setCameraNotice] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const currentQuestion = questions[currentIdx];
  const levelInfo = GAME_LEVELS.find((l) => l.levelNumber === levelNumber) || GAME_LEVELS[0];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (!currentQuestion || paused) return;
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setBuiltLetters([]);
    setBuiltSequence([]);
    setPendingNextStats(null);
    setSelectedOptionId(null);
    setFeedbackState('none');
    setShowHint(false);
    setMascotMood('idle');
    setMascotMsg(
      levelNumber === 1
        ? 'Dengarkan soalnya dan pilih jawaban yang tepat!'
        : 'Arahkan tanganmu untuk memilih jawaban yang benar!'
    );

    if (soundSettings.voiceEnabled) {
      speakIndonesian(currentQuestion.voicePrompt, soundSettings);
    }
    return () => {
      stopSpeaking();
    };
  }, [currentIdx, currentQuestion, levelNumber, paused, soundSettings]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        window.clearTimeout(advanceTimerRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      stopSpeaking();
    };
  }, []);

  const toggleWebcamPreview = async () => {
    if (cameraActive) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      setCameraActive(false);
      setCameraNotice(null);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraNotice('Peramban tidak mendukung akses kamera. Gunakan klik atau sentuhan.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      streamRef.current = stream;
      setCameraActive(true);
      setCameraNotice(null);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 60);
    } catch {
      setCameraNotice('Izin kamera belum diberikan. Kamu tetap nyaman bermain dengan klik atau sentuhan.');
      setCameraActive(false);
    }
  };

  const advanceOrFinish = (nextCorrect: number, nextWrong: number, nextScore: number) => {
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    setPendingNextStats(null);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      const ratio = nextCorrect / questions.length;
      const starsEarned = ratio >= 0.85 ? 3 : ratio >= 0.5 ? 2 : 1;
      onFinishSession({
        gameId: game.id,
        gameTitle: game.title,
        category: game.category,
        levelNumber,
        score: nextScore,
        correctCount: nextCorrect,
        wrongCount: nextWrong,
        starsEarned,
        durationSeconds: Math.max(1, elapsedSeconds),
      });
    }
  };

  const scheduleCorrectAdvance = (nextCorrect: number, nextWrong: number, nextScore: number) => {
    setPendingNextStats({ correct: nextCorrect, wrong: nextWrong, score: nextScore });
    if (advanceTimerRef.current) {
      window.clearTimeout(advanceTimerRef.current);
    }
    advanceTimerRef.current = window.setTimeout(() => {
      setActiveGesture('point');
      advanceOrFinish(nextCorrect, nextWrong, nextScore);
    }, 2400);
  };

  const handleSelectOption = (option: QuestionOption) => {
    if (feedbackState === 'correct' || paused) return;

    playPinchSound(soundSettings);
    setSelectedOptionId(option.id);
    setActiveGesture('pinch');

    if (option.isCorrect) {
      const gained = 20;
      const nextScore = score + gained;
      const nextCorrect = correctCount + 1;
      setScore(nextScore);
      setCorrectCount(nextCorrect);
      setFeedbackState('correct');
      setMascotMood('happy');
      setMascotMsg(currentQuestion.explanation || 'Wah, hebat sekali! Jawabanmu benar!');
      playSuccessSound(soundSettings);
      if (soundSettings.voiceEnabled) {
        speakIndonesian(currentQuestion.explanation || 'Hebat sekali! Jawabanmu benar!', soundSettings);
      }

      scheduleCorrectAdvance(nextCorrect, wrongCount, nextScore);
    } else {
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);
      setFeedbackState('wrong');
      setMascotMood('thinking');
      setMascotMsg('Ayo coba sekali lagi! Kamu pasti bisa!');
      playTryAgainSound(soundSettings);
      if (soundSettings.voiceEnabled) {
        speakIndonesian('Ayo coba sekali lagi! Kamu pasti bisa!', soundSettings);
      }

      window.setTimeout(() => {
        setFeedbackState('none');
        setSelectedOptionId(null);
        setActiveGesture('point');
      }, 750);
    }
  };

  const handlePickLetterTile = (poolIdx: number, char: string) => {
    if (!currentQuestion.targetWord || feedbackState === 'correct' || paused) return;
    if (builtLetters.some((item) => item.poolIdx === poolIdx)) return;

    playPinchSound(soundSettings);
    const nextBuilt = [...builtLetters, { poolIdx, char }];
    setBuiltLetters(nextBuilt);

    if (nextBuilt.length === currentQuestion.targetWord.length) {
      const formed = nextBuilt.map((b) => b.char).join('');
      if (formed === currentQuestion.targetWord) {
        const nextScore = score + 25;
        const nextCorrect = correctCount + 1;
        setScore(nextScore);
        setCorrectCount(nextCorrect);
        setFeedbackState('correct');
        setMascotMood('happy');
        setMascotMsg(currentQuestion.explanation || `Hebat! Kata ${currentQuestion.targetWord} benar!`);
        playSuccessSound(soundSettings);
        scheduleCorrectAdvance(nextCorrect, wrongCount, nextScore);
      } else {
        const nextWrong = wrongCount + 1;
        setWrongCount(nextWrong);
        setFeedbackState('wrong');
        setMascotMood('thinking');
        setMascotMsg('Hurufnya belum pas. Ayo coba susun ulang!');
        playTryAgainSound(soundSettings);
        window.setTimeout(() => {
          setBuiltLetters([]);
          setFeedbackState('none');
        }, 800);
      }
    }
  };

  const handlePickSequenceTile = (poolIdx: number, label: string) => {
    if (!currentQuestion.targetSequence || feedbackState === 'correct' || paused) return;
    if (builtSequence.some((item) => item.poolIdx === poolIdx)) return;

    playPinchSound(soundSettings);
    const nextBuilt = [...builtSequence, { poolIdx, label }];
    setBuiltSequence(nextBuilt);

    if (nextBuilt.length === currentQuestion.targetSequence.length) {
      const formed = nextBuilt.map((b) => b.label).join('|');
      const expected = currentQuestion.targetSequence.join('|');
      if (formed === expected) {
        const nextScore = score + 25;
        const nextCorrect = correctCount + 1;
        setScore(nextScore);
        setCorrectCount(nextCorrect);
        setFeedbackState('correct');
        setMascotMood('happy');
        setMascotMsg(currentQuestion.explanation || 'Hebat! Susunanmu sudah tepat!');
        playSuccessSound(soundSettings);
        scheduleCorrectAdvance(nextCorrect, wrongCount, nextScore);
      } else {
        const nextWrong = wrongCount + 1;
        setWrongCount(nextWrong);
        setFeedbackState('wrong');
        setMascotMood('thinking');
        setMascotMsg('Urutannya belum tepat. Ayo susun ulang dari awal!');
        playTryAgainSound(soundSettings);
        window.setTimeout(() => {
          setBuiltSequence([]);
          setFeedbackState('none');
        }, 850);
      }
    }
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  const currentStars = Math.min(3, Math.floor((correctCount / questions.length) * 3));
  const mins = Math.floor(elapsedSeconds / 60);
  const secs = elapsedSeconds % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="flex flex-col gap-4 pb-2">
      {/* Bagian Atas: Tombol Kembali & Jeda, Nama Permainan, Level, dan Skor */}
      <div className="bg-white rounded-2xl px-4 sm:px-5 py-3 border-2 border-sky-100 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              onExitToMenu();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm toy-btn cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>

          <button
            type="button"
            onClick={() => {
              playClickSound(soundSettings);
              setPaused(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs sm:text-sm toy-btn cursor-pointer whitespace-nowrap"
          >
            <Pause className="w-4 h-4" />
            Jeda
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 min-w-0 text-center">
          <span className="font-display text-base sm:text-lg font-bold text-slate-800 truncate">
            {game.title}
          </span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-xs sm:text-sm font-bold text-sky-700 whitespace-nowrap">
            {levelInfo.title}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 tabular-nums">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            {formattedTime}
          </span>
          <div className="px-4 py-1.5 rounded-xl bg-sky-50 border border-sky-200 text-sky-900 font-display font-bold text-sm sm:text-base tabular-nums">
            Skor: {score}
          </div>
        </div>
      </div>

      {/* Layout Dua Kolom Seimbang */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* KOLOM KIRI – AREA PERMAINAN */}
        <section
          ref={stageRef}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={() => setCursorPos((p) => ({ ...p, visible: false }))}
          onMouseDown={() => setIsPinching(true)}
          onMouseUp={() => setIsPinching(false)}
          aria-label="Area permainan utama"
          className="lg:col-span-8 relative bg-gradient-to-b from-sky-50 via-white to-emerald-50 rounded-3xl border-2 border-sky-200 shadow-sm p-5 sm:p-6 flex flex-col gap-5 overflow-hidden"
        >
          {/* Virtual Hand Cursor Overlay */}
          {cursorPos.visible && (
            <div
              className="hidden md:flex pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-transform duration-75"
              style={{ left: cursorPos.x, top: cursorPos.y }}
              aria-hidden="true"
            >
              <div
                className={`w-9 h-9 rounded-full border-2 flex items-center justify-center shadow-sm ${
                  isPinching
                    ? 'scale-75 bg-orange-400/35 border-orange-500'
                    : 'scale-100 bg-sky-400/20 border-sky-500'
                }`}
              >
                <Hand className={`w-4 h-4 ${isPinching ? 'text-orange-700' : 'text-sky-700'}`} />
              </div>
            </div>
          )}

          {/* Question Header Box */}
          <div className="relative z-10 bg-white rounded-2xl border-2 border-sky-100 px-5 py-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left min-w-0">
              <p className="text-xs font-bold text-sky-600 tabular-nums">
                Pertanyaan {currentIdx + 1} dari {questions.length}
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-800 leading-snug">
                {currentQuestion.prompt}
              </h1>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => speakIndonesian(currentQuestion.voicePrompt, { ...soundSettings, voiceEnabled: true })}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 text-white font-bold text-xs toy-btn cursor-pointer whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                Bacakan
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundSettings);
                  setShowHint((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-800 font-bold text-xs toy-btn cursor-pointer whitespace-nowrap"
              >
                <HelpCircle className="w-4 h-4" />
                Petunjuk
              </button>
            </div>
          </div>

          {showHint && (
            <div className="relative z-10 bg-violet-50 border border-violet-200 rounded-2xl px-4 py-2.5 text-sm font-medium text-violet-900">
              Petunjuk Koko: {currentQuestion.hint}
            </div>
          )}

          {/* Visual Aids & Answer Choices */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-5 py-2">
            {currentQuestion.visualAid?.kind === 'addition-apples' && (
              <div className="bg-white/95 border-2 border-emerald-100 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-center gap-4 shadow-xs">
                <div className="flex flex-wrap items-center justify-center gap-1.5 bg-emerald-50 px-3.5 py-2 rounded-xl">
                  {Array.from({ length: currentQuestion.visualAid.leftCount || 0 }).map((_, i) => (
                    <ToyObject3D
                      key={`l-${i}`}
                      objectKey={currentQuestion.visualAid?.objectKey}
                      size={38}
                    />
                  ))}
                </div>
                <span className="font-display text-3xl font-bold text-orange-500">+</span>
                <div className="flex flex-wrap items-center justify-center gap-1.5 bg-sky-50 px-3.5 py-2 rounded-xl">
                  {Array.from({ length: currentQuestion.visualAid.rightCount || 0 }).map((_, i) => (
                    <ToyObject3D
                      key={`r-${i}`}
                      objectKey={currentQuestion.visualAid?.objectKey}
                      size={38}
                    />
                  ))}
                </div>
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'subtraction-apples' && (
              <div className="bg-white/95 border-2 border-violet-100 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-center gap-2 shadow-xs">
                {Array.from({ length: currentQuestion.visualAid.leftCount || 0 }).map((_, i) => {
                  const total = currentQuestion.visualAid?.leftCount || 0;
                  const sub = currentQuestion.visualAid?.rightCount || 0;
                  const crossed = i >= total - sub;
                  return (
                    <ToyObject3D
                      key={`s-${i}`}
                      objectKey={currentQuestion.visualAid?.objectKey}
                      size={40}
                      crossed={crossed}
                    />
                  );
                })}
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'count-apples' && (
              <div className="bg-white/95 border-2 border-emerald-100 rounded-2xl px-5 py-3 flex flex-wrap items-center justify-center gap-2 shadow-xs">
                {Array.from({ length: currentQuestion.visualAid.totalCount || 0 }).map((_, i) => (
                  <ToyObject3D
                    key={`c-${i}`}
                    objectKey={currentQuestion.visualAid?.objectKey}
                    size={42}
                  />
                ))}
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'compare-groups' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
                <div className="bg-white border-2 border-sky-200 rounded-2xl p-3.5 flex flex-col items-center gap-2 shadow-xs">
                  <span className="text-xs font-bold text-sky-700">
                    {currentQuestion.visualAid.leftLabel || 'Kelompok A'}
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {Array.from({ length: currentQuestion.visualAid.leftCount || 0 }).map((_, i) => (
                      <ToyObject3D
                        key={`cg-l-${i}`}
                        objectKey={currentQuestion.visualAid?.objectKey}
                        size={34}
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-white border-2 border-emerald-200 rounded-2xl p-3.5 flex flex-col items-center gap-2 shadow-xs">
                  <span className="text-xs font-bold text-emerald-700">
                    {currentQuestion.visualAid.rightLabel || 'Kelompok B'}
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {Array.from({ length: currentQuestion.visualAid.rightCount || 0 }).map((_, i) => (
                      <ToyObject3D
                        key={`cg-r-${i}`}
                        objectKey={
                          currentQuestion.visualAid?.rightObjectKey ||
                          currentQuestion.visualAid?.objectKey
                        }
                        size={34}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'division-baskets' && (
              <div className="w-full max-w-2xl bg-white/95 border-2 border-emerald-200 rounded-2xl p-4 space-y-3 shadow-xs">
                <div className="flex flex-wrap items-center justify-center gap-1.5 bg-emerald-50 rounded-xl p-2.5">
                  {Array.from({ length: currentQuestion.visualAid.totalCount || 0 }).map((_, i) => (
                    <ToyObject3D
                      key={`div-${i}`}
                      objectKey={currentQuestion.visualAid?.objectKey}
                      size={32}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {Array.from({ length: currentQuestion.visualAid.groups || 0 }).map((_, gIdx) => (
                    <div
                      key={`bsk-${gIdx}`}
                      className="px-3.5 py-2 rounded-xl border-2 border-dashed border-amber-400 bg-amber-50 text-amber-900 font-bold text-xs"
                    >
                      Keranjang {gIdx + 1}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'multiplication-groups' && (
              <div className="flex flex-wrap items-center justify-center gap-3">
                {Array.from({ length: currentQuestion.visualAid.groups || 0 }).map((_, gIdx) => (
                  <div
                    key={gIdx}
                    className="bg-white border-2 border-sky-200 rounded-2xl p-3 flex items-center gap-1.5 shadow-xs"
                  >
                    {Array.from({ length: currentQuestion.visualAid?.groupSize || 0 }).map((__, i) => (
                      <div key={i} className="w-5 h-5 rounded-full bg-orange-400 border-2 border-orange-600" />
                    ))}
                  </div>
                ))}
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'fraction-prompt' && (
              <div className="bg-white border-2 border-amber-200 rounded-2xl p-4 shadow-xs">
                <FractionPieVisual
                  numerator={currentQuestion.visualAid.fractionNum || 1}
                  denominator={currentQuestion.visualAid.fractionDen || 2}
                  size={130}
                />
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'pattern-sequence' && (
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {currentQuestion.visualAid.sequenceItems?.map((val, i) => (
                  <div
                    key={i}
                    className={`w-14 h-14 rounded-2xl border-b-4 flex items-center justify-center font-display font-bold text-2xl shadow-sm ${
                      val === '?'
                        ? 'bg-amber-300 border-amber-500 text-amber-950'
                        : 'bg-sky-500 border-sky-700 text-white'
                    }`}
                  >
                    {val}
                  </div>
                ))}
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'reading-passage' && (
              <div className="bg-white border-2 border-sky-200 rounded-2xl p-4 max-w-2xl w-full shadow-xs space-y-1.5">
                <h2 className="font-display text-lg font-bold text-sky-800">
                  {currentQuestion.visualAid.passageTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {currentQuestion.visualAid.passageBody}
                </p>
              </div>
            )}

            {currentQuestion.visualAid?.kind === 'word-picture' &&
              currentQuestion.visualAid.pictureKey &&
              currentQuestion.mode !== 'build-word' &&
              currentQuestion.mode !== 'build-sequence' && (
                <div className="bg-white rounded-2xl p-3.5 border-2 border-sky-200 shadow-xs">
                  <PictureIllustration
                    pictureKey={currentQuestion.visualAid.pictureKey}
                    className="w-24 h-24"
                  />
                </div>
              )}

            {currentQuestion.visualAid?.kind === 'clue-cards' &&
              currentQuestion.visualAid.clues && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-2xl">
                  {currentQuestion.visualAid.clues.map((clue, idx) => (
                    <div
                      key={idx}
                      className="bg-white border-2 border-violet-200 rounded-2xl p-3 shadow-xs text-left space-y-1"
                    >
                      <span className="text-[11px] font-bold text-violet-700 uppercase tracking-wide">
                        Petunjuk {idx + 1}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                        {clue}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            {/* Scatter Game Mode */}
            {currentQuestion.mode === 'scatter' && (
              <div className="relative w-full h-[270px] sm:h-[300px] rounded-2xl bg-gradient-to-b from-sky-100/60 to-emerald-100/60 border-2 border-dashed border-sky-200">
                {currentQuestion.options.map((opt, idx) => {
                  const posClass = SCATTER_POSITIONS[idx % SCATTER_POSITIONS.length];
                  const tone = TONE_CLASSES[opt.colorTone || 'sky'];
                  const isSelected = selectedOptionId === opt.id;
                  return (
                    <motion.button
                      key={opt.id}
                      type="button"
                      animate={{ y: [0, idx % 2 === 0 ? -6 : 6, 0] }}
                      transition={{ duration: 2.8 + idx * 0.3, repeat: Infinity, ease: 'easeInOut' }}
                      onClick={() => handleSelectOption(opt)}
                      className={`absolute ${posClass} w-18 h-18 sm:w-20 sm:h-20 rounded-2xl border-b-4 font-display font-bold text-2xl sm:text-3xl shadow-md toy-btn cursor-pointer flex items-center justify-center ${tone} ${
                        isSelected && feedbackState === 'correct' ? 'ring-4 ring-emerald-400 scale-110' : ''
                      } ${isSelected && feedbackState === 'wrong' ? 'ring-4 ring-rose-400' : ''}`}
                    >
                      {opt.label}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {/* Pilihan Jawaban Grid Rapi */}
            {currentQuestion.mode === 'select' && (
              <div
                className={`grid gap-3.5 sm:gap-4 w-full max-w-2xl pb-1 ${
                  currentQuestion.options.length <= 4 &&
                  currentQuestion.options.some(
                    (o) => o.visualType === 'picture-card' || o.visualType === 'shape-2d' || o.visualType === 'shape-3d'
                  )
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {currentQuestion.options.map((opt) => {
                  const isSelected = selectedOptionId === opt.id;
                  const isVisualCard =
                    opt.visualType === 'picture-card' ||
                    opt.visualType === 'shape-2d' ||
                    opt.visualType === 'shape-3d';

                  if (isVisualCard) {
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        className={`bg-white hover:bg-sky-50 rounded-2xl p-3.5 border-2 border-b-4 border-sky-200 hover:border-sky-400 shadow-sm flex flex-col items-center justify-center gap-2.5 toy-btn cursor-pointer ${
                          isSelected && feedbackState === 'correct'
                            ? 'ring-4 ring-emerald-400 bg-emerald-50'
                            : ''
                        } ${
                          isSelected && feedbackState === 'wrong'
                            ? 'ring-4 ring-rose-400 bg-rose-50'
                            : ''
                        }`}
                      >
                        {opt.visualType === 'picture-card' && opt.visualKey && (
                          <PictureIllustration pictureKey={opt.visualKey} className="w-20 h-20" />
                        )}
                        {opt.visualType === 'shape-2d' && opt.visualKey && (
                          <Shape2DVisual shapeKey={opt.visualKey} className="w-16 h-16" />
                        )}
                        {opt.visualType === 'shape-3d' && opt.visualKey && (
                          <Shape3DVisual shapeKey={opt.visualKey} className="w-16 h-16" />
                        )}
                        {opt.label && (
                          <span className="font-display font-bold text-sm sm:text-base text-slate-800">
                            {opt.label}
                          </span>
                        )}
                      </button>
                    );
                  }

                  const tone = TONE_CLASSES[opt.colorTone || 'sky'];
                  const isLongText = opt.label.length > 26;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectOption(opt)}
                      className={`min-h-[72px] sm:min-h-[80px] px-4 py-3 rounded-2xl border-b-4 font-display font-bold shadow-sm toy-btn cursor-pointer flex items-center justify-center text-center leading-snug ${
                        isLongText ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'
                      } ${tone} ${
                        isSelected && feedbackState === 'correct' ? 'ring-4 ring-emerald-500 scale-105' : ''
                      } ${isSelected && feedbackState === 'wrong' ? 'ring-4 ring-rose-500' : ''}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Word Builder Mode (Susun Kata) */}
            {currentQuestion.mode === 'build-word' && currentQuestion.targetWord && (
              <div className="space-y-4 w-full max-w-xl flex flex-col items-center pb-1">
                {currentQuestion.visualAid?.pictureKey && (
                  <div className="bg-white rounded-2xl p-3 border-2 border-sky-100 shadow-xs">
                    <PictureIllustration
                      pictureKey={currentQuestion.visualAid.pictureKey}
                      className="w-20 h-20"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {Array.from({ length: currentQuestion.targetWord.length }).map((_, slotIdx) => {
                    const placed = builtLetters[slotIdx];
                    return (
                      <div
                        key={slotIdx}
                        className={`w-12 h-14 sm:w-13 sm:h-15 rounded-2xl border-2 border-dashed flex items-center justify-center font-display font-bold text-xl sm:text-2xl ${
                          placed
                            ? 'bg-emerald-500 border-emerald-700 border-solid text-white shadow-sm'
                            : 'bg-white border-sky-300 text-slate-300'
                        }`}
                      >
                        {placed ? placed.char : '_'}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {currentQuestion.letterPool?.map((char, idx) => {
                    const used = builtLetters.some((item) => item.poolIdx === idx);
                    return (
                      <button
                        key={`${char}-${idx}`}
                        type="button"
                        disabled={used}
                        onClick={() => handlePickLetterTile(idx, char)}
                        className={`w-12 h-12 sm:w-13 sm:h-13 rounded-2xl border-b-4 font-display font-bold text-xl toy-btn ${
                          used
                            ? 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                            : 'bg-violet-500 hover:bg-violet-400 border-violet-700 text-white cursor-pointer shadow-sm'
                        }`}
                      >
                        {char}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setBuiltLetters([])}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ulangi Susunan Huruf
                </button>
              </div>
            )}

            {/* Sequence Builder Mode (Urutan Bilangan / Susun Kalimat / Suku Kata) */}
            {currentQuestion.mode === 'build-sequence' && currentQuestion.targetSequence && (
              <div className="space-y-4 w-full max-w-2xl flex flex-col items-center pb-1">
                {currentQuestion.visualAid?.pictureKey && (
                  <div className="bg-white rounded-2xl p-3 border-2 border-sky-100 shadow-xs">
                    <PictureIllustration
                      pictureKey={currentQuestion.visualAid.pictureKey}
                      className="w-20 h-20"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
                  {Array.from({ length: currentQuestion.targetSequence.length }).map((_, slotIdx) => {
                    const placed = builtSequence[slotIdx];
                    return (
                      <div
                        key={slotIdx}
                        className={`min-w-[72px] px-3.5 py-2.5 rounded-2xl border-2 border-dashed flex items-center justify-center font-display font-bold text-base sm:text-lg ${
                          placed
                            ? 'bg-emerald-500 border-emerald-700 border-solid text-white shadow-sm'
                            : 'bg-white border-sky-300 text-slate-400'
                        }`}
                      >
                        {placed ? placed.label : `${slotIdx + 1}`}
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {currentQuestion.sequencePool?.map((label, idx) => {
                    const used = builtSequence.some((item) => item.poolIdx === idx);
                    return (
                      <button
                        key={`${label}-${idx}`}
                        type="button"
                        disabled={used}
                        onClick={() => handlePickSequenceTile(idx, label)}
                        className={`px-4 py-2.5 rounded-2xl border-b-4 font-display font-bold text-base sm:text-lg toy-btn ${
                          used
                            ? 'bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed'
                            : 'bg-sky-500 hover:bg-sky-400 border-sky-700 text-white cursor-pointer shadow-sm'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setBuiltSequence([])}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Ulangi Urutan
                </button>
              </div>
            )}
          </div>

          {/* Feedback Jawaban Benar/Salah + Penjelasan Edukatif */}
          {feedbackState !== 'none' && (
            <div
              className={`relative z-10 rounded-2xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 ${
                feedbackState === 'correct'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-amber-400 text-slate-900'
              }`}
            >
              <div className="flex items-start sm:items-center gap-2.5 text-left">
                {feedbackState === 'correct' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0" />
                ) : (
                  <Lightbulb className="w-5 h-5 shrink-0 mt-0.5 sm:mt-0" />
                )}
                <div className="space-y-0.5">
                  <p className="font-display font-bold text-sm sm:text-base">
                    {feedbackState === 'correct'
                      ? 'Hebat! Jawabanmu benar!'
                      : 'Ayo coba sekali lagi! Kamu pasti bisa!'}
                  </p>
                  {feedbackState === 'correct' && currentQuestion.explanation && (
                    <p className="text-xs sm:text-sm text-emerald-50 font-medium leading-snug">
                      {currentQuestion.explanation}
                    </p>
                  )}
                </div>
              </div>

              {feedbackState === 'correct' && pendingNextStats && (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundSettings);
                    setActiveGesture('point');
                    advanceOrFinish(
                      pendingNextStats.correct,
                      pendingNextStats.wrong,
                      pendingNextStats.score
                    );
                  }}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-emerald-700 hover:bg-emerald-50 font-display font-bold text-xs sm:text-sm cursor-pointer shadow-xs"
                >
                  Lanjut
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
        </section>

        {/* KOLOM KANAN – PANEL PENDAMPING (Maskot & Panel Kamera/Hand Tracking Terkendali) */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Kotak Instruksi & Ilustrasi Maskot */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-sky-100 shadow-sm flex flex-col items-center">
            <MascotKoko
              mood={mascotMood}
              message={mascotMsg}
              size="sm"
              onSpeak={() => speakIndonesian(mascotMsg, { ...soundSettings, voiceEnabled: true })}
            />
          </div>

          {/* Panel Kamera & Hand Tracking (Di dalam kolomnya sendiri, overflow-hidden rapi) */}
          <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-sky-100 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-800">
                Kamera &amp; Pelacakan Tangan
              </h2>
              <span
                className={`text-xs font-bold ${
                  cameraActive ? 'text-emerald-700' : 'text-sky-700'
                }`}
              >
                {cameraActive ? 'Kamera: Aktif' : 'Kamera Siap'}
              </span>
            </div>

            {/* Viewport Kamera / Visualizer Proporsional & Tertutup Rapi */}
            <div className="relative w-full aspect-[4/3] rounded-2xl bg-slate-900 text-white overflow-hidden flex items-center justify-center">
              {cameraActive ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover -scale-x-100"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center gap-2 px-4">
                  <svg viewBox="0 0 120 100" className="w-20 h-16" aria-hidden="true">
                    <path
                      d="M42 84V52M54 84V30M66 84V34M78 84V44M42 66L26 52"
                      stroke={activeGesture === 'pinch' ? '#FB923C' : '#38BDF8'}
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    {[
                      [26, 52],
                      [42, 52],
                      [54, 30],
                      [66, 34],
                      [78, 44],
                      [60, 82],
                    ].map(([cx, cy], idx) => (
                      <circle key={idx} cx={cx} cy={cy} r="4.5" fill="#FACC15" />
                    ))}
                  </svg>
                  <p className="text-xs text-sky-200 font-medium leading-snug">
                    Kamera belum aktif · Siap integrasi MediaPipe Hand Landmarker
                  </p>
                </div>
              )}

              <div className="absolute bottom-2 left-2 right-2 bg-slate-950/80 rounded-xl px-2.5 py-1.5 text-[11px] font-medium text-sky-100 flex items-center justify-between">
                <span>
                  Gerakan:{' '}
                  {activeGesture === 'point'
                    ? 'Telunjuk'
                    : activeGesture === 'pinch'
                      ? 'Jepit'
                      : activeGesture === 'open_palm'
                        ? 'Telapak Terbuka'
                        : 'Geser Objek'}
                </span>
              </div>
            </div>

            {/* Gesture Preview Selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
              {[
                { id: 'point' as HandGestureMode, label: 'Telunjuk' },
                { id: 'pinch' as HandGestureMode, label: 'Jepit' },
                { id: 'open_palm' as HandGestureMode, label: 'Telapak' },
                { id: 'drag' as HandGestureMode, label: 'Geser' },
              ].map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActiveGesture(g.id)}
                  className={`px-2.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    activeGesture === g.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-sky-50 text-slate-600 hover:bg-sky-100'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleWebcamPreview}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              {cameraActive ? (
                <>
                  <CameraOff className="w-4 h-4" />
                  Matikan Pratinjau Kamera
                </>
              ) : (
                <>
                  <Camera className="w-4 h-4" />
                  Aktifkan Pratinjau Kamera
                </>
              )}
            </button>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              {cameraNotice ||
                'Kamera siap digunakan. Seluruh soal juga dapat dimainkan langsung dengan klik atau sentuhan.'}
            </p>
          </div>
        </aside>
      </div>

      {/* Bagian Bawah: Indikator Progres Soal dan Bintang (Terpisah & Tidak Bertumpuk) */}
      <div className="bg-white rounded-2xl px-5 py-3.5 border-2 border-sky-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex-1 min-w-[220px] flex items-center gap-3">
          <span className="text-xs sm:text-sm font-bold text-slate-700 whitespace-nowrap tabular-nums">
            Progres Soal {currentIdx + 1} / {questions.length}
          </span>
          <div className="flex-1 h-3.5 bg-sky-100 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full transition-all duration-300"
              style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs sm:text-sm font-bold text-slate-700">Bintang:</span>
          <div className="flex items-center gap-1" aria-label={`Bintang saat ini: ${currentStars} dari 3`}>
            {[1, 2, 3].map((s) => (
              <Star
                key={s}
                className={`w-5 h-5 transition-transform ${
                  s <= currentStars ? 'fill-amber-400 text-amber-500 scale-110' : 'text-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Pause Modal */}
      {paused && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
        >
          <div className="bg-white rounded-3xl border-2 border-sky-100 shadow-2xl max-w-sm w-full p-6 text-center space-y-4">
            <h2 id="pause-title" className="font-display text-2xl font-bold text-slate-800">
              Permainan Dijeda
            </h2>
            <p className="text-sm text-slate-600">
              Istirahat sebentar, lalu lanjutkan petualangan belajarmu bersama Koko!
            </p>
            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-b-4 border-emerald-700 text-white font-display font-bold text-base inline-flex items-center justify-center gap-2 toy-btn cursor-pointer"
              >
                <Play className="w-4 h-4 fill-white" />
                Lanjutkan Bermain
              </button>
              <button
                type="button"
                onClick={onExitToMenu}
                className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-display font-bold text-sm cursor-pointer"
              >
                Kembali ke Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { SoundSettings } from '../types/game';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType,
  gainAmount: number,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(Math.max(0.002, gainAmount), now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClickSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const vol = (settings.volume / 100) * 0.14;
  playTone(540, 0.09, 'triangle', vol);
}

export function playPinchSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const vol = (settings.volume / 100) * 0.15;
  playTone(620, 0.08, 'sine', vol);
  playTone(820, 0.08, 'sine', vol * 0.8, 0.04);
}

export function playSuccessSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const vol = (settings.volume / 100) * 0.18;
  playTone(523.25, 0.14, 'triangle', vol, 0);
  playTone(659.25, 0.14, 'triangle', vol, 0.09);
  playTone(783.99, 0.24, 'triangle', vol, 0.18);
}

export function playTryAgainSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const vol = (settings.volume / 100) * 0.14;
  playTone(340, 0.14, 'sine', vol, 0);
  playTone(290, 0.18, 'sine', vol, 0.11);
}

export function playCelebrationSound(settings: SoundSettings) {
  if (!settings.sfxEnabled) return;
  const vol = (settings.volume / 100) * 0.18;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.26, 'triangle', vol, idx * 0.1);
  });
}

export function speakIndonesian(text: string, settings: SoundSettings) {
  if (!settings.voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.96;
    utterance.pitch = 1.12;
    utterance.volume = Math.min(1, Math.max(0.1, settings.volume / 100));
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore speech synthesis blocks in restricted sandboxes
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

import { Volume2, X } from 'lucide-react';
import { SoundSettings } from '../types/game';
import { playClickSound, speakIndonesian } from '../utils/sound';

interface SoundModalProps {
  open: boolean;
  onClose: () => void;
  settings: SoundSettings;
  onChange: (next: SoundSettings) => void;
}

export function SoundModal({ open, onClose, settings, onChange }: SoundModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sound-modal-title"
    >
      <div className="bg-white rounded-3xl border-2 border-sky-100 shadow-2xl max-w-md w-full p-6 sm:p-7">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
              <Volume2 className="w-6 h-6" />
            </div>
            <div>
              <h2 id="sound-modal-title" className="font-display text-xl font-bold text-slate-800">
                Pengaturan Suara
              </h2>
              <p className="text-xs text-slate-500">Atur efek suara permainan & pemandu Koko</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pengaturan suara"
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
            <div>
              <p className="font-bold text-slate-800 text-sm">Efek Suara Permainan</p>
              <p className="text-xs text-slate-500">Bunyi lonceng saat memilih dan menang</p>
            </div>
            <button
              type="button"
              onClick={() => {
                const updated = { ...settings, sfxEnabled: !settings.sfxEnabled };
                onChange(updated);
                playClickSound(updated);
              }}
              className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                settings.sfxEnabled
                  ? 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {settings.sfxEnabled ? 'Aktif' : 'Mati'}
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-sky-50/70 border border-sky-100">
            <div>
              <p className="font-bold text-slate-800 text-sm">Suara Pemandu Koko</p>
              <p className="text-xs text-slate-500">Membacakan pertanyaan dan pujian</p>
            </div>
            <button
              type="button"
              onClick={() => {
                const updated = { ...settings, voiceEnabled: !settings.voiceEnabled };
                onChange(updated);
                if (updated.voiceEnabled) {
                  speakIndonesian('Halo teman-teman, suara pemandu Koko aktif!', updated);
                }
              }}
              className={`px-4 py-2 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                settings.voiceEnabled
                  ? 'bg-emerald-500 text-white border-b-2 border-emerald-700'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {settings.voiceEnabled ? 'Aktif' : 'Mati'}
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="volume-slider" className="font-bold text-slate-800 text-sm">
                Tingkat Volume
              </label>
              <span className="font-bold text-sm text-sky-700 tabular-nums">{settings.volume}%</span>
            </div>
            <input
              id="volume-slider"
              type="range"
              min={10}
              max={100}
              step={5}
              value={settings.volume}
              onChange={(e) => onChange({ ...settings, volume: Number(e.target.value) })}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSound(settings);
            onClose();
          }}
          className="mt-6 w-full py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 text-white font-display font-bold text-base toy-btn cursor-pointer"
        >
          Simpan Pengaturan
        </button>
      </div>
    </div>
  );
}

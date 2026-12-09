import { motion } from 'motion/react';
import { NB_EASE } from '../utils/motionPresets';
import type { SensoryPrefs } from '../utils/storage';
import { NeoTooltip } from './NeoTooltip';

interface SensoryToggleButtonsProps {
  prefs: SensoryPrefs;
  onToggleSound: () => void;
  onToggleHaptics: () => void;
}

export function SensoryToggleButtons({
  prefs,
  onToggleSound,
  onToggleHaptics,
}: SensoryToggleButtonsProps) {
  return (
    <div
      role="group"
      aria-label="Pengaturan efek suara dan getar"
      className="flex flex-wrap items-center gap-xs"
    >
      <NeoTooltip
        content={
          prefs.soundEnabled
            ? 'Klik untuk mematikan efek suara interaktif'
            : 'Klik untuk mengaktifkan efek suara interaktif'
        }
        bgClass="bg-[#A3E635]"
      >
        <motion.button
          type="button"
          aria-pressed={prefs.soundEnabled}
          onClick={onToggleSound}
          whileTap={{ x: 1.5, y: 1.5 }}
          transition={{ duration: 0.08, ease: NB_EASE }}
          className={`inline-flex items-center gap-xs min-h-[42px] px-md py-xs rounded-md border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
            prefs.soundEnabled
              ? 'bg-[#A3E635] text-black'
              : 'bg-white text-black hover:bg-[#FFF9E6]'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[18px] ${prefs.soundEnabled ? '' : 'opacity-65'}`}
            aria-hidden="true"
          >
            {prefs.soundEnabled ? 'music_note' : 'volume_off'}
          </span>
          <span className="whitespace-nowrap">
            {prefs.soundEnabled ? 'Efek Suara: Aktif' : 'Efek Suara: Mati'}
          </span>
        </motion.button>
      </NeoTooltip>

      <NeoTooltip
        content={
          prefs.hapticsEnabled
            ? 'Klik untuk mematikan umpan balik getar (haptik)'
            : 'Klik untuk mengaktifkan getar pada perangkat yang mendukung'
        }
        bgClass="bg-[#BAE6FD]"
      >
        <motion.button
          type="button"
          aria-pressed={prefs.hapticsEnabled}
          onClick={onToggleHaptics}
          whileTap={{ x: 1.5, y: 1.5 }}
          transition={{ duration: 0.08, ease: NB_EASE }}
          className={`inline-flex items-center gap-xs min-h-[42px] px-md py-xs rounded-md border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
            prefs.hapticsEnabled
              ? 'bg-[#BAE6FD] text-black'
              : 'bg-white text-black hover:bg-[#FFF9E6]'
          }`}
        >
          <span
            className={`material-symbols-outlined text-[18px] ${prefs.hapticsEnabled ? '' : 'opacity-50'}`}
            aria-hidden="true"
          >
            vibration
          </span>
          <span className="whitespace-nowrap">
            {prefs.hapticsEnabled ? 'Getar Haptik: Aktif' : 'Getar Haptik: Mati'}
          </span>
        </motion.button>
      </NeoTooltip>
    </div>
  );
}

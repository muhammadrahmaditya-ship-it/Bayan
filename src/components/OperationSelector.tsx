import { AnimatePresence, motion } from 'motion/react';
import { getOperationMetaForSetCount } from '../data/simulatorPresets';
import type { SetOperation } from '../types/bayanset';
import { NB_EASE } from '../utils/motionPresets';

interface OperationSelectorProps {
  setCount: 2 | 3;
  operations: SetOperation[];
  selectedOp: SetOperation | null;
  onToggleOperation: (op: SetOperation) => void;
}

export function OperationSelector({
  setCount,
  operations,
  selectedOp,
  onToggleOperation,
}: OperationSelectorProps) {
  const activeMeta = selectedOp ? getOperationMetaForSetCount(selectedOp, setCount) : null;
  const gridColsClass =
    setCount === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <div className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg flex flex-col gap-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5 min-w-0 flex-1">
          <h2 className="font-headline font-black text-title-lg text-black">Pilih Operasi Himpunan</h2>
          <span className="font-label font-semibold text-label-sm text-black/75 text-pretty">
            Klik tombol aktif sekali lagi untuk menonaktifkan arsiran.
          </span>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeMeta ? `${setCount}-${selectedOp}` : 'none'}
            initial={{ opacity: 0, y: -3, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 3, scale: 0.97 }}
            transition={{ duration: 0.13, ease: NB_EASE }}
            className={`max-w-full px-3 py-1 rounded-full border-2 border-black font-label font-extrabold text-xs text-black whitespace-normal break-words ${
              activeMeta ? 'bg-[#FFEE32] shadow-[2px_2px_0px_#000]' : 'bg-[#FFF9E6]'
            }`}
          >
            {activeMeta ? `Aktif: ${activeMeta.name} (${activeMeta.symbol})` : 'Belum dipilih'}
          </motion.span>
        </AnimatePresence>
      </div>

      <div
        role="group"
        aria-label="Pilihan operasi himpunan"
        className={`grid ${gridColsClass} gap-3 items-stretch`}
      >
        {operations.map((op) => {
          const meta = getOperationMetaForSetCount(op, setCount);
          const active = selectedOp === op;

          return (
            <motion.button
              key={op}
              type="button"
              aria-pressed={active}
              onClick={() => onToggleOperation(op)}
              whileTap={{ x: 2, y: 2 }}
              transition={{ duration: 0.08, ease: NB_EASE }}
              className={`w-full h-full min-h-[78px] min-w-0 p-3 rounded-lg border-[2.5px] border-black flex flex-col items-start justify-between gap-2 text-left transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                active
                  ? 'bg-[#FFEE32] text-black shadow-[4px_4px_0px_#000] -translate-x-[1px] -translate-y-[1px]'
                  : 'bg-white text-black hover:bg-[#BAE6FD] hover:-translate-x-[1px] hover:-translate-y-[1px] shadow-[3px_3px_0px_#000] active:shadow-none'
              }`}
            >
              <span className="w-full font-headline font-extrabold text-xs sm:text-sm leading-snug whitespace-normal break-words text-left">
                {meta.shortName}
              </span>
              <span
                className={`inline-block max-w-full px-2 py-0.5 rounded border-[1.5px] border-black font-math font-bold text-xs leading-snug whitespace-normal break-words text-left transition-colors duration-state-change ${
                  active ? 'bg-white text-black' : 'bg-[#FFF9E6] text-black'
                }`}
              >
                {meta.symbol}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

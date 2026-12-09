import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NB_EASE } from '../utils/motionPresets';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  titleId: string;
  title: string;
  subtitle?: string;
  icon?: string;
  iconBgClass?: string;
  closeLabel?: string;
  maxWidthClass?: string;
  children: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  titleId,
  title,
  subtitle,
  icon,
  iconBgClass = 'bg-[#FFEE32]',
  closeLabel = 'Tutup dialog',
  maxWidthClass = 'max-w-[600px]',
  children,
  footer,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14, ease: 'easeOut' }}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55"
          onClick={onClose}
        >
          <motion.div
            key="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.18, ease: NB_EASE }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full ${maxWidthClass} max-h-[85vh] overflow-y-auto overflow-x-hidden overscroll-contain bg-white border-4 border-black rounded-xl p-5 sm:p-6 shadow-[8px_8px_0px_#000] flex flex-col gap-5`}
          >
            <div className="w-full flex items-start justify-between gap-4 pb-3 border-b-[2.5px] border-black">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {icon && (
                  <span
                    className={`inline-flex items-center justify-center w-10 h-10 rounded-md ${iconBgClass} border-[2.5px] border-black shadow-[2px_2px_0px_#000] shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[22px] text-black" aria-hidden="true">
                      {icon}
                    </span>
                  </span>
                )}
                <div className="min-w-0 flex-1">
                  <h2
                    id={titleId}
                    className="font-headline font-black text-headline-md text-black text-pretty break-words"
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="font-label font-bold text-label-md text-black/75 text-pretty break-words mt-0.5">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={onClose}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#FECDD3] hover:bg-[#FB7185] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black shrink-0 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="w-full min-w-0">{children}</div>

            {footer && (
              <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-3 border-t-[2.5px] border-black">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

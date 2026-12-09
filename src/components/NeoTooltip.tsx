import { useId, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NB_EASE } from '../utils/motionPresets';

interface NeoTooltipProps {
  content: string;
  children: ReactNode;
  placement?: 'top' | 'bottom';
  align?: 'center' | 'start' | 'end';
  bgClass?: string;
}

export function NeoTooltip({
  content,
  children,
  placement = 'bottom',
  align = 'center',
  bgClass = 'bg-[#FFEE32]',
}: NeoTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  const verticalClass = placement === 'top' ? 'bottom-full mb-2' : 'top-full mt-2';
  const alignClass =
    align === 'start'
      ? 'left-0'
      : align === 'end'
      ? 'right-0'
      : 'left-1/2 -translate-x-1/2';

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocusCapture={() => setOpen(true)}
      onBlurCapture={() => setOpen(false)}
      aria-describedby={open ? tooltipId : undefined}
    >
      {children}

      <AnimatePresence>
        {open && (
          <motion.div
            id={tooltipId}
            role="tooltip"
            initial={{ opacity: 0, y: placement === 'top' ? 4 : -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === 'top' ? 3 : -3, scale: 0.96 }}
            transition={{ duration: 0.13, ease: NB_EASE }}
            className={`pointer-events-none absolute z-50 ${verticalClass} ${alignClass} w-max max-w-[230px] px-2.5 py-1.5 rounded-md ${bgClass} text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-label font-extrabold text-label-sm leading-snug text-pretty`}
          >
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

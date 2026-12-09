import { motion } from 'motion/react';
import type { AppPage } from '../types/bayanset';

interface MobileBottomTabBarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
}

const TAB_ITEMS: {
  id: Exclude<AppPage, 'hasil-kuis'>;
  label: string;
  icon: string;
}[] = [
  { id: 'beranda', label: 'Beranda', icon: 'home' },
  { id: 'materi', label: 'Materi', icon: 'menu_book' },
  { id: 'simulator', label: 'Simulator', icon: 'hub' },
  { id: 'kuis', label: 'Kuis', icon: 'quiz' },
  { id: 'tentang', label: 'Tentang', icon: 'info' },
];

export function MobileBottomTabBar({ currentPage, onNavigate }: MobileBottomTabBarProps) {
  const activeNavId = currentPage === 'hasil-kuis' ? 'kuis' : currentPage;

  return (
    <nav
      aria-label="Navigasi utama seluler"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t-[3px] border-black px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 gap-1.5">
        {TAB_ITEMS.map((item) => {
          const isActive = activeNavId === item.id;
          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={{ y: 1.5 }}
              transition={{ duration: 0.08 }}
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[50px] px-1 py-1.5 rounded-md border-[2.5px] flex flex-col items-center justify-center gap-1 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                isActive
                  ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000] -translate-y-[1px]'
                  : 'bg-transparent text-black/80 border-transparent hover:bg-[#FFF9E6] hover:border-black'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[20px] shrink-0 ${
                  isActive ? 'material-symbols-filled text-black' : ''
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap tracking-tight ${
                  isActive ? 'font-headline font-black' : 'font-headline font-bold'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}

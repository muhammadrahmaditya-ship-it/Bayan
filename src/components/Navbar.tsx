import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { AppPage } from '../types/bayanset';
import { NB_EASE } from '../utils/motionPresets';
import type { ThemeMode } from '../utils/storage';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: Exclude<AppPage, 'hasil-kuis'>; label: string; icon: string }[] = [
  { id: 'beranda', label: 'Beranda', icon: 'home' },
  { id: 'materi', label: 'Materi', icon: 'menu_book' },
  { id: 'simulator', label: 'Simulator', icon: 'hub' },
  { id: 'kuis', label: 'Kuis', icon: 'quiz' },
  { id: 'tentang', label: 'Tentang', icon: 'info' },
];

export function Navbar({ currentPage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isTappedOpen, setIsTappedOpen] = useState(false);
  const pillRef = useRef<HTMLDivElement>(null);

  const activeNavId = currentPage === 'hasil-kuis' ? 'kuis' : currentPage;
  const isDark = theme === 'dark';
  const isCompact = isScrolled && !isHovered && !isFocused && !isTappedOpen;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => (prev ? y > 24 : y > 48));
      if (y <= 24) {
        setIsTappedOpen(false);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Collapse tapped expansion when tapping outside or scrolling while expanded
  useEffect(() => {
    if (!isTappedOpen) return;
    const handlePointerDown = (e: PointerEvent) => {
      if (pillRef.current && !pillRef.current.contains(e.target as Node)) {
        setIsTappedOpen(false);
      }
    };
    const handleScrollClose = () => {
      if (window.scrollY > 48) {
        setIsTappedOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('scroll', handleScrollClose, { passive: true });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('scroll', handleScrollClose);
    };
  }, [isTappedOpen]);

  const handleBrandClick = () => {
    if (isCompact) {
      setIsTappedOpen(true);
      return;
    }
    setIsTappedOpen(false);
    onNavigate('beranda');
  };

  const handleNavClick = (page: AppPage) => {
    setIsTappedOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 h-[60px] md:h-[82px] px-sm sm:px-lg md:px-2xl flex items-center justify-center pointer-events-none">
      <div className="relative w-full max-w-7xl flex justify-center">
        <motion.div
          ref={pillRef}
          layout
          style={{ borderRadius: 9999 }}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') setIsHovered(false);
          }}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={() => setIsFocused(false)}
          initial={false}
          animate={{
            y: isScrolled ? 2 : 0,
          }}
          transition={{
            y: { duration: 0.2, ease: NB_EASE },
            layout: { duration: 0.24, ease: NB_EASE },
          }}
          className={`pointer-events-auto flex items-center bg-white border-[3px] border-black ${
            isCompact
              ? 'w-fit justify-center px-3.5 py-1.5 shadow-[4px_4px_0px_#000]'
              : 'w-full max-w-7xl justify-between px-3 sm:px-md md:px-lg py-1 md:py-2 gap-sm md:gap-md shadow-[5px_5px_0px_#000]'
          }`}
        >
          {/* Brand Logo & Name */}
          <motion.button
            layout="position"
            type="button"
            onClick={handleBrandClick}
            aria-label={isCompact ? 'Perluas bilah navigasi BayanSet' : 'BayanSet — Kembali ke Beranda'}
            className={`inline-flex items-center gap-2 sm:gap-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-full shrink-0 group ${
              isCompact ? 'px-0.5' : 'pr-xs'
            }`}
          >
            <span
              className={`inline-flex items-center justify-center rounded-full bg-[#FFEE32] border-[2.5px] border-black shadow-[2px_2px_0px_#000] transition-transform duration-state-change group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:translate-y-0.5 shrink-0 ${
                isCompact ? 'w-7 h-7 md:w-8 md:h-8' : 'w-8 h-8 md:w-10 md:h-10'
              }`}
              aria-hidden="true"
            >
              <svg
                className={isCompact ? 'w-[16px] h-[16px] md:w-[17px] md:h-[17px]' : 'w-[16px] h-[16px] md:w-[20px] md:h-[20px]'}
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="9.5" cy="12" r="6" fill="#60A5FA" fillOpacity="0.75" stroke="#000000" strokeWidth="2" />
                <circle cx="14.5" cy="12" r="6" fill="#F472B6" fillOpacity="0.7" stroke="#000000" strokeWidth="2" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span
                className={`font-display font-black tracking-tight text-black leading-tight whitespace-nowrap ${
                  isCompact ? 'text-[15px] md:text-[16px]' : 'text-[16px] md:text-[20px]'
                }`}
              >
                BayanSet
              </span>
              {!isCompact && (
                <span className="hidden lg:inline font-label text-label-sm font-bold text-black/80 whitespace-nowrap">
                  Himpunan Terintegrasi Islam
                </span>
              )}
            </span>
          </motion.button>

          {/* Expanded Controls: Desktop Navigation Pills + Theme Toggle */}
          {!isCompact && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.18, delay: 0.05, ease: NB_EASE }}
              className="flex items-center gap-xs md:gap-sm lg:gap-md shrink-0"
            >
              {/* Desktop Navigation Pills */}
              <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-xs lg:gap-sm">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNavId === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ x: 1.5, y: 1.5 }}
                      transition={{ duration: 0.08 }}
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`inline-flex items-center gap-1.5 rounded-full border-[2.5px] font-headline font-extrabold whitespace-nowrap shrink-0 px-3 lg:px-lg py-1.5 text-label-md lg:text-label-lg transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                        isActive
                          ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                          : 'bg-transparent text-black border-transparent hover:bg-[#A3E635] hover:border-black hover:shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[16px] shrink-0 ${
                          isActive ? 'material-symbols-filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </nav>

              {/* Theme Toggle (Mobile & Desktop in Expanded State) */}
              <motion.button
                type="button"
                whileTap={{ x: 1.5, y: 1.5 }}
                transition={{ duration: 0.08 }}
                onClick={onToggleTheme}
                aria-pressed={isDark}
                aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
                title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                className={`theme-toggle-btn inline-flex items-center justify-center gap-1 min-w-[40px] h-[36px] md:h-[38px] px-2.5 rounded-full border-[2.5px] border-black font-headline font-black text-label-sm shadow-[2px_2px_0px_#000] active:shadow-none transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  isDark ? 'bg-[#FFEE32] text-black' : 'bg-[#141416] text-[#FFEE32]'
                }`}
              >
                <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                  {isDark ? 'light_mode' : 'dark_mode'}
                </span>
                <span className="hidden sm:inline md:hidden xl:inline">{isDark ? 'Terang' : 'Gelap'}</span>
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </header>
  );
}

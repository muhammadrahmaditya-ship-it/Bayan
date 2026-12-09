import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const activeNavId = currentPage === 'hasil-kuis' ? 'kuis' : currentPage;
  const isDark = theme === 'dark';
  const isCompact = isScrolled && !isHovered && !isFocused && !mobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (page: AppPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 h-[72px] md:h-[82px] px-sm sm:px-lg md:px-2xl flex items-center justify-center pointer-events-none">
      <div className="relative w-full max-w-7xl flex justify-center">
        <motion.div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={() => setIsFocused(false)}
          initial={false}
          animate={{
            y: isScrolled ? 2 : 0,
          }}
          transition={{ duration: 0.2, ease: NB_EASE }}
          className={`pointer-events-auto flex items-center justify-between rounded-full bg-white border-[3px] border-black transition-[max-width,padding,gap,box-shadow] duration-200 ease-out ${
            isCompact
              ? 'w-full max-w-[460px] md:max-w-[760px] px-sm sm:px-md py-1.5 gap-sm shadow-[4px_4px_0px_#000]'
              : 'w-full max-w-7xl px-md sm:px-lg py-2 gap-md md:gap-lg shadow-[5px_5px_0px_#000]'
          }`}
        >
          {/* Brand Logo & Name */}
          <button
            type="button"
            onClick={() => handleNavClick('beranda')}
            className="inline-flex items-center gap-sm sm:gap-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-full pr-xs shrink-0 group"
          >
            <span
              className={`inline-flex items-center justify-center rounded-full bg-[#FFEE32] border-[2.5px] border-black shadow-[2px_2px_0px_#000] transition-all duration-state-change group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:translate-y-0.5 shrink-0 ${
                isCompact ? 'w-9 h-9' : 'w-10 h-10'
              }`}
              aria-hidden="true"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="9.5" cy="12" r="6" fill="#60A5FA" fillOpacity="0.75" stroke="#000000" strokeWidth="2" />
                <circle cx="14.5" cy="12" r="6" fill="#F472B6" fillOpacity="0.7" stroke="#000000" strokeWidth="2" />
              </svg>
            </span>
            <span className="flex flex-col">
              <span
                className={`font-display font-black tracking-tight text-black leading-tight whitespace-nowrap transition-all duration-200 ${
                  isCompact ? 'text-[17px] md:text-[18px]' : 'text-[18px] md:text-[20px]'
                }`}
              >
                BayanSet
              </span>
              <span
                className={`font-label text-label-sm font-bold text-black/80 whitespace-nowrap overflow-hidden transition-all duration-200 ${
                  isCompact ? 'hidden' : 'hidden lg:inline'
                }`}
              >
                Himpunan Terintegrasi Islam
              </span>
            </span>
          </button>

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
                  className={`inline-flex items-center gap-1.5 rounded-full border-[2.5px] font-headline font-extrabold whitespace-nowrap shrink-0 transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                    isCompact ? 'px-md py-1.5 text-label-md' : 'px-lg py-1.5 text-label-lg'
                  } ${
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

          {/* Mobile Actions: Theme Toggle + Menu */}
          <div className="md:hidden flex items-center gap-xs sm:gap-sm">
            <motion.button
              type="button"
              whileTap={{ x: 1.5, y: 1.5 }}
              transition={{ duration: 0.08 }}
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
              className={`theme-toggle-btn inline-flex items-center justify-center gap-1 min-w-[44px] h-[44px] px-2.5 rounded-full border-[2.5px] border-black font-headline font-black text-label-sm shadow-[2px_2px_0px_#000] active:shadow-none transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                isDark ? 'bg-[#FFEE32] text-black' : 'bg-[#141416] text-[#FFEE32]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
              <span className="hidden sm:inline">{isDark ? 'Terang' : 'Gelap'}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ x: 1.5, y: 1.5 }}
              transition={{ duration: 0.08 }}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-full bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[2px_2px_0px_#000] active:shadow-none transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label="Navigasi seluler"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.16, ease: NB_EASE }}
              className="md:hidden pointer-events-auto absolute top-full mt-2 inset-x-0 mx-auto max-w-[460px] rounded-2xl border-[3px] border-black bg-[#FFFDF5] p-md shadow-[5px_5px_0px_#000]"
            >
              <div className="flex flex-col gap-xs">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeNavId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`min-h-[44px] px-lg py-sm rounded-full border-[2.5px] font-headline font-extrabold text-label-lg flex items-center gap-sm text-left transition-all duration-state-change ${
                        isActive
                          ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                          : 'bg-white text-black border-black/40 hover:border-black hover:bg-[#A3E635] shadow-[2px_2px_0px_#000]'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          isActive ? 'material-symbols-filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

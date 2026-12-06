import { useState } from 'react';
import type { AppPage } from '../types/bayanset';
import type { ThemeMode } from '../utils/storage';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { id: Exclude<AppPage, 'hasil-kuis'>; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'kuis', label: 'Kuis' },
  { id: 'tentang', label: 'Tentang' },
];

export function Navbar({ currentPage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNavId = currentPage === 'hasil-kuis' ? 'kuis' : currentPage;
  const isDark = theme === 'dark';

  const handleNavClick = (page: AppPage) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b-[3px] border-black shadow-[0_4px_0px_#000]">
      <div className="max-w-7xl mx-auto px-lg md:px-2xl h-[76px] flex items-center justify-between gap-lg">
        {/* Brand Logo & Name */}
        <button
          type="button"
          onClick={() => handleNavClick('beranda')}
          className="inline-flex items-center gap-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-md shrink-0 group"
        >
          <span
            className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#FFEE32] border-[3px] border-black shadow-[3px_3px_0px_#000] transition-transform duration-state-change group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-active:translate-x-0.5 group-active:translate-y-0.5 shrink-0"
            aria-hidden="true"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="9.5" cy="12" r="6" fill="#60A5FA" fillOpacity="0.75" stroke="#000000" strokeWidth="2" />
              <circle cx="14.5" cy="12" r="6" fill="#F472B6" fillOpacity="0.7" stroke="#000000" strokeWidth="2" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="font-display font-black text-[20px] tracking-tight text-black leading-tight whitespace-nowrap">
              BayanSet
            </span>
            <span className="font-label text-label-sm font-bold text-black hidden sm:inline whitespace-nowrap">
              Himpunan Terintegrasi Islam
            </span>
          </span>
        </button>

        {/* Desktop Navigation + Theme Switcher */}
        <div className="hidden md:flex items-center gap-sm">
          <nav aria-label="Navigasi utama" className="flex items-center gap-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-lg py-sm rounded-md border-[2.5px] border-black font-headline font-extrabold text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                    isActive
                      ? 'bg-[#FFEE32] text-black shadow-[3px_3px_0px_#000] -translate-x-[1px] -translate-y-[1px]'
                      : 'bg-white text-black hover:bg-[#A3E635] hover:shadow-[3px_3px_0px_#000] hover:-translate-x-[1px] hover:-translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Actions: Theme Toggle + Hamburger */}
        <div className="md:hidden flex items-center gap-sm">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
            className={`theme-toggle-btn inline-flex items-center justify-center gap-1 min-w-[44px] h-[44px] px-2.5 rounded-md border-[3px] border-black font-headline font-black text-label-sm shadow-[3px_3px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
              isDark ? 'bg-[#FFEE32] text-black' : 'bg-[#141416] text-[#FFEE32]'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
            <span className="hidden sm:inline">{isDark ? 'Terang' : 'Gelap'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[3px_3px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Navigasi seluler"
          className="md:hidden border-t-[3px] border-black bg-[#FFFDF5] px-lg py-md"
        >
          <div className="flex flex-col gap-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-lg py-sm rounded-md border-[2.5px] border-black font-headline font-extrabold text-label-lg flex items-center text-left transition-all duration-state-change ${
                    isActive
                      ? 'bg-[#FFEE32] text-black shadow-[3px_3px_0px_#000]'
                      : 'bg-white text-black hover:bg-[#A3E635] shadow-[2px_2px_0px_#000]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

import type { AppPage } from '../types/bayanset';

interface FooterProps {
  onNavigate: (page: AppPage) => void;
}

const FOOTER_LINKS: { id: Exclude<AppPage, 'hasil-kuis'>; label: string }[] = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'materi', label: 'Materi' },
  { id: 'simulator', label: 'Simulator' },
  { id: 'kuis', label: 'Kuis' },
  { id: 'tentang', label: 'Tentang' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t-[3px] border-black py-2xl">
      <div className="max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 md:grid-cols-12 gap-xl items-start">
        <div className="md:col-span-5 flex flex-col gap-sm">
          <div className="inline-flex items-center gap-sm">
            <span
              className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#FFEE32] border-[2.5px] border-black shadow-[2px_2px_0px_#000] shrink-0"
              aria-hidden="true"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="9.5" cy="12" r="6" fill="#60A5FA" fillOpacity="0.75" stroke="#000000" strokeWidth="2" />
                <circle cx="14.5" cy="12" r="6" fill="#F472B6" fillOpacity="0.7" stroke="#000000" strokeWidth="2" />
              </svg>
            </span>
            <span className="font-display font-black text-title-lg text-black">BayanSet</span>
          </div>
          <p className="font-body text-body-md text-black/85 max-w-sm text-pretty">
            Media pembelajaran matematika interaktif materi Himpunan Terintegrasi Islam untuk siswa kelas VII SMP/MTs.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-sm">
          <h3 className="font-headline font-black text-label-lg text-black uppercase tracking-wide">Tautan Cepat</h3>
          <ul className="flex flex-col gap-xs">
            {FOOTER_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="font-body font-bold text-body-md text-black hover:bg-[#FFEE32] px-xs py-0.5 rounded-sm border border-transparent hover:border-black transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4 flex flex-col gap-sm">
          <div className="p-lg rounded-lg bg-[#A3E635] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-start gap-sm">
            <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
              save
            </span>
            <p className="font-body font-semibold text-body-md text-black text-pretty">
              Progres belajar dan hasil kuis Anda tersimpan secara lokal di browser perangkat ini tanpa memerlukan akun.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import type { AppPage, SimulatorPreset } from '../types/bayanset';
import { useGsapPageAnimations } from '../utils/gsapAnimations';

interface BerandaPageProps {
  onNavigate: (page: AppPage) => void;
  onLaunchPreset: (presetId: SimulatorPreset['id']) => void;
}

type HeroOp = 'inter' | 'union' | 'diff';

const HERO_OP_STATES: Record<
  HeroOp,
  { badge: string }
> = {
  inter: {
    badge: 'A ∩ B = {Ahmad, Bilal}',
  },
  union: {
    badge: 'A ∪ B = {Zayd, Umar, Ahmad, Bilal, Hasan, Yusuf}',
  },
  diff: {
    badge: 'A − B = {Zayd, Umar}',
  },
};

export function BerandaPage({ onNavigate, onLaunchPreset }: BerandaPageProps) {
  const [heroOp, setHeroOp] = useState<HeroOp>('inter');
  const opState = HERO_OP_STATES[heroOp];
  const rootRef = useRef<HTMLElement>(null);
  useGsapPageAnimations(rootRef);

  return (
    <main id="beranda" ref={rootRef} className="flex-1">
      {/* 2. Hero Section */}
      <section className="py-2xl md:py-section border-b-[3px] border-black nb-grid-bg">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-2xl lg:gap-3xl items-center">
          {/* Left Copy & CTAs */}
          <div data-gsap-mount className="lg:col-span-6 flex flex-col gap-lg min-w-0">
            <div className="inline-flex items-center gap-xs self-start px-lg py-xs rounded-full bg-[#A3E635] border-[3px] border-black shadow-[3px_3px_0px_#000] text-black">
              <span className="material-symbols-outlined text-[18px] text-black shrink-0" aria-hidden="true">
                school
              </span>
              <span className="font-headline font-extrabold text-label-md">Matematika Kelas VII SMP/MTs</span>
            </div>

            <h1 className="font-display font-black text-display-lg-mobile md:text-display-lg text-black text-balance">
              Pahami Konsep Himpunan Secara Visual &amp; Kontekstual Islami
            </h1>

            <p className="font-body font-medium text-body-lg text-black/85 max-w-prose text-pretty">
              BayanSet membantu siswa mengeksplorasi relasi dua himpunan, memanipulasi Diagram Venn secara langsung, dan menghubungkannya dengan contoh kehidupan Islami sehari-hari.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-md pt-xs">
              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[5px_5px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  menu_book
                </span>
                <span>Mulai Belajar</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('simulator')}
                className="inline-flex items-center justify-center gap-sm min-h-[48px] px-xl py-md rounded-md bg-[#F472B6] text-black border-[3px] border-black shadow-[5px_5px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  hub
                </span>
                <span>Coba Simulator Venn</span>
              </button>
            </div>

            {/* Free Access Note */}
            <div className="inline-flex items-start sm:items-center gap-xs self-start px-md py-xs rounded-md bg-white border-2 border-black shadow-[3px_3px_0px_#000] text-black max-w-full">
              <span className="material-symbols-outlined material-symbols-filled text-[18px] text-[#15803D] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true">
                verified
              </span>
              <span className="font-body font-semibold text-body-md text-pretty">
                Gratis dan langsung dapat diakses tanpa perlu registrasi atau login.
              </span>
            </div>

            {/* Compact Doa Sebelum Belajar Card */}
            <aside
              aria-label="Doa sebelum belajar"
              className="bg-[#FFF9E6] border-[3px] border-black rounded-lg shadow-[4px_4px_0px_#000] p-md flex flex-col gap-sm max-w-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-xs">
                <div className="flex items-center gap-xs">
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#A3E635] border-2 border-black text-black shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[16px]">volunteer_activism</span>
                  </span>
                  <span className="font-headline font-black text-label-lg text-black">
                    Doa Sebelum Belajar
                  </span>
                </div>
                <span className="px-sm py-0.5 rounded-full bg-[#FFEE32] border-2 border-black font-label font-extrabold text-label-sm text-black">
                  QS. Taha [20]: 114
                </span>
              </div>

              <div className="bg-white border-2 border-black rounded-md px-md py-sm flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-bold text-[20px] md:text-[22px] leading-[1.8] text-black sm:order-2 sm:text-right shrink-0"
                >
                  رَبِّ زِدْنِيْ عِلْمًا
                </p>
                <div className="flex flex-col gap-0.5 min-w-0 sm:order-1">
                  <p className="font-body font-bold italic text-[13px] text-black">
                    Rabbi zidnī ‘ilmā
                  </p>
                  <p className="font-body font-medium text-[13px] text-black/85 text-pretty">
                    “Ya Tuhanku, tambahkanlah ilmu kepadaku.”
                  </p>
                </div>
              </div>
            </aside>
          </div>

          {/* Right Interactive Hero Visual (2-Set Venn Diagram Preview) */}
          <div data-gsap-mount className="lg:col-span-6 min-w-0">
            <article className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg">
              <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
                <div className="min-w-0">
                  <h2 className="font-headline font-black text-title-lg text-black">
                    Pratinjau Interaktif Diagram Venn
                  </h2>
                  <p className="font-label font-bold text-label-md text-black/75">
                    Kegiatan Santri: Tilawah (A) &amp; Tahfiz (B)
                  </p>
                </div>
                <span className="px-md py-xs rounded-lg bg-[#FFEE32] border-[2.5px] border-black shadow-[3px_3px_0px_#000] text-black font-math font-bold text-math-md break-words max-w-full self-start sm:self-auto">
                  {opState.badge}
                </span>
              </header>

              {/* SVG Venn Diagram (Uniform shading + white unselected) */}
              <div className="bg-[#FFFDF5] border-[3px] border-black rounded-lg p-md">
                <svg
                  viewBox="0 0 444 244"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagram Venn dua himpunan A Tilawah dan B Tahfiz di dalam semesta S"
                >
                  <defs>
                    <pattern
                      id="hero-hatch"
                      width="8"
                      height="8"
                      patternTransform="rotate(45 0 0)"
                      patternUnits="userSpaceOnUse"
                    >
                      <line x1="0" y1="0" x2="0" y2="8" stroke="var(--venn-hatch-stroke)" strokeWidth="2" />
                    </pattern>
                    <clipPath id="hero-clip-a">
                      <circle cx="170" cy="126" r="76" />
                    </clipPath>
                    <mask id="hero-mask-onlyA">
                      <rect x="0" y="0" width="444" height="244" fill="black" />
                      <circle cx="170" cy="126" r="76" fill="white" />
                      <circle cx="270" cy="126" r="76" fill="black" />
                    </mask>
                    <mask id="hero-mask-bothAB">
                      <rect x="0" y="0" width="444" height="244" fill="black" />
                      <g clipPath="url(#hero-clip-a)">
                        <circle cx="270" cy="126" r="76" fill="white" />
                      </g>
                    </mask>
                    <mask id="hero-mask-onlyB">
                      <rect x="0" y="0" width="444" height="244" fill="black" />
                      <circle cx="270" cy="126" r="76" fill="white" />
                      <circle cx="170" cy="126" r="76" fill="black" />
                    </mask>
                  </defs>

                  <rect x="12" y="12" width="424" height="224" rx="8" fill="var(--venn-shadow)" />
                  <rect
                    x="6"
                    y="6"
                    width="424"
                    height="224"
                    rx="8"
                    fill="var(--venn-frame-bg)"
                    stroke="var(--venn-stroke)"
                    strokeWidth="3"
                  />

                  {[
                    {
                      key: 'onlyA',
                      maskId: 'hero-mask-onlyA',
                      active: heroOp === 'union' || heroOp === 'diff',
                    },
                    {
                      key: 'bothAB',
                      maskId: 'hero-mask-bothAB',
                      active: heroOp === 'union' || heroOp === 'inter',
                    },
                    {
                      key: 'onlyB',
                      maskId: 'hero-mask-onlyB',
                      active: heroOp === 'union',
                    },
                  ].map((region, idx) => (
                    <motion.g
                      key={region.key}
                      mask={`url(#${region.maskId})`}
                      initial={false}
                      animate={{ opacity: region.active ? 1 : 0 }}
                      transition={{
                        duration: 0.28,
                        delay: region.active ? idx * 0.03 : 0,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <rect
                        x="6"
                        y="6"
                        width="424"
                        height="224"
                        rx="8"
                        fill="var(--venn-shade-bg)"
                        style={{ fillOpacity: 'var(--venn-shade-opacity)' }}
                      />
                      <rect x="6" y="6" width="424" height="224" rx="8" fill="url(#hero-hatch)" />
                    </motion.g>
                  ))}

                  <rect x="16" y="14" width="168" height="24" rx="4" fill="#A3E635" stroke="var(--venn-stroke)" strokeWidth="2" />
                  <text x="100" y="30" textAnchor="middle" fill="#000000" fontFamily="Nunito Sans, sans-serif" fontSize="11.5" fontWeight="900">
                    S = 7 (Santri Kelas VII)
                  </text>

                  <motion.circle
                    cx="170"
                    cy="126"
                    r="76"
                    fill="none"
                    stroke="var(--venn-stroke)"
                    initial={false}
                    animate={{ strokeWidth: 4 }}
                    transition={{ duration: 0.22 }}
                  />
                  <motion.circle
                    cx="270"
                    cy="126"
                    r="76"
                    fill="none"
                    stroke="var(--venn-stroke)"
                    initial={false}
                    animate={{ strokeWidth: heroOp === 'diff' ? 3 : 4 }}
                    transition={{ duration: 0.22 }}
                  />

                  <text x="122" y="45" fill="var(--venn-text)" fontFamily="Nunito Sans, sans-serif" fontSize="13" fontWeight="900">
                    A (Tilawah)
                  </text>
                  <text x="252" y="45" fill="var(--venn-text)" fontFamily="Nunito Sans, sans-serif" fontSize="13" fontWeight="900">
                    B (Tahfiz)
                  </text>

                  <text x="132" y="118" textAnchor="middle" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="12" fontWeight="700">
                    • Zayd
                  </text>
                  <text x="132" y="140" textAnchor="middle" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="12" fontWeight="700">
                    • Umar
                  </text>

                  <text x="220" y="118" textAnchor="middle" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="12" fontWeight="800">
                    • Ahmad
                  </text>
                  <text x="220" y="140" textAnchor="middle" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="12" fontWeight="800">
                    • Bilal
                  </text>

                  <text x="308" y="118" textAnchor="middle" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="12" fontWeight="700">
                    • Hasan
                  </text>
                  <text x="308" y="140" textAnchor="middle" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="12" fontWeight="700">
                    • Yusuf
                  </text>

                  <text x="412" y="214" textAnchor="end" fill="var(--venn-text)" fontFamily="Open Sans, sans-serif" fontSize="11" fontWeight="700">
                    Di luar A &amp; B: Faris
                  </text>
                </svg>
              </div>

              {/* Quick Interactive Operation Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <span className="font-headline font-extrabold text-label-md text-black">Coba klik operasi:</span>
                <div className="flex flex-wrap gap-sm" role="group" aria-label="Pilih operasi pratinjau">
                  {(
                    [
                      { op: 'inter', label: 'Irisan (A ∩ B)' },
                      { op: 'union', label: 'Gabungan (A ∪ B)' },
                      { op: 'diff', label: 'Selisih (A − B)' },
                    ] as const
                  ).map((item) => {
                    const active = heroOp === item.op;
                    return (
                      <button
                        key={item.op}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setHeroOp(item.op)}
                        className={`px-md py-xs rounded-full border-[2.5px] border-black font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                          active
                            ? 'bg-[#FFEE32] text-black shadow-[3px_3px_0px_#000] -translate-x-[1px] -translate-y-[1px]'
                            : 'bg-white text-black hover:bg-[#BAE6FD] shadow-[2px_2px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Ringkasan Alur Belajar (3 Langkah Utama) */}
      <section className="py-3xl md:py-section bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl flex flex-col gap-2xl">
          <div data-gsap-card className="flex flex-col gap-xs max-w-2xl">
            <h2 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
              Alur Belajar Terarah dalam 3 Langkah
            </h2>
            <p className="font-body text-body-lg text-black/80 text-pretty">
              Ikuti tahapan belajar yang disusun bertahap dari pemahaman konsep dasar hingga latihan mandiri.
            </p>
          </div>

          <div data-gsap-group className="grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
            <article data-gsap-item className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md h-full">
              <div className="flex items-center justify-between gap-sm">
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-[#BAE6FD] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md">
                  Langkah 1
                </span>
                <span className="material-symbols-outlined text-[24px] text-black hidden md:inline-block" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
              <h3 className="font-headline font-black text-title-lg text-black">Pelajari Materi Bertahap</h3>
              <p className="font-body text-body-md text-black/80 text-pretty flex-1">
                Pahami pengertian himpunan, notasi kurung kurawal, jenis himpunan, dan operasi dasar dengan penjelasan yang mudah diikuti.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('materi')}
                className="self-start px-md py-xs rounded-md bg-[#FFEE32] border-2 border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-lg text-black hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                Buka Materi →
              </button>
            </article>

            <article data-gsap-item className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md h-full">
              <div className="flex items-center justify-between gap-sm">
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-[#FFEE32] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md">
                  Langkah 2
                </span>
                <span className="material-symbols-outlined text-[24px] text-black hidden md:inline-block" aria-hidden="true">
                  arrow_forward
                </span>
              </div>
              <h3 className="font-headline font-black text-title-lg text-black">Eksplorasi Simulator Diagram Venn</h3>
              <p className="font-body text-body-md text-black/80 text-pretty flex-1">
                Masukkan anggota atau kardinalitas Himpunan A, B, dan Semesta S, lalu amati perubahan wilayah diagram secara langsung.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('simulator')}
                className="self-start px-md py-xs rounded-md bg-[#F472B6] border-2 border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-lg text-black hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                Buka Simulator →
              </button>
            </article>

            <article data-gsap-item className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md h-full">
              <div className="flex items-center justify-between gap-sm">
                <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-[#A3E635] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md">
                  Langkah 3
                </span>
                <span className="material-symbols-outlined text-[24px] text-black" aria-hidden="true">
                  task_alt
                </span>
              </div>
              <h3 className="font-headline font-black text-title-lg text-black">Uji Pemahaman via Kuis</h3>
              <p className="font-body text-body-md text-black/80 text-pretty flex-1">
                Kerjakan soal latihan interaktif dan dapatkan umpan balik langsung untuk memastikan setiap konsep telah dipahami.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('kuis')}
                className="self-start px-md py-xs rounded-md bg-[#A3E635] border-2 border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-lg text-black hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                Mulai Kuis →
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Daftar Tujuan Pembelajaran (Learning Objectives) */}
      <section className="py-3xl md:py-section bg-white border-y-[3px] border-black">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          <div data-gsap-card className="lg:col-span-5 flex flex-col gap-sm">
            <h2 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
              Tujuan Pembelajaran
            </h2>
            <p className="font-body text-body-lg text-black/80 text-pretty">
              Kompetensi inti materi Himpunan kelas VII SMP/MTs yang akan dikuasai setelah belajar menggunakan BayanSet.
            </p>
          </div>

          <div data-gsap-group className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div data-gsap-item className="flex items-start gap-md p-lg rounded-xl bg-[#FFFDF5] border-[3px] border-black shadow-[4px_4px_0px_#000]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#60A5FA] border-2 border-black shrink-0">
                <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-xs">
                <h3 className="font-headline font-extrabold text-title-md text-black">Pengertian &amp; Notasi Himpunan</h3>
                <p className="font-body text-body-md text-black/80">
                  Menyatakan himpunan dengan kata-kata, notasi pembentuk, dan daftar anggota.
                </p>
              </div>
            </div>

            <div data-gsap-item className="flex items-start gap-md p-lg rounded-xl bg-[#FFFDF5] border-[3px] border-black shadow-[4px_4px_0px_#000]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#FFEE32] border-2 border-black shrink-0">
                <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-xs">
                <h3 className="font-headline font-extrabold text-title-md text-black">Jenis Himpunan</h3>
                <p className="font-body text-body-md text-black/80">
                  Mengenal himpunan kosong, semesta (S), himpunan bagian, dan saling lepas.
                </p>
              </div>
            </div>

            <div data-gsap-item className="flex items-start gap-md p-lg rounded-xl bg-[#FFFDF5] border-[3px] border-black shadow-[4px_4px_0px_#000]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#F472B6] border-2 border-black shrink-0">
                <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-xs">
                <h3 className="font-headline font-extrabold text-title-md text-black">Gabungan &amp; Irisan</h3>
                <p className="font-body text-body-md text-black/80">
                  Menentukan hasil operasi <span className="font-math text-math-md font-bold">A ∪ B</span> dan{' '}
                  <span className="font-math text-math-md font-bold">A ∩ B</span> pada diagram.
                </p>
              </div>
            </div>

            <div data-gsap-item className="flex items-start gap-md p-lg rounded-xl bg-[#FFFDF5] border-[3px] border-black shadow-[4px_4px_0px_#000]">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#FB923C] border-2 border-black shrink-0">
                <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-xs">
                <h3 className="font-headline font-extrabold text-title-md text-black">Selisih &amp; Komplemen</h3>
                <p className="font-body text-body-md text-black/80">
                  Menghitung <span className="font-math text-math-md font-bold">A − B</span>,{' '}
                  <span className="font-math text-math-md font-bold">B − A</span>, serta komplemen{' '}
                  <span className="font-math text-math-md font-bold">Aᶜ</span> dan{' '}
                  <span className="font-math text-math-md font-bold">Bᶜ</span>.
                </p>
              </div>
            </div>

            <div data-gsap-item className="sm:col-span-2 flex items-start gap-md p-lg rounded-xl bg-[#A3E635] border-[3px] border-black shadow-[5px_5px_0px_#000]">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border-2 border-black shrink-0">
                <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                  mosque
                </span>
              </span>
              <div className="flex flex-col gap-xs">
                <h3 className="font-headline font-black text-title-md text-black">
                  Penerapan Kontekstual Islami
                </h3>
                <p className="font-body font-semibold text-body-md text-black">
                  Memecahkan masalah sehari-hari menggunakan himpunan dalam konteks ibadah dan aktivitas santri.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Preview 3 Konteks Skenario Islami */}
      <section className="pt-3xl pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-section nb-dot-bg">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl flex flex-col gap-2xl">
          <div data-gsap-card className="flex flex-wrap items-end justify-between gap-lg bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl">
            <div className="flex flex-col gap-xs max-w-2xl">
              <h2 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
                Contoh Skenario Kontekstual Islami
              </h2>
              <p className="font-body text-body-lg text-black/80 text-pretty">
                Preset siap pakai yang menghubungkan konsep himpunan matematika dengan praktik kehidupan Islami.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="inline-flex items-center justify-center gap-sm min-h-[44px] px-xl py-md rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              <span>Buka di Simulator</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div data-gsap-group className="grid grid-cols-1 md:grid-cols-3 gap-xl items-stretch">
            {/* Skenario 1 */}
            <article data-gsap-item className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col justify-between gap-lg h-full">
              <div className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#60A5FA] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[22px]">menu_book</span>
                  </span>
                  <span className="font-math font-bold text-math-md px-md py-xs rounded-full bg-[#F472B6] border-2 border-black shadow-[2px_2px_0px_#000] text-black">
                    A ∩ B
                  </span>
                </div>
                <h3 className="font-headline font-black text-title-lg text-black">
                  Kegiatan Santri Tilawah &amp; Tahfiz
                </h3>
                <p className="font-body text-body-md text-black/80 text-pretty">
                  Mengelompokkan santri yang mengikuti kelas Tilawah (A), kelas Tahfiz (B), maupun keduanya secara bersamaan.
                </p>
              </div>
              <footer className="pt-md border-t-[2.5px] border-black flex items-center justify-between">
                <span className="font-label font-bold text-label-md text-black/75">Mode Anggota</span>
                <button
                  type="button"
                  onClick={() => onLaunchPreset('santri')}
                  className="px-md py-xs rounded-md bg-[#FFEE32] border-2 border-black shadow-[2px_2px_0px_#000] font-headline font-black text-label-lg text-black hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  Eksplorasi
                </button>
              </footer>
            </article>

            {/* Skenario 2 */}
            <article data-gsap-item className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col justify-between gap-lg h-full">
              <div className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#FFEE32] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[22px]">schedule</span>
                  </span>
                  <span className="font-math font-bold text-math-md px-md py-xs rounded-full bg-[#BAE6FD] border-2 border-black shadow-[2px_2px_0px_#000] text-black">
                    A ∪ B
                  </span>
                </div>
                <h3 className="font-headline font-black text-title-lg text-black">
                  Karakteristik Shalat Fardhu
                </h3>
                <p className="font-body text-body-md text-black/80 text-pretty">
                  Memetakan himpunan shalat wajib berdasarkan jumlah rakaat (4 rakaat) dan waktu pelaksanaan siang atau malam hari.
                </p>
              </div>
              <footer className="pt-md border-t-[2.5px] border-black flex items-center justify-between">
                <span className="font-label font-bold text-label-md text-black/75">Mode Anggota</span>
                <button
                  type="button"
                  onClick={() => onLaunchPreset('shalat')}
                  className="px-md py-xs rounded-md bg-[#FFEE32] border-2 border-black shadow-[2px_2px_0px_#000] font-headline font-black text-label-lg text-black hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  Eksplorasi
                </button>
              </footer>
            </article>

            {/* Skenario 3 */}
            <article data-gsap-item className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col justify-between gap-lg h-full">
              <div className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#A3E635] border-[2.5px] border-black shadow-[2px_2px_0px_#000] text-black"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[22px]">volunteer_activism</span>
                  </span>
                  <span className="font-math font-bold text-math-md px-md py-xs rounded-full bg-[#FB923C] border-2 border-black shadow-[2px_2px_0px_#000] text-black">
                    n(S)
                  </span>
                </div>
                <h3 className="font-headline font-black text-title-lg text-black">
                  Ilustrasi Zakat Fitrah
                </h3>
                <p className="font-body text-body-md text-black/80 text-pretty">
                  Menghitung kardinalitas warga dalam satu kampung yang berperan sebagai pemberi zakat (muzakki) dan penerima zakat (mustahik).
                </p>
              </div>
              <footer className="pt-md border-t-[2.5px] border-black flex items-center justify-between">
                <span className="font-label font-bold text-label-md text-black/75">Mode Kardinalitas</span>
                <button
                  type="button"
                  onClick={() => onLaunchPreset('zakat')}
                  className="px-md py-xs rounded-md bg-[#FFEE32] border-2 border-black shadow-[2px_2px_0px_#000] font-headline font-black text-label-lg text-black hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  Eksplorasi
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

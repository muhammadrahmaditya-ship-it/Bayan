import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NeoTooltip } from '../components/NeoTooltip';
import { VennDiagramSvg } from '../components/VennDiagramSvg';
import { SUBMATERI_LIST } from '../data/materiData';
import type { AppPage, SimulatorConfig } from '../types/bayanset';
import { useGsapPageAnimations } from '../utils/gsapAnimations';
import { NB_QUICK_TRANSITION } from '../utils/motionPresets';
import { feedbackQuickCheck, feedbackQuizSelect } from '../utils/sensoryFeedback';
import type { SensoryPrefs } from '../utils/storage';

interface MateriPageProps {
  activeSubmateriId: number;
  completedIds: number[];
  sensoryPrefs: SensoryPrefs;
  onSelectSubmateri: (id: number) => void;
  onMarkCompleted: (id: number) => void;
  onToggleCompleted: (id: number) => void;
  onNavigate: (page: AppPage) => void;
  onLaunchSimulatorWithConfig: (partial: Partial<SimulatorConfig>) => void;
}

const GROUP_NUMBERS = [1, 2, 3, 4, 5, 6];

export function MateriPage({
  activeSubmateriId,
  completedIds,
  sensoryPrefs,
  onSelectSubmateri,
  onMarkCompleted,
  onToggleCompleted,
  onNavigate,
  onLaunchSimulatorWithConfig,
}: MateriPageProps) {
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(rootRef);
  const [answersBySub, setAnswersBySub] = useState<Record<number, { q1: string; q2: string }>>({});
  const [feedbackBySub, setFeedbackBySub] = useState<
    Record<number, { status: 'idle' | 'incomplete' | 'correct' | 'review'; score: number }>
  >({});

  const current = SUBMATERI_LIST.find((item) => item.id === activeSubmateriId) ?? SUBMATERI_LIST[0];
  const currentAnswers = answersBySub[current.id] ?? { q1: '', q2: '' };
  const currentFeedback = feedbackBySub[current.id] ?? { status: 'idle', score: 0 };
  const isCompleted = completedIds.includes(current.id);

  const handleSelectOption = (slot: 'q1' | 'q2', val: string) => {
    feedbackQuizSelect(sensoryPrefs);
    setAnswersBySub((prev) => ({
      ...prev,
      [current.id]: {
        ...(prev[current.id] ?? { q1: '', q2: '' }),
        [slot]: val,
      },
    }));
  };

  const handleCheckQuickCheck = () => {
    const [q1, q2] = current.quickCheck;
    if (!currentAnswers.q1 || !currentAnswers.q2) {
      feedbackQuickCheck(sensoryPrefs, false, true);
      setFeedbackBySub((prev) => ({
        ...prev,
        [current.id]: { status: 'incomplete', score: 0 },
      }));
      return;
    }

    const score =
      (currentAnswers.q1 === q1.correctValue ? 1 : 0) +
      (currentAnswers.q2 === q2.correctValue ? 1 : 0);

    feedbackQuickCheck(sensoryPrefs, score === 2, false);

    setFeedbackBySub((prev) => ({
      ...prev,
      [current.id]: { status: score === 2 ? 'correct' : 'review', score },
    }));

    if (score === 2) {
      onMarkCompleted(current.id);
    }
  };

  const prevSubmateri = SUBMATERI_LIST.find((s) => s.id === current.id - 1);
  const nextSubmateri = SUBMATERI_LIST.find((s) => s.id === current.id + 1);

  const breadcrumbGroup = current.groupTitle.replace(/^Kelompok\s+(\d+)\s+·\s+/, '$1. ');

  return (
    <div ref={rootRef} className="flex-1 flex flex-col">
      {/* Breadcrumb Bar */}
      <div className="bg-[#FFF9E6] border-b-[3px] border-black">
        <div data-gsap-mount className="max-w-7xl mx-auto px-lg md:px-2xl py-md flex flex-wrap items-center justify-between gap-sm">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs text-black">
            <button
              type="button"
              onClick={() => onSelectSubmateri(1)}
              className="font-label font-bold text-label-md hover:underline transition-colors duration-state-change"
            >
              Materi
            </button>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <span className="font-label font-bold text-label-md">{breadcrumbGroup}</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              chevron_right
            </span>
            <span aria-current="page" className="font-label font-extrabold text-label-md text-black bg-[#FFEE32] px-sm py-0.5 rounded-sm border-2 border-black">
              {current.title}
            </span>
          </nav>

          <span className="px-md py-xs rounded-full bg-[#A3E635] border-2 border-black shadow-[2px_2px_0px_#000] font-label font-extrabold text-label-md text-black tabular-nums">
            Progres: {completedIds.length} dari {SUBMATERI_LIST.length} submateri selesai
          </span>
        </div>
      </div>

      {/* Main Two-Column Content */}
      <main id="materi" className="flex-1 pt-xl pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-2xl nb-grid-bg">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          {/* 2. Sidebar Daftar Materi */}
          <aside data-gsap-mount className="lg:col-span-4 lg:sticky lg:top-[92px]">
            <div className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] overflow-hidden">
              {/* Mobile Accordion Trigger */}
              <button
                type="button"
                aria-expanded={mobileTocOpen}
                aria-controls="toc-list"
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="lg:hidden w-full min-h-[52px] px-xl py-md flex items-center justify-between gap-sm bg-[#FFEE32] text-black transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    menu_book
                  </span>
                  <span className="font-headline font-black text-title-md">
                    Daftar Materi ({SUBMATERI_LIST.length} Submateri)
                  </span>
                </span>
                <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                  {mobileTocOpen ? 'expand_less' : 'expand_more'}
                </span>
              </button>

              {/* Desktop Sidebar Header */}
              <div className="hidden lg:flex items-center justify-between px-xl py-lg border-b-[3px] border-black bg-[#FFEE32]">
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    menu_book
                  </span>
                  <h2 className="font-headline font-black text-title-md text-black">Daftar Materi</h2>
                </div>
                <span className="px-sm py-0.5 rounded-full bg-white border-2 border-black font-math font-bold text-label-md text-black tabular-nums">
                  {completedIds.length}/{SUBMATERI_LIST.length}
                </span>
              </div>

              {/* 6 Kelompok Konsep, 8 Submateri */}
              <nav
                id="toc-list"
                aria-label="Daftar submateri pembelajaran"
                className={`${
                  mobileTocOpen ? 'flex' : 'hidden'
                } lg:flex flex-col gap-md p-lg border-t-[3px] lg:border-t-0 border-black`}
              >
                {GROUP_NUMBERS.map((groupNum) => {
                  const items = SUBMATERI_LIST.filter((s) => s.groupNumber === groupNum);
                  const groupHasActive = items.some((s) => s.id === current.id);
                  return (
                    <div key={groupNum} className="flex flex-col gap-xs">
                      <span
                        className={`font-label font-extrabold text-label-md px-sm ${
                          groupHasActive ? 'text-black underline decoration-2 underline-offset-4' : 'text-black/70'
                        }`}
                      >
                        {items[0].groupTitle}
                      </span>
                      {items.map((item) => {
                        const active = item.id === current.id;
                        const done = completedIds.includes(item.id);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onSelectSubmateri(item.id);
                              setMobileTocOpen(false);
                            }}
                            aria-current={active ? 'true' : undefined}
                            className={`w-full text-left flex items-center justify-between gap-sm px-md py-sm rounded-md border-2 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                              active
                                ? 'bg-[#FFEE32] text-black border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg'
                                : 'bg-white border-transparent hover:border-black hover:bg-[#BAE6FD] text-black font-body font-semibold text-body-md'
                            }`}
                          >
                            <span>{item.shortTitle}</span>
                            {done ? (
                              <span
                                className="material-symbols-outlined material-symbols-filled text-[18px] text-[#15803D] shrink-0"
                                aria-label="Selesai"
                              >
                                check_circle
                              </span>
                            ) : active ? (
                              <span
                                className="material-symbols-outlined text-[18px] text-black shrink-0"
                                aria-hidden="true"
                              >
                                play_circle
                              </span>
                            ) : (
                              <span
                                className="material-symbols-outlined text-[18px] text-black/40 shrink-0"
                                aria-hidden="true"
                              >
                                radio_button_unchecked
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </nav>

              <div className="px-lg py-md bg-[#FFF9E6] border-t-[3px] border-black flex items-start gap-sm">
                <span className="material-symbols-outlined text-[18px] text-black shrink-0 mt-0.5" aria-hidden="true">
                  auto_stories
                </span>
                <p className="font-body font-medium text-[13px] text-black/85 leading-[1.5] text-pretty">
                  <strong>Catatan Penguatan &amp; Ulasan:</strong> Materi disusun untuk mengulas kembali konsep inti himpunan secara fleksibel, tidak terikat jumlah pertemuan kelas tertentu.
                </p>
              </div>
            </div>
          </aside>

          {/* 3. Area Baca Utama Submateri */}
          <div className="lg:col-span-8 flex flex-col gap-xl min-w-0">
            {/* Doa Sebelum Belajar */}
            <aside
              data-gsap-mount
              aria-label="Doa sebelum belajar"
              className="bg-[#FFF9E6] border-[3px] border-black rounded-xl shadow-[5px_5px_0px_#000] p-lg md:p-xl flex flex-col gap-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span
                    className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#A3E635] border-2 border-black text-black shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[18px]">volunteer_activism</span>
                  </span>
                  <h2 className="font-headline font-black text-title-md text-black">
                    Doa Sebelum Belajar
                  </h2>
                </div>
                <span className="px-md py-0.5 rounded-full bg-[#FFEE32] border-2 border-black shadow-[2px_2px_0px_#000] font-label font-extrabold text-label-md text-black">
                  QS. Taha [20]: 114
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm bg-white border-[2.5px] border-black rounded-lg p-md shadow-[3px_3px_0px_#000]">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-bold text-[22px] md:text-[26px] leading-[1.9] text-black sm:order-2 sm:text-right"
                >
                  رَبِّ زِدْنِيْ عِلْمًا
                </p>
                <div className="flex flex-col gap-0.5 min-w-0 sm:order-1">
                  <p className="font-body font-bold italic text-body-md text-black">
                    Rabbi zidnī ‘ilmā
                  </p>
                  <p className="font-body font-medium text-body-md text-black/85 text-pretty">
                    “Ya Tuhanku, tambahkanlah ilmu kepadaku.” (Kemenag RI)
                  </p>
                </div>
              </div>
            </aside>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={NB_QUICK_TRANSITION}
                className="flex flex-col gap-2xl"
              >
                {/* Header Submateri + Kotak Tujuan Pembelajaran (TP) */}
                <section data-gsap-card className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg">
                  <div className="flex flex-wrap items-center justify-between gap-sm">
                    <div className="flex flex-wrap items-center gap-sm">
                      <span className="px-md py-xs rounded-full bg-[#BAE6FD] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md">
                        Submateri {current.id} dari {SUBMATERI_LIST.length}
                      </span>
                      <span className="px-md py-xs rounded-full bg-[#F472B6] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-math font-bold text-math-md">
                        {current.notationBadge}
                      </span>
                    </div>

                    <NeoTooltip
                      content={
                        isCompleted
                          ? 'Klik untuk membatalkan status selesai'
                          : 'Tandai submateri ini sudah selesai dipelajari'
                      }
                      placement="bottom"
                      align="end"
                    >
                      <motion.button
                        type="button"
                        whileTap={{ x: 1.5, y: 1.5 }}
                        transition={{ duration: 0.08 }}
                        onClick={() => onToggleCompleted(current.id)}
                        className={`inline-flex items-center gap-xs min-h-[38px] px-md py-xs rounded-md border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-md transition-colors duration-state-change active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                          isCompleted
                            ? 'bg-[#A3E635] text-black'
                            : 'bg-white text-black hover:bg-[#FFEE32]'
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            isCompleted ? 'material-symbols-filled text-black' : 'text-black'
                          }`}
                          aria-hidden="true"
                        >
                          {isCompleted ? 'check_circle' : 'radio_button_unchecked'}
                        </span>
                        <span>{isCompleted ? 'Selesai Dipelajari' : 'Tandai Selesai'}</span>
                      </motion.button>
                    </NeoTooltip>
                  </div>

              <h1 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black text-balance">
                {current.title}
              </h1>

              {/* Kotak Tujuan Pembelajaran */}
              <div className="p-lg rounded-lg bg-[#BAE6FD] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-start gap-md">
                <span className="material-symbols-outlined text-[22px] text-black shrink-0" aria-hidden="true">
                  flag
                </span>
                <div className="flex flex-col gap-xs">
                  <h2 className="font-headline font-black text-title-md text-black">
                    Tujuan Pembelajaran (TP)
                  </h2>
                  <p className="font-body font-medium text-body-md text-black text-pretty">
                    {current.learningObjective}
                  </p>
                </div>
              </div>
            </section>

            {/* Blok Penjelasan Konsep & Notasi */}
            <section data-gsap-card className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#FFEE32] border-2 border-black">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    lightbulb
                  </span>
                </span>
                <h2 className="font-headline font-black text-headline-md text-black">
                  Konsep &amp; Notasi
                </h2>
              </div>

              <p className="font-body text-body-lg text-black text-pretty">
                <strong className="font-extrabold">{current.conceptLead}</strong> {current.conceptDetail}
              </p>

              {/* Mathematical Notation Box */}
              <div className="p-lg rounded-lg bg-[#FFF9E6] border-[3px] border-black shadow-[4px_4px_0px_#000] grid grid-cols-1 sm:grid-cols-2 items-start sm:items-center gap-md">
                <div className="flex flex-col gap-xs min-w-0">
                  <span className="font-label font-extrabold text-label-md text-black/75">
                    Notasi Matematis
                  </span>
                  <p className="font-math font-bold text-math-lg text-black break-words">{current.mathNotation}</p>
                </div>
                <div className="flex flex-col gap-xs sm:text-right min-w-0">
                  <span className="font-label font-extrabold text-label-md text-black/75">Dibaca</span>
                  <p className="font-body font-semibold text-body-md text-black text-pretty break-words">{current.mathReadAs}</p>
                </div>
              </div>

              {current.notationBreakdown && current.notationBreakdown.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                  {current.notationBreakdown.map((item) => (
                    <article
                      key={item.symbol}
                      className={`p-md rounded-lg ${item.bgClass} border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-xs min-w-0`}
                    >
                      <span className="self-start px-sm py-0.5 rounded-sm bg-white border-2 border-black font-math font-bold text-math-md text-black">
                        {item.symbol}
                      </span>
                      <h3 className="font-headline font-black text-title-md text-black text-pretty">
                        {item.title}
                      </h3>
                      <p className="font-body font-medium text-body-md text-black text-pretty">
                        {item.description}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              {current.edgeCaseNotes && current.edgeCaseNotes.length > 0 && (
                <div className="p-lg rounded-lg bg-[#FFFDF5] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-sm">
                  <div className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                      rule
                    </span>
                    <h3 className="font-headline font-black text-title-md text-black">
                      Kasus Khusus yang Perlu Diingat
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-xs font-body font-medium text-body-md text-black text-pretty">
                    {current.edgeCaseNotes.map((note) => (
                      <li key={note} className="flex items-start gap-xs">
                        <span className="font-black text-black shrink-0" aria-hidden="true">
                          •
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Blok Contoh Konkret & Visualisasi */}
            <section data-gsap-card className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#F472B6] border-2 border-black shrink-0">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    hub
                  </span>
                </span>
                <h2 className="font-headline font-black text-headline-md text-black">
                  Contoh Konkret &amp; Visualisasi Diagram Venn
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-xl items-center">
                <div className="md:col-span-6 flex flex-col gap-md min-w-0">
                  <p className="font-body text-body-md text-black text-pretty">
                    {current.exampleIntro}
                  </p>
                  <div className="p-md rounded-md bg-[#BAE6FD] border-[2.5px] border-black shadow-[3px_3px_0px_#000] min-w-0">
                    <p className="font-math font-bold text-math-md text-black break-words">
                      {current.exampleSetA}
                    </p>
                  </div>
                  <div className="p-md rounded-md bg-[#FFEE32] border-[2.5px] border-black shadow-[3px_3px_0px_#000] min-w-0">
                    <p className="font-math font-bold text-math-md text-black break-words">
                      {current.exampleSetB}
                    </p>
                  </div>
                  <div className="p-md rounded-md bg-[#A3E635] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-xs min-w-0">
                    <p className="font-math font-bold text-math-lg text-black break-words">{current.exampleResultTitle}</p>
                    <p className="font-body font-medium text-body-md text-black text-pretty break-words">
                      {current.exampleResultDetail}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-6 bg-[#FFFDF5] border-[3px] border-black rounded-lg p-md min-w-0">
                  <VennDiagramSvg
                    highlightOp={current.diagramConfig.highlightOp}
                    semestaCount={(() => {
                      const all = [
                        ...current.diagramConfig.aOnly,
                        ...current.diagramConfig.inter,
                        ...current.diagramConfig.bOnly,
                        ...current.diagramConfig.outside,
                      ];
                      const numericSum = all.reduce((acc, item) => {
                        const match = item.match(/^(\d+)\s+santri$/i);
                        return acc + (match ? Number(match[1]) : 0);
                      }, 0);
                      return numericSum > 0 ? numericSum : new Set(all).size;
                    })()}
                    labelA={current.diagramConfig.labelA}
                    labelB={current.diagramConfig.labelB}
                    aOnlyLines={current.diagramConfig.aOnly}
                    interLines={current.diagramConfig.inter}
                    bOnlyLines={current.diagramConfig.bOnly}
                    outsideText={
                      current.diagramConfig.outside.length > 0
                        ? `Di luar A & B: ${current.diagramConfig.outside.join(', ')}`
                        : undefined
                    }
                    compact
                  />
                  <p className="font-label font-bold text-label-md text-black text-center mt-xs break-words">
                    {current.diagramCaption}
                  </p>
                </div>
              </div>

              {/* Tombol Aksi Kontekstual */}
              <div className="pt-md border-t-[2.5px] border-black flex flex-wrap items-center justify-between gap-md">
                <p className="font-body font-medium text-body-md text-black/80 text-pretty min-w-0 flex-1">
                  Ingin mengubah anggota himpunan dan melihat hasilnya secara langsung?
                </p>
                <button
                  type="button"
                  onClick={() => onLaunchSimulatorWithConfig(current.simulatorLaunch)}
                  className="inline-flex items-center justify-center gap-sm min-h-[44px] px-xl py-md rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg text-center sm:whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    play_arrow
                  </span>
                  <span>Coba Contoh Ini di Simulator</span>
                </button>
              </div>
            </section>

            {/* Blok Konteks & Nilai Islam */}
            <section data-gsap-card className="bg-[#FFEE32] border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-md">
              <div className="flex items-center gap-sm">
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-white border-[2.5px] border-black text-black shrink-0"
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[20px]">mosque</span>
                </span>
                <h2 className="font-headline font-black text-headline-md text-black">
                  {current.islamicTitle}
                </h2>
              </div>

              <p className="font-body font-semibold text-body-md text-black text-pretty">
                {current.islamicStory}
              </p>

              {current.islamicDalil && (
                <div className="p-md md:p-lg rounded-lg bg-white border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-sm min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-xs">
                    <span className="font-headline font-black text-label-lg text-black flex items-center gap-xs">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        menu_book
                      </span>
                      <span>Dalil Penguat Konsep</span>
                    </span>
                    <span className="px-sm py-0.5 rounded-full bg-[#BAE6FD] border-2 border-black font-label font-extrabold text-label-md text-black">
                      {current.islamicDalil.reference}
                    </span>
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="font-bold text-[20px] md:text-[22px] leading-[2] text-black text-right"
                  >
                    {current.islamicDalil.arabic}
                  </p>

                  <p className="font-body font-semibold text-body-md text-black text-pretty">
                    {current.islamicDalil.translation}
                  </p>

                  <p className="pt-xs border-t-2 border-black font-body font-medium text-[13px] text-black/85 leading-[1.55] text-pretty">
                    <strong>Keterkaitan Konsep:</strong> {current.islamicDalil.connection}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-xs">
                <div className="p-md rounded-md bg-white border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-sm min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                    verified_user
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-headline font-black text-label-lg text-black">
                      {current.islamicValueTitle}
                    </h3>
                    <p className="font-body text-body-md text-black/85 text-pretty break-words">
                      {current.islamicValueDesc}
                    </p>
                  </div>
                </div>
                <div className="p-md rounded-md bg-white border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-sm min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                    auto_stories
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-headline font-black text-label-lg text-black">Rujukan Sumber</h3>
                    <p className="font-body text-body-md text-black/85 text-pretty break-words">
                      {current.islamicSource}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Area Latihan Cek Cepat (Quick Check) */}
            <section data-gsap-card className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg">
              <div className="flex flex-wrap items-center justify-between gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#A3E635] border-2 border-black shrink-0">
                    <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                      quiz
                    </span>
                  </span>
                  <h2 className="font-headline font-black text-headline-md text-black">
                    Latihan Cek Cepat (Quick Check)
                  </h2>
                </div>
                <span className="px-md py-xs rounded-full bg-[#BAE6FD] border-2 border-black font-label font-bold text-label-md text-black">
                  2 Soal Pilihan Ganda
                </span>
              </div>

              <div className="flex flex-col gap-xl">
                {current.quickCheck.map((q, idx) => {
                  const slot = idx === 0 ? 'q1' : 'q2';
                  const selectedVal = currentAnswers[slot];
                  const optionLetters = ['A', 'B', 'C'];
                  return (
                    <fieldset
                      key={q.id}
                      className="flex flex-col gap-md p-lg md:p-xl rounded-lg bg-[#FFFDF5] border-[2.5px] border-black min-w-0"
                    >
                      <legend className="sr-only">{q.prompt}</legend>
                      <p className="font-headline font-black text-title-md text-black px-md py-sm bg-[#FFEE32] border-2 border-black rounded-md shadow-[2px_2px_0px_#000] text-pretty">
                        {q.prompt}
                      </p>
                      <div className="flex flex-col gap-sm">
                        {q.options.map((opt, optIdx) => {
                          const isSelected = selectedVal === opt.value;
                          const letter = optionLetters[optIdx] ?? opt.value.toUpperCase();
                          return (
                            <label
                              key={opt.value}
                              className={`flex items-center justify-between gap-md p-md rounded-md border-2 border-black cursor-pointer transition-all duration-state-change ${
                                isSelected
                                  ? 'bg-[#BAE6FD] shadow-[3px_3px_0px_#000] -translate-x-[1px] -translate-y-[1px]'
                                  : 'bg-white hover:bg-[#FFF9E6] shadow-[2px_2px_0px_#000]'
                              }`}
                            >
                              <input
                                type="radio"
                                name={q.id}
                                value={opt.value}
                                checked={isSelected}
                                onChange={() => handleSelectOption(slot, opt.value)}
                                className="sr-only"
                              />
                              <span className="flex items-center gap-md min-w-0 flex-1">
                                <span
                                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-black font-headline font-black text-label-lg shrink-0 ${
                                    isSelected ? 'bg-[#FFEE32] text-black' : 'bg-[#FFF9E6] text-black'
                                  }`}
                                >
                                  {letter}
                                </span>
                                <span className="font-body font-semibold text-body-md text-black break-words min-w-0">
                                  {opt.label}
                                </span>
                              </span>
                              <span
                                className={`material-symbols-outlined text-[20px] shrink-0 ${
                                  isSelected ? 'text-black' : 'text-black/40'
                                }`}
                                aria-hidden="true"
                              >
                                {isSelected ? 'radio_button_checked' : 'radio_button_unchecked'}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  );
                })}

                <div className="flex flex-wrap items-center gap-md">
                  <button
                    type="button"
                    onClick={handleCheckQuickCheck}
                    className="inline-flex items-center justify-center min-h-[44px] px-xl py-sm rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
                  >
                    Periksa Jawaban
                  </button>
                </div>

                {/* Feedback Box */}
                <AnimatePresence mode="wait" initial={false}>
                  {currentFeedback.status === 'idle' && (
                    <motion.div
                      key="idle"
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={NB_QUICK_TRANSITION}
                      className="p-lg rounded-lg bg-[#BAE6FD] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-start gap-md"
                    >
                      <span className="material-symbols-outlined text-[22px] text-black shrink-0" aria-hidden="true">
                        info
                      </span>
                      <div className="flex flex-col gap-xs">
                        <h3 className="font-headline font-black text-title-md text-black">
                          Siap Menguji Pemahaman?
                        </h3>
                        <p className="font-body font-medium text-body-md text-black text-pretty">
                          Pilih jawaban pada kedua soal lalu klik <strong>Periksa Jawaban</strong> untuk melihat pembahasan dan menandai submateri selesai.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {currentFeedback.status === 'incomplete' && (
                    <motion.div
                      key="incomplete"
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={NB_QUICK_TRANSITION}
                      className="p-lg rounded-lg bg-[#FECDD3] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-start gap-md"
                    >
                      <span className="material-symbols-outlined text-[22px] text-black shrink-0" aria-hidden="true">
                        error
                      </span>
                      <div className="flex flex-col gap-xs">
                        <h3 className="font-headline font-black text-title-md text-black">
                          Lengkapi Kedua Jawaban Terlebih Dahulu
                        </h3>
                        <p className="font-body font-medium text-body-md text-black text-pretty">
                          Pilih satu jawaban pada soal nomor 1 dan soal nomor 2 sebelum menekan Periksa Jawaban.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {currentFeedback.status === 'correct' && (
                    <motion.div
                      key="correct"
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={NB_QUICK_TRANSITION}
                      className="p-lg rounded-lg bg-[#A3E635] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-start gap-md"
                    >
                      <span
                        className="material-symbols-outlined material-symbols-filled text-[22px] text-black shrink-0"
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <div className="flex flex-col gap-xs">
                        <h3 className="font-headline font-black text-title-md text-black">
                          Hebat! Kedua Jawaban Benar (2/2)
                        </h3>
                        <p className="font-body font-semibold text-body-md text-black text-pretty">
                          {current.quickCheckSuccessFeedback}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {currentFeedback.status === 'review' && (
                    <motion.div
                      key="review"
                      role="status"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={NB_QUICK_TRANSITION}
                      className="p-lg rounded-lg bg-[#FECDD3] border-[3px] border-black shadow-[4px_4px_0px_#000] flex items-start gap-md"
                    >
                      <span className="material-symbols-outlined text-[22px] text-black shrink-0" aria-hidden="true">
                        info
                      </span>
                      <div className="flex flex-col gap-xs">
                        <h3 className="font-headline font-black text-title-md text-black">
                          Skor Anda {currentFeedback.score}/2 — Mari Tinjau Pembahasan
                        </h3>
                        <p className="font-body font-semibold text-body-md text-black text-pretty">
                          {current.quickCheckReviewFeedback}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </section>

            {/* 5. Navigasi Bawah Submateri */}
            <nav aria-label="Navigasi antar submateri" className="flex flex-wrap items-center justify-between gap-md pt-sm">
              <button
                type="button"
                disabled={!prevSubmateri}
                onClick={() => prevSubmateri && onSelectSubmateri(prevSubmateri.id)}
                className={`inline-flex items-center justify-center gap-sm min-h-[44px] px-xl py-md rounded-md border-[3px] border-black font-headline font-black text-label-lg text-center sm:whitespace-nowrap transition-all duration-state-change ${
                  prevSubmateri
                    ? 'bg-white text-black shadow-[4px_4px_0px_#000] hover:bg-[#BAE6FD] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black'
                    : 'bg-white/60 text-black/40 border-black/40 cursor-not-allowed'
                }`}
              >
                <span>← Submateri Sebelumnya</span>
              </button>

              <div className="flex flex-wrap items-center gap-md">
                <button
                  type="button"
                  onClick={() => onNavigate('kuis')}
                  className="inline-flex items-center justify-center gap-sm min-h-[44px] px-xl py-md rounded-md bg-[#F472B6] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg text-center sm:whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  <span>Uji Pemahaman (Kuis)</span>
                </button>

                {nextSubmateri ? (
                  <button
                    type="button"
                    onClick={() => onSelectSubmateri(nextSubmateri.id)}
                    className="inline-flex items-center justify-center min-h-[44px] px-xl py-md rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg text-center sm:whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    <span>Submateri Berikutnya →</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('simulator')}
                    className="inline-flex items-center justify-center min-h-[44px] px-xl py-md rounded-md bg-[#A3E635] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg text-center sm:whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                  >
                    <span>Eksplorasi Simulator →</span>
                  </button>
                )}
              </div>
            </nav>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

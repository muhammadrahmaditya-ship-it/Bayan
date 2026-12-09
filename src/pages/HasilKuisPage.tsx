import { useRef } from 'react';
import { motion } from 'motion/react';
import type { AppPage, QuizAttempt } from '../types/bayanset';
import { useGsapPageAnimations } from '../utils/gsapAnimations';
import { NB_EASE } from '../utils/motionPresets';

interface HasilKuisPageProps {
  attempt: QuizAttempt | null;
  onRetryQuiz: () => void;
  onReviewSubmateri: (submateriId: number) => void;
  onNavigate: (page: AppPage) => void;
}

function getUnderstandingCategory(scorePercent: number): { label: string; bgClass: string } {
  if (scorePercent >= 90) return { label: 'Sangat Baik', bgClass: 'bg-[#A3E635]' };
  if (scorePercent >= 75) return { label: 'Baik', bgClass: 'bg-[#FFEE32]' };
  if (scorePercent >= 60) return { label: 'Cukup', bgClass: 'bg-[#FB923C]' };
  return { label: 'Perlu Pendalaman', bgClass: 'bg-[#FECDD3]' };
}

export function HasilKuisPage({
  attempt,
  onRetryQuiz,
  onReviewSubmateri,
  onNavigate,
}: HasilKuisPageProps) {
  const rootRef = useRef<HTMLElement>(null);
  useGsapPageAnimations(rootRef, [Boolean(attempt)]);

  if (!attempt) {
    return (
      <main ref={rootRef} className="flex-1 pt-xl pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-2xl nb-grid-bg">
        <div className="max-w-3xl mx-auto px-lg md:px-2xl">
          <section data-gsap-mount className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl flex flex-col items-start gap-lg">
            <h1 className="font-headline font-black text-headline-lg text-black">Belum Ada Hasil Kuis</h1>
            <p className="font-body text-body-lg text-black/80">
              Selesaikan 10 soal pada Kuis Evaluasi terlebih dahulu untuk melihat skor dan rekomendasi belajar Anda.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('kuis')}
              className="inline-flex items-center justify-center gap-xs min-h-[44px] px-xl py-sm rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-state-change"
            >
              <span>Mulai Kuis Sekarang</span>
            </button>
          </section>
        </div>
      </main>
    );
  }

  const category = getUnderstandingCategory(attempt.scorePercent);
  const weakSubtopics = attempt.mastery.filter((m) => m.correctCount < m.totalCount);

  return (
    <main ref={rootRef} className="flex-1 pt-xl pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-2xl nb-grid-bg">
      <div className="max-w-5xl mx-auto px-lg md:px-2xl flex flex-col gap-2xl">
        {/* 1. Kartu Skor Utama */}
        <section
          data-gsap-mount
          aria-label="Ringkasan skor akhir"
          className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl flex flex-col gap-xl"
        >
          <div className="flex flex-wrap items-start justify-between gap-lg">
            <div className="flex flex-col gap-xs">
              <span className="inline-flex items-center gap-xs self-start px-md py-xs rounded-full bg-[#A3E635] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  emoji_events
                </span>
                <span>Kuis Selesai</span>
              </span>
              <h1 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
                Hasil Evaluasi Pemahaman Himpunan
              </h1>
            </div>

            <div className={`px-lg py-sm rounded-lg ${category.bgClass} border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex flex-col items-start sm:items-end`}>
              <span className="font-label font-extrabold text-label-sm text-black">
                Kategori Indikasi Pemahaman
              </span>
              <span className="font-headline font-black text-headline-md text-black">{category.label}</span>
            </div>
          </div>

          {/* Score Metrics Grid */}
          <div data-gsap-group className="grid grid-cols-1 sm:grid-cols-3 gap-lg">
            <div data-gsap-item className="p-xl rounded-lg bg-[#FFEE32] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-xs">
              <span className="font-label font-extrabold text-label-md text-black">
                Skor Akhir &amp; Ketepatan
              </span>
              <p className="font-display font-black text-display-lg-mobile md:text-display-lg text-black tabular-nums">
                {attempt.scorePercent}%
              </p>
              <span className="font-math font-bold text-body-md text-black tabular-nums">
                Skor: {attempt.scorePercent} / 100
              </span>
            </div>

            <div data-gsap-item className="p-xl rounded-lg bg-[#A3E635] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-xs">
              <span className="font-label font-extrabold text-label-md text-black">Jawaban Benar</span>
              <p className="font-display font-black text-display-lg-mobile md:text-display-lg text-black tabular-nums">
                {attempt.correctCount}
              </p>
              <span className="font-body font-semibold text-body-md text-black">
                Dari {attempt.totalQuestions} soal latihan
              </span>
            </div>

            <div data-gsap-item className="p-xl rounded-lg bg-[#FECDD3] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-xs">
              <span className="font-label font-extrabold text-label-md text-black">Jawaban Salah</span>
              <p className="font-display font-black text-display-lg-mobile md:text-display-lg text-black tabular-nums">
                {attempt.wrongCount}
              </p>
              <span className="font-body font-semibold text-body-md text-black">
                {attempt.wrongCount > 0 ? 'Perlu ditinjau kembali' : 'Semua soal terjawab tepat'}
              </span>
            </div>
          </div>

          <div className="p-md rounded-lg bg-[#FFF9E6] border-[2.5px] border-black flex items-start gap-sm">
            <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
              info
            </span>
            <p className="font-body font-medium text-body-md text-black text-pretty">
              Catatan: Hasil ini merupakan indikasi pemahaman latihan mandiri untuk membantu belajar, bukan nilai rapor resmi sekolah.
            </p>
          </div>
        </section>

        {/* 2. Ringkasan Penguasaan per Subtopik & 3. Kartu Rekomendasi Belajar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
          {/* Ringkasan Penguasaan per Subtopik */}
          <section
            data-gsap-card
            aria-label="Ringkasan penguasaan per subtopik"
            className="lg:col-span-7 bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg"
          >
            <div className="flex items-center gap-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#BAE6FD] border-2 border-black">
                <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                  bar_chart
                </span>
              </span>
              <h2 className="font-headline font-black text-headline-md text-black">
                Penguasaan per Subtopik
              </h2>
            </div>

            <div className="flex flex-col gap-md">
              {attempt.mastery.map((item, idx) => {
                const isStrong = item.percentage >= 75;
                return (
                  <div key={item.subtopic} className="flex flex-col gap-xs">
                    <div className="flex items-center justify-between gap-sm">
                      <span className="font-headline font-extrabold text-label-lg text-black">{item.subtopic}</span>
                      <span
                        className={`px-sm py-0.5 rounded-full border-2 border-black font-math font-bold text-math-md tabular-nums ${
                          isStrong ? 'bg-[#A3E635] text-black' : 'bg-[#FECDD3] text-black'
                        }`}
                      >
                        {item.percentage}% ({item.correctCount}/{item.totalCount})
                      </span>
                    </div>
                    <div className="w-full h-4 rounded-full bg-white overflow-hidden border-[2.5px] border-black">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.4, delay: idx * 0.04, ease: NB_EASE }}
                        className={`h-full border-r-2 border-black ${isStrong ? 'bg-[#A3E635]' : 'bg-[#F472B6]'}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Kartu Rekomendasi Belajar */}
          <section
            data-gsap-card
            aria-label="Rekomendasi belajar"
            className="lg:col-span-5 bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl md:p-2xl flex flex-col gap-lg"
          >
            <div className="flex items-center gap-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#F472B6] border-2 border-black">
                <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                  auto_awesome
                </span>
              </span>
              <h2 className="font-headline font-black text-headline-md text-black">Rekomendasi Belajar</h2>
            </div>

            {weakSubtopics.length > 0 ? (
              <>
                <p className="font-body font-medium text-body-md text-black/80 text-pretty">
                  Fokuskan waktu belajar berikutnya pada subtopik berikut yang masih memiliki jawaban kurang tepat:
                </p>

                <div className="flex flex-col gap-md">
                  {weakSubtopics.map((weak) => {
                    const wrongNum = weak.totalCount - weak.correctCount;
                    return (
                      <article
                        key={weak.subtopic}
                        className="p-lg rounded-lg bg-[#FECDD3] border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex flex-col gap-sm"
                      >
                        <div className="flex items-center justify-between gap-sm">
                          <h3 className="font-headline font-black text-title-md text-black">{weak.subtopic}</h3>
                          <span className="px-sm py-0.5 rounded-full bg-white border-2 border-black font-label font-extrabold text-label-sm text-black">
                            {wrongNum} soal salah
                          </span>
                        </div>
                        <p className="font-body font-medium text-body-md text-black">
                          {weak.recommendationTip}
                        </p>
                        <button
                          type="button"
                          onClick={() => onReviewSubmateri(weak.recommendedSubmateriId)}
                          className="inline-flex items-center justify-center gap-xs min-h-[44px] px-lg py-sm rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            menu_book
                          </span>
                          <span>Pelajari Kembali Materi Ini</span>
                        </button>
                      </article>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="p-lg rounded-lg bg-[#A3E635] border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-[22px] text-black"
                    aria-hidden="true"
                  >
                    verified
                  </span>
                  <h3 className="font-headline font-black text-title-md text-black">
                    Penguasaan Merata di Semua Subtopik
                  </h3>
                </div>
                <p className="font-body font-semibold text-body-md text-black text-pretty">
                  Alhamdulillah, Anda menjawab semua soal dengan tepat! Lanjutkan eksplorasi kasus himpunan baru di Simulator Diagram Venn.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* 4. Tombol Aksi Bawah */}
        <section
          data-gsap-card
          aria-label="Aksi lanjutan"
          className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-wrap items-center justify-between gap-md"
        >
          <button
            type="button"
            onClick={onRetryQuiz}
            className="inline-flex items-center justify-center gap-xs min-h-[44px] px-xl py-sm rounded-md bg-[#FFEE32] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-state-change"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              refresh
            </span>
            <span>Ulangi Kuis</span>
          </button>

          <div className="flex flex-wrap items-center gap-md">
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="inline-flex items-center justify-center gap-xs min-h-[44px] px-xl py-sm rounded-md bg-[#F472B6] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                hub
              </span>
              <span>Eksplorasi di Simulator</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('materi')}
              className="inline-flex items-center justify-center gap-xs min-h-[44px] px-xl py-sm rounded-md bg-[#BAE6FD] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Kembali ke Materi</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

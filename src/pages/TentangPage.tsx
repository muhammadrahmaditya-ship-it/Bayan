import { useEffect, useRef, useState } from 'react';
import { SUBMATERI_LIST } from '../data/materiData';
import type { AppPage, QuizAttempt } from '../types/bayanset';
import { useGsapPageAnimations } from '../utils/gsapAnimations';

interface TentangPageProps {
  completedCount: number;
  quizHistory: QuizAttempt[];
  onClearLocalData: () => void;
  onNavigate?: (page: AppPage) => void;
}

export function TentangPage({ completedCount, quizHistory, onClearLocalData, onNavigate }: TentangPageProps) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deletedToast, setDeletedToast] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  useGsapPageAnimations(rootRef);

  useEffect(() => {
    if (!confirmOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setConfirmOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [confirmOpen]);

  const latestScoreText =
    quizHistory.length > 0
      ? `${quizHistory.length} Sesi (${quizHistory[0].scorePercent}%)`
      : '0 Sesi';

  const handleConfirmDelete = () => {
    onClearLocalData();
    setConfirmOpen(false);
    setDeletedToast(true);
  };

  return (
    <main id="tentang" ref={rootRef} className="flex-1 pt-xl pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-2xl nb-grid-bg">
      <div className="max-w-5xl mx-auto px-lg md:px-2xl flex flex-col gap-2xl">
        {/* 1. Informasi Produk & Pendekatan Integrasi */}
        <section
          data-gsap-mount
          aria-label="Informasi produk BayanSet"
          className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl flex flex-col gap-xl"
        >
          <div className="flex flex-col gap-sm">
            <h1 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
              Tentang BayanSet
            </h1>
            <p className="font-body font-medium text-body-lg text-black/85 text-pretty max-w-prose">
              BayanSet adalah media pembelajaran matematika interaktif yang dirancang khusus untuk membantu siswa kelas VII SMP/MTs memahami konsep himpunan dan Diagram Venn secara visual, terstruktur, dan dekat dengan konteks kehidupan Islami.
            </p>
          </div>

          <div data-gsap-group className="grid grid-cols-1 md:grid-cols-2 gap-xl">
            <article data-gsap-item className="p-xl rounded-lg bg-[#FFEE32] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border-2 border-black">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    mosque
                  </span>
                </span>
                <h2 className="font-headline font-black text-title-lg text-black">
                  Pendekatan Integrasi Matematika &amp; Nilai Islam
                </h2>
              </div>
              <p className="font-body font-semibold text-body-md text-black text-pretty">
                Setiap konsep himpunan—mulai dari keanggotaan, irisan, gabungan, hingga kardinalitas—dikaitkan dengan skenario Islami seperti kegiatan santri, shalat fardhu, dan zakat fitrah untuk menumbuhkan ketelitian, amanah, dan pemahaman bermakna.
              </p>
            </article>

            <article data-gsap-item className="p-xl rounded-lg bg-[#BAE6FD] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border-2 border-black">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    menu_book
                  </span>
                </span>
                <h2 className="font-headline font-black text-title-lg text-black">
                  Sumber Referensi Kurikulum &amp; Keislaman
                </h2>
              </div>
              <ul className="flex flex-col gap-xs font-body font-semibold text-body-md text-black">
                <li>• Kurikulum Merdeka &amp; Buku Siswa Matematika Kelas VII SMP/MTs (Kemendikbudristek).</li>
                <li>• Al-Qur’an &amp; Hadits tematik terkait ibadah, zakat, dan kerja sama kebaikan.</li>
                <li>• Validasi materi pendidikan agama Islam bersama guru pembimbing madrasah.</li>
              </ul>
            </article>
          </div>

          {/* Doa Belajar & Memohon Ilmu Bermanfaat */}
          <aside
            aria-label="Doa belajar memohon ilmu yang bermanfaat"
            className="p-lg md:p-xl rounded-lg bg-[#DCFCE7] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-white border-2 border-black shrink-0">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    volunteer_activism
                  </span>
                </span>
                <h2 className="font-headline font-black text-title-lg text-black">
                  Doa Belajar &amp; Memohon Ilmu Bermanfaat
                </h2>
              </div>
              <span className="px-md py-xs rounded-full bg-white border-2 border-black shadow-[2px_2px_0px_#000] font-headline font-black text-label-sm text-black">
                HR. Ibnu Majah no. 925
              </span>
            </div>

            <div className="p-md md:p-lg rounded-lg bg-white border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-sm">
              <p
                dir="rtl"
                lang="ar"
                className="font-bold text-[21px] md:text-[24px] leading-[2] text-black text-right"
              >
                اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا
              </p>
              <p className="font-body font-bold italic text-body-md text-black">
                Allāhumma innī as-aluka ‘ilman nāfi‘an, wa rizqan thayyiban, wa ‘amalan mutaqabbalan
              </p>
              <p className="font-body font-medium text-body-md text-black/85 text-pretty">
                “Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), dan amal yang diterima.” (HR. Ibnu Majah no. 925, dari Ummu Salamah r.a.)
              </p>
            </div>
          </aside>

          {/* Keterangan Penguatan & Ulasan */}
          <aside
            aria-label="Keterangan ruang lingkup penguatan dan ulasan"
            className="p-lg md:p-xl rounded-lg bg-[#FFF9E6] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col gap-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#A3E635] border-2 border-black shrink-0">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    auto_stories
                  </span>
                </span>
                <h2 className="font-headline font-black text-title-lg text-black">
                  Keterangan Penguatan &amp; Ulasan
                </h2>
              </div>
              <span className="px-md py-xs rounded-full bg-[#FFEE32] border-2 border-black shadow-[2px_2px_0px_#000] font-headline font-black text-label-sm text-black">
                Fleksibel · Bukan Per Pertemuan
              </span>
            </div>
            <p className="font-body font-medium text-body-md text-black/85 leading-[1.65] text-pretty">
              BayanSet dirancang sebagai media <strong>penguatan dan ulasan</strong> (<em>reinforcement &amp; review</em>), sehingga penyajiannya <strong>tidak terikat pada jumlah pertemuan kelas tertentu</strong>. Seluruh materi di dalamnya disusun ringkas untuk <strong>mengulas kembali konsep-konsep inti himpunan</strong> Kelas VII SMP/MTs—cocok digunakan secara mandiri maupun sebagai pendamping belajar kapan saja.
            </p>
          </aside>
        </section>

        {/* 2. Petunjuk Penggunaan BayanSet */}
        <section
          data-gsap-card
          aria-label="Petunjuk penggunaan BayanSet"
          className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl flex flex-col gap-xl"
        >
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#FFEE32] border-2 border-black shrink-0">
                <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                  explore
                </span>
              </span>
              <h2 className="font-headline font-black text-headline-md text-black">
                Petunjuk Penggunaan BayanSet
              </h2>
            </div>
            <p className="font-body font-medium text-body-md text-black/80 text-pretty max-w-prose">
              Ikuti alur tiga langkah di bawah ini untuk mengulas konsep inti, bereksperimen secara visual, dan menguji pemahaman Anda sesuai tempo belajar masing-masing.
            </p>
          </div>

          <div data-gsap-group className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <article
              data-gsap-item
              className="p-lg rounded-lg bg-[#FFF9E6] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col justify-between gap-md"
            >
              <div className="flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFEE32] border-2 border-black font-headline font-black text-label-lg text-black shrink-0">
                    1
                  </span>
                  <h3 className="font-headline font-black text-title-md text-black">
                    Ulas Konsep di Materi
                  </h3>
                </div>
                <p className="font-body font-medium text-body-md text-black/85 leading-[1.6] text-pretty">
                  Buka menu <strong>Materi</strong>, pilih submateri dari <em>Daftar Materi</em> (termasuk himpunan bagian/<em>subset</em>, irisan, dan gabungan), pelajari contoh Diagram Venn, lalu kerjakan <em>Latihan Cek Cepat</em> untuk menandai selesai.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('materi')}
                  className="inline-flex items-center justify-center gap-xs min-h-[44px] px-md py-xs rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    menu_book
                  </span>
                  <span>Buka Menu Materi</span>
                </button>
              )}
            </article>

            <article
              data-gsap-item
              className="p-lg rounded-lg bg-[#BAE6FD] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col justify-between gap-md"
            >
              <div className="flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border-2 border-black font-headline font-black text-label-lg text-black shrink-0">
                    2
                  </span>
                  <h3 className="font-headline font-black text-title-md text-black">
                    Eksperimen di Simulator
                  </h3>
                </div>
                <p className="font-body font-medium text-body-md text-black/85 leading-[1.6] text-pretty">
                  Gunakan <strong>Simulator</strong> untuk mencoba <strong>2 atau 3 himpunan</strong> lewat <em>Mode Anggota</em> atau <em>Kardinalitas</em>. Amati hubungan saling lepas, beririsan, sama, hingga <em>subset</em>, lalu klik wilayah diagram untuk info instan.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('simulator')}
                  className="inline-flex items-center justify-center gap-xs min-h-[44px] px-md py-xs rounded-md bg-white text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    hub
                  </span>
                  <span>Buka Simulator</span>
                </button>
              )}
            </article>

            <article
              data-gsap-item
              className="p-lg rounded-lg bg-[#DCFCE7] border-[3px] border-black shadow-[5px_5px_0px_#000] flex flex-col justify-between gap-md"
            >
              <div className="flex flex-col gap-sm">
                <div className="flex items-center gap-sm">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#A3E635] border-2 border-black font-headline font-black text-label-lg text-black shrink-0">
                    3
                  </span>
                  <h3 className="font-headline font-black text-title-md text-black">
                    Uji Pemahaman di Kuis
                  </h3>
                </div>
                <p className="font-body font-medium text-body-md text-black/85 leading-[1.6] text-pretty">
                  Kerjakan 10 soal latihan pada menu <strong>Kuis</strong> tanpa batas waktu. Gunakan tombol <em>Bacakan Soal</em> atau <em>Pembahasan</em> untuk narasi suara Bahasa Indonesia, lalu tinjau ulasan hasil akhir Anda.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('kuis')}
                  className="inline-flex items-center justify-center gap-xs min-h-[44px] px-md py-xs rounded-md bg-[#A3E635] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    quiz
                  </span>
                  <span>Mulai Kuis</span>
                </button>
              )}
            </article>
          </div>

          {/* Tips Navigasi Desktop & Seluler */}
          <div className="p-lg rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                devices
              </span>
              <h3 className="font-headline font-black text-title-md text-black">
                Tips Navigasi Desktop &amp; Seluler
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <div className="p-md rounded-md bg-white border-2 border-black flex flex-col gap-xs">
                <span className="font-headline font-black text-label-md text-black">
                  Bilah Navigasi Responsif
                </span>
                <p className="font-body font-medium text-[13px] text-black/85 leading-[1.55]">
                  Di desktop/tablet, gunakan bilah <strong>Floating Pill</strong> di atas layar. Di ponsel, pindah halaman dengan cepat lewat <strong>Bottom Tab Bar</strong> di bagian bawah layar.
                </p>
              </div>
              <div className="p-md rounded-md bg-white border-2 border-black flex flex-col gap-xs">
                <span className="font-headline font-black text-label-md text-black">
                  Tema, Suara &amp; Getar
                </span>
                <p className="font-body font-medium text-[13px] text-black/85 leading-[1.55]">
                  Ganti <strong>Mode Terang/Gelap</strong> melalui bilah atas, serta atur efek suara (<em>sound</em>) dan getar (<em>haptics</em>) di Simulator atau Kuis sesuai kenyamanan Anda.
                </p>
              </div>
              <div className="p-md rounded-md bg-white border-2 border-black flex flex-col gap-xs">
                <span className="font-headline font-black text-label-md text-black">
                  Belajar Bebas Tanpa Login
                </span>
                <p className="font-body font-medium text-[13px] text-black/85 leading-[1.55]">
                  Mulai dari topik mana pun yang ingin diulas tanpa perlu akun atau jadwal pertemuan tetap—progres tersimpan otomatis di browser perangkat Anda.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Panel Penyimpanan Lokal (LocalStorage) */}
        <section
          data-gsap-card
          aria-label="Pengaturan penyimpanan lokal"
          className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl flex flex-col gap-xl"
        >
          <div className="flex flex-wrap items-start justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <div className="flex items-center gap-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#F472B6] border-2 border-black">
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    storage
                  </span>
                </span>
                <h2 className="font-headline font-black text-headline-md text-black">
                  Penyimpanan Progres Lokal
                </h2>
              </div>
              <p className="font-body font-medium text-body-md text-black/80 text-pretty max-w-prose">
                BayanSet tidak memerlukan akun atau login. Seluruh progres belajar submateri dan riwayat skor kuis Anda disimpan secara lokal di browser perangkat ini (LocalStorage).
              </p>
            </div>

            <span className="px-md py-xs rounded-full bg-[#A3E635] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md">
              Tersimpan di Perangkat
            </span>
          </div>

          {/* Ringkasan Data Lokal Saat Ini */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
            <div className="p-lg rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex items-center justify-between gap-sm">
              <span className="font-body font-bold text-body-md text-black">
                Progres Submateri Selesai
              </span>
              <span className="px-md py-xs rounded-full bg-[#FFEE32] border-2 border-black font-math font-bold text-math-md text-black tabular-nums">
                {completedCount} / {SUBMATERI_LIST.length}
              </span>
            </div>
            <div className="p-lg rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex items-center justify-between gap-sm">
              <span className="font-body font-bold text-body-md text-black">
                Riwayat Kuis Tersimpan
              </span>
              <span className="px-md py-xs rounded-full bg-[#BAE6FD] border-2 border-black font-math font-bold text-math-md text-black tabular-nums">
                {latestScoreText}
              </span>
            </div>
          </div>

          {quizHistory.length > 0 && (
            <div className="flex flex-col gap-sm">
              <h3 className="font-headline font-black text-label-lg text-black">
                Riwayat Evaluasi Terakhir
              </h3>
              <div className="overflow-x-auto border-[2.5px] border-black rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#FFEE32] border-b-[2.5px] border-black">
                    <tr className="text-black">
                      <th className="py-sm px-md font-headline font-black text-label-md">Waktu Selesai</th>
                      <th className="py-sm px-md font-headline font-black text-label-md">Benar</th>
                      <th className="py-sm px-md font-headline font-black text-label-md text-right">Skor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-2 divide-black">
                    {quizHistory.slice(0, 5).map((item) => (
                      <tr key={item.id} className="bg-white">
                        <td className="py-sm px-md font-body font-semibold text-body-md text-black">
                          {new Date(item.completedAt).toLocaleString('id-ID', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </td>
                        <td className="py-sm px-md font-math font-bold text-math-md text-black tabular-nums">
                          {item.correctCount}/{item.totalQuestions}
                        </td>
                        <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                          {item.scorePercent}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Action Row: Hapus Progres Lokal */}
          <div className="pt-md border-t-[2.5px] border-black flex flex-wrap items-center justify-between gap-md">
            <p className="font-body font-medium text-body-md text-black/80">
              Ingin mengulang seluruh catatan progres belajar dari awal?
            </p>
            <button
              type="button"
              onClick={() => {
                setDeletedToast(false);
                setConfirmOpen(true);
              }}
              className="inline-flex items-center justify-center gap-xs min-h-[44px] px-xl py-sm rounded-md bg-[#FECDD3] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                delete_forever
              </span>
              <span>Hapus Progres Lokal</span>
            </button>
          </div>

          {/* Status Confirmation Toast */}
          {deletedToast && (
            <div
              role="status"
              className="p-md rounded-lg bg-[#A3E635] border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex items-center gap-sm"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-[20px] text-black shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body font-bold text-body-md text-black">
                Progres materi dan riwayat kuis lokal berhasil dihapus.
              </span>
            </div>
          )}
        </section>
      </div>

      {/* Accessible Confirmation Modal Dialog */}
      {confirmOpen && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 flex items-center justify-center p-lg bg-black/50"
          onClick={() => setConfirmOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-white border-[3px] border-black rounded-xl p-xl md:p-2xl max-w-lg w-full shadow-[8px_8px_0px_#000] flex flex-col gap-lg"
          >
            <div className="flex items-start gap-md">
              <span
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FECDD3] border-[2.5px] border-black text-black shrink-0"
                aria-hidden="true"
              >
                <span className="material-symbols-outlined text-[24px]">warning</span>
              </span>
              <div className="flex flex-col gap-xs">
                <h3 id="dialog-title" className="font-headline font-black text-title-lg text-black">
                  Hapus Progres Lokal Permanen?
                </h3>
                <p className="font-body font-medium text-body-md text-black/85 text-pretty">
                  Tindakan ini akan menghapus seluruh progres materi yang sudah ditandai selesai dan riwayat skor kuis dari browser perangkat ini secara permanen. Data yang sudah dihapus tidak dapat dikembalikan.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-sm pt-sm border-t-[2.5px] border-black">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="inline-flex items-center justify-center min-h-[44px] px-xl py-sm rounded-md bg-white text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:bg-[#BAE6FD] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="inline-flex items-center justify-center min-h-[44px] px-xl py-sm rounded-md bg-[#FB7185] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:bg-[#FECDD3] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
              >
                Ya, Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

import type { QuizQuestion } from '../types/bayanset';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Konsep Dasar',
    subtopicGroup: 'Dasar Himpunan',
    recommendedSubmateriId: 1,
    type: 'Pilihan Ganda',
    prompt: 'Manakah di antara kumpulan berikut yang merupakan suatu himpunan yang terdefinisi jelas?',
    context: 'Ingat syarat utama himpunan: keanggotaannya dapat ditentukan secara objektif.',
    options: [
      'Kumpulan santri yang rajin',
      'Kumpulan nama shalat fardhu 5 waktu',
      'Kumpulan makanan halal yang enak',
      'Kumpulan kitab yang tebal',
    ],
    correct: 1,
    explanation:
      'Nama shalat fardhu 5 waktu (Subuh, Zuhur, Asar, Magrib, Isya) terdefinisi jelas dan objektif, sedangkan rajin, enak, dan tebal bersifat relatif.',
  },
  {
    id: 2,
    topic: 'Notasi Himpunan',
    subtopicGroup: 'Dasar Himpunan',
    recommendedSubmateriId: 2,
    type: 'Benar / Salah',
    prompt: 'Pernyataan: Jika M = {huruf vokal dalam kata "AMANAH"}, maka n(M) = 1.',
    context: 'Perhatikan aturan penulisan anggota yang berulang dalam himpunan.',
    options: ['Benar', 'Salah'],
    correct: 0,
    explanation:
      'Benar. Huruf vokal pada kata AMANAH hanyalah huruf A. Karena anggota yang sama ditulis satu kali, M = {A} sehingga n(M) = 1.',
  },
  {
    id: 3,
    topic: 'Jenis Himpunan',
    subtopicGroup: 'Jenis Himpunan',
    recommendedSubmateriId: 3,
    type: 'Pilihan Ganda',
    prompt: 'Diketahui K = {nama bulan Hijriah yang diawali huruf Z}. Manakah anggota himpunan K?',
    context: 'Periksa daftar 12 bulan dalam kalender Hijriah.',
    options: ['{Zulqa’dah, Zulhijjah}', '{Safar, Syawal}', '{Ramadan, Rajab}', 'Himpunan kosong (∅)'],
    correct: 0,
    explanation:
      'Bulan Hijriah yang diawali huruf Z adalah Zulqa’dah dan Zulhijjah, sehingga K = {Zulqa’dah, Zulhijjah} bukan himpunan kosong.',
  },
  {
    id: 4,
    topic: 'Jenis Himpunan',
    subtopicGroup: 'Jenis Himpunan',
    recommendedSubmateriId: 4,
    type: 'Pilihan Ganda',
    prompt:
      'Misalkan S = {Shalat fardhu sehari semalam} dan A = {Shalat fardhu dengan 4 rakaat}. Manakah pernyataan yang tepat tentang hubungan A dan S?',
    context: 'Tinjau anggota S = {Subuh, Zuhur, Asar, Magrib, Isya} dan A = {Zuhur, Asar, Isya}.',
    options: [
      'A merupakan himpunan bagian dari S (A ⊂ S)',
      'A adalah himpunan kosong karena tidak ada shalat 4 rakaat',
      'A dan S saling lepas (A ∩ S = ∅)',
      'S merupakan himpunan bagian dari A (S ⊂ A)',
    ],
    correct: 0,
    explanation:
      'Setiap anggota A (Zuhur, Asar, Isya) juga merupakan anggota himpunan semesta S, sehingga A ⊂ S.',
  },
  {
    id: 5,
    topic: 'Gabungan (A ∪ B)',
    subtopicGroup: 'Gabungan (A ∪ B)',
    recommendedSubmateriId: 5,
    type: 'Pilihan Ganda',
    prompt: 'Jika P = {2, 4, 6} dan Q = {4, 6, 8}, maka P ∪ Q adalah...',
    context: 'Gabungkan seluruh anggota P dan Q tanpa mengulang elemen yang sama.',
    options: ['{4, 6}', '{2, 4, 6, 8}', '{2, 8}', '{2, 4, 4, 6, 6, 8}'],
    correct: 1,
    explanation: 'Gabungan P ∪ Q memuat semua anggota P atau Q, yaitu {2, 4, 6, 8}.',
  },
  {
    id: 6,
    topic: 'Irisan (A ∩ B)',
    subtopicGroup: 'Irisan (A ∩ B)',
    recommendedSubmateriId: 6,
    type: 'Pilihan Ganda',
    prompt:
      'Di kelas VII-A, A = {Ahmad, Bilal, Citra} ikut Tilawah dan B = {Citra, Dina, Eka} ikut Tahfiz. Siapakah anggota A ∩ B?',
    context: 'Irisan berisi anggota yang mengikuti kedua kegiatan sekaligus.',
    options: ['{Ahmad, Bilal}', '{Citra}', '{Dina, Eka}', '{Ahmad, Bilal, Citra, Dina, Eka}'],
    correct: 1,
    explanation:
      'Hanya Citra yang terdapat di Himpunan A sekaligus Himpunan B, sehingga A ∩ B = {Citra}.',
  },
  {
    id: 7,
    topic: 'Selisih (A − B)',
    subtopicGroup: 'Selisih & Komplemen',
    recommendedSubmateriId: 7,
    type: 'Benar / Salah',
    prompt: 'Pernyataan: Jika A = {1, 2, 3, 4} dan B = {3, 4, 5}, maka A − B = {1, 2}.',
    context: 'Selisih A − B adalah anggota A yang tidak menjadi anggota B.',
    options: ['Benar', 'Salah'],
    correct: 0,
    explanation:
      'Benar. Anggota A yang tidak berada di B adalah 1 dan 2, sehingga A − B = {1, 2}.',
  },
  {
    id: 8,
    topic: 'Komplemen (Aᶜ)',
    subtopicGroup: 'Selisih & Komplemen',
    recommendedSubmateriId: 8,
    type: 'Pilihan Ganda',
    prompt: 'Diketahui S = {1, 2, 3, 4, 5, 6} dan A = {2, 4, 6}. Tentukan komplemen A (Aᶜ).',
    context: 'Komplemen A adalah anggota semesta S yang bukan anggota A.',
    options: ['{2, 4, 6}', '{1, 3, 5}', '{1, 2, 3, 4, 5, 6}', '∅'],
    correct: 1,
    explanation: 'Anggota S selain {2, 4, 6} adalah bilangan ganjil {1, 3, 5}.',
  },
  {
    id: 9,
    topic: 'Kardinalitas',
    subtopicGroup: 'Soal Cerita & Penerapan',
    recommendedSubmateriId: 9,
    type: 'Pilihan Ganda',
    prompt:
      'Dalam satu kelas terdapat 30 santri. 18 santri menyukai Kaligrafi, 15 menyukai Hadrah, dan 7 menyukai keduanya. Berapa santri yang tidak menyukai keduanya?',
    context: 'Hitung dulu n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
    options: ['4 santri', '6 santri', '7 santri', '11 santri'],
    correct: 0,
    explanation:
      'n(A ∪ B) = 18 + 15 − 7 = 26 santri. Jadi yang tidak menyukai keduanya = 30 − 26 = 4 santri.',
  },
  {
    id: 10,
    topic: 'Penerapan Kontekstual',
    subtopicGroup: 'Soal Cerita & Penerapan',
    recommendedSubmateriId: 9,
    type: 'Benar / Salah',
    prompt:
      'Pernyataan: Dalam Diagram Venn dua himpunan yang saling lepas, wilayah irisannya memiliki n(A ∩ B) = 0.',
    context: 'Himpunan saling lepas berarti tidak memiliki anggota persekutuan.',
    options: ['Benar', 'Salah'],
    correct: 0,
    explanation:
      'Benar. Karena tidak ada anggota yang sama, A ∩ B = ∅ dan kardinalitasnya n(A ∩ B) = 0.',
  },
];

export const SUBTOPIC_RECOMMENDATION_TIPS: Record<string, string> = {
  'Dasar Himpunan':
    'Tinjau kembali syarat terdefinisi jelas pada himpunan dan aturan penulisan anggota tanpa duplikasi.',
  'Jenis Himpunan':
    'Tinjau kembali perbedaan himpunan kosong (∅), himpunan semesta, dan himpunan bagian.',
  'Gabungan (A ∪ B)':
    'Pelajari kembali cara menggabungkan seluruh anggota himpunan A dan B serta menghitung n(A ∪ B).',
  'Irisan (A ∩ B)':
    'Perhatikan wilayah tengah Diagram Venn untuk menemukan anggota yang dimiliki A dan B secara bersamaan.',
  'Selisih & Komplemen':
    'Latih kembali cara membedakan A − B dengan B − A serta anggota di luar himpunan pada komplemen Aᶜ.',
  'Soal Cerita & Penerapan':
    'Latih pemodelan masalah sehari-hari menggunakan rumus n(A ∪ B) = n(A) + n(B) − n(A ∩ B) dan Diagram Venn.',
};

export const SUBTOPIC_ORDER = [
  'Dasar Himpunan',
  'Jenis Himpunan',
  'Gabungan (A ∪ B)',
  'Irisan (A ∩ B)',
  'Selisih & Komplemen',
  'Soal Cerita & Penerapan',
];

import type { SubmateriItem } from '../types/bayanset';

export const SUBMATERI_LIST: SubmateriItem[] = [
  {
    id: 1,
    groupNumber: 1,
    groupTitle: 'Kelompok 1 · Konsep Dasar',
    shortTitle: '1. Pengertian & Anggota Himpunan',
    title: 'Pengertian & Keanggotaan Himpunan',
    notationBadge: 'Notasi: x ∈ A, x ∉ A',
    learningObjective:
      'Siswa mampu membedakan kumpulan yang merupakan himpunan dan bukan himpunan berdasarkan syarat terdefinisi jelas, serta menggunakan simbol elemen (∈ dan ∉).',
    conceptLead: 'Himpunan',
    conceptDetail:
      'adalah kumpulan benda atau objek yang dapat didefinisikan dengan jelas dan objektif, sehingga kita dapat memastikan apakah suatu objek termasuk anggota himpunan (∈) atau bukan anggota (∉). Sifat relatif seperti "bagus", "pintar", atau "lezat" tidak membentuk himpunan.',
    mathNotation: 'Subuh ∈ A   dan   Dhuha ∉ A',
    mathReadAs: '“Subuh anggota A, Dhuha bukan anggota A”',
    exampleIntro:
      'Misalkan A adalah himpunan nama shalat fardhu 5 waktu dalam semesta S kegiatan ibadah harian:',
    exampleSetA: 'A = {Subuh, Zuhur, Asar, Magrib, Isya}',
    exampleSetB: 'B = {Shalat Sunnah: Dhuha, Tahajud}',
    exampleResultTitle: 'n(A) = 5 dan Subuh ∈ A',
    exampleResultDetail:
      'Setiap shalat wajib terdefinisi jelas dalam syariat, berbeda dengan kumpulan "bacaan yang merdu" yang bersifat subjektif.',
    diagramCaption: 'Wilayah A memuat 5 anggota shalat fardhu yang terdefinisi jelas',
    diagramConfig: {
      highlightOp: 'basic',
      labelA: 'A (Wajib)',
      labelB: 'B (Sunnah)',
      aOnly: ['Subuh', 'Zuhur', 'Asar'],
      inter: [],
      bOnly: ['Dhuha', 'Tahajud'],
      outside: ['Tilawah'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: 'diffAB',
      labelA: 'A (Wajib)',
      labelB: 'B (Sunnah)',
      setA: ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya'],
      setB: ['Dhuha', 'Tahajud'],
      setS: ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya', 'Dhuha', 'Tahajud', 'Tilawah'],
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Dalam rukun Islam dan fiqih ibadah, batasan antara ibadah wajib dan sunnah ditetapkan secara jelas agar umat Islam memiliki kepastian dalam beramal. Ketepatan membedakan anggota himpunan mencerminkan kejelasan hukum dan ketertiban berpikir.',
    islamicValueTitle: 'Nilai Kejelasan & Objektivitas',
    islamicValueDesc:
      'Menilai sesuatu secara objektif sesuai kriteria yang jelas melatih sikap adil dan tidak berprasangka.',
    islamicSource: 'HR. Bukhari & Muslim tentang Rukun Islam; Kurikulum Merdeka Matematika Kelas VII.',
    quickCheck: [
      {
        id: 'm1-q1',
        prompt: '1. Manakah kumpulan berikut yang merupakan himpunan?',
        options: [
          { value: 'a', label: 'Kumpulan santri yang pandai berpidato' },
          { value: 'b', label: 'Kumpulan nama hari dalam sepekan yang diawali huruf S' },
          { value: 'c', label: 'Kumpulan makanan berbuka yang paling lezat' },
        ],
        correctValue: 'b',
      },
      {
        id: 'm1-q2',
        prompt: '2. Jika H = {Muharam, Safar, Rabiulawal}, pernyataan yang benar adalah...',
        options: [
          { value: 'a', label: 'Safar ∈ H' },
          { value: 'b', label: 'Ramadan ∈ H' },
          { value: 'c', label: 'Muharam ∉ H' },
        ],
        correctValue: 'a',
      },
    ],
    quickCheckSuccessFeedback:
      'Tepat! Hari diawali huruf S (Senin, Selasa, Sabtu) terdefinisi jelas, dan Safar termasuk anggota himpunan H.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Hanya kumpulan dengan syarat objektif yang menjadi himpunan (hari berawalan S). (2) Karena Safar ada di dalam H, maka Safar ∈ H.',
  },
  {
    id: 2,
    groupNumber: 1,
    groupTitle: 'Kelompok 1 · Konsep Dasar',
    shortTitle: '2. Notasi & Cara Menyatakan Himpunan',
    title: 'Notasi & Tiga Cara Menyatakan Himpunan',
    notationBadge: 'Notasi: { x | syarat x }',
    learningObjective:
      'Siswa mampu menyatakan suatu himpunan menggunakan kata-kata (deskripsi), mendaftar anggota (tabulasi), dan notasi pembentuk himpunan.',
    conceptLead: 'Menyatakan Himpunan',
    conceptDetail:
      'dapat dilakukan dengan 3 cara: (1) Dengan kata-kata, (2) Dengan mendaftar anggota di dalam kurung kurawal { ... } tanpa mengulang elemen yang sama, dan (3) Dengan notasi pembentuk himpunan { x | sifat x }.',
    mathNotation: 'A = { x | x < 6, x ∈ bilangan asli }',
    mathReadAs: '“Himpunan x dengan syarat x kurang dari 6 dan x bilangan asli”',
    exampleIntro:
      'Misalkan A adalah himpunan rakaat pada shalat fardhu dan B adalah bilangan prima kurang dari 6:',
    exampleSetA: 'A = {2, 3, 4} (daftar unik dari 2, 4, 4, 3, 4)',
    exampleSetB: 'B = {2, 3, 5}',
    exampleResultTitle: 'n(A) = 3 (bukan 5)',
    exampleResultDetail:
      'Meskipun jumlah rakaat 4 muncul tiga kali (Zuhur, Asar, Isya), dalam himpunan angka 4 hanya ditulis satu kali.',
    diagramCaption: 'Elemen yang sama pada himpunan A dan B yaitu 2 dan 3 berada di irisan',
    diagramConfig: {
      highlightOp: 'inter',
      labelA: 'A (Rakaat)',
      labelB: 'B (Prima < 6)',
      aOnly: ['4'],
      inter: ['2', '3'],
      bOnly: ['5'],
      outside: ['1', '6'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: 'inter',
      labelA: 'A (Rakaat)',
      labelB: 'B (Prima < 6)',
      setA: ['2', '3', '4'],
      setB: ['2', '3', '5'],
      setS: ['1', '2', '3', '4', '5', '6'],
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Dalam menyusun daftar nama penerima bantuan atau jadwal piket kebersihan masjid, setiap nama dicatat satu kali agar data rapi dan ringkas. Aturan tidak menggandakan anggota dalam himpunan sejalan dengan ketelitian pencatatan.',
    islamicValueTitle: 'Nilai Ketertiban & Ketelitian',
    islamicValueDesc:
      'Menuliskan notasi himpunan secara tepat dan ringkas membiasakan kerapian dalam menyampaikan informasi.',
    islamicSource: 'QS. Al-Baqarah [2]: 282 tentang pentingnya pencatatan yang teliti dan benar.',
    quickCheck: [
      {
        id: 'm2-q1',
        prompt: '1. Penulisan himpunan huruf pembentuk kata "IKHLAS" yang benar adalah...',
        options: [
          { value: 'a', label: '{I, K, H, L, A, S}' },
          { value: 'b', label: '{I, K, H, L, A, S, A}' },
          { value: 'c', label: '(I, K, H, L, A, S)' },
        ],
        correctValue: 'a',
      },
      {
        id: 'm2-q2',
        prompt: '2. Jika P = { x | 1 < x < 7, x ∈ bilangan ganjil }, maka anggota P adalah...',
        options: [
          { value: 'a', label: '{1, 3, 5, 7}' },
          { value: 'b', label: '{3, 5}' },
          { value: 'c', label: '{2, 4, 6}' },
        ],
        correctValue: 'b',
      },
    ],
    quickCheckSuccessFeedback:
      'Benar sekali! Kurung kurawal dipakai untuk himpunan tanpa pengulangan, dan bilangan ganjil antara 1 dan 7 adalah 3 dan 5.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Gunakan kurung kurawal {I, K, H, L, A, S}. (2) Tanda < berarti 1 dan 7 tidak ikut, sehingga P = {3, 5}.',
  },
  {
    id: 3,
    groupNumber: 2,
    groupTitle: 'Kelompok 2 · Jenis Himpunan',
    shortTitle: '3. Himpunan Semesta, Kosong, & Bagian',
    title: 'Himpunan Semesta, Himpunan Kosong & Himpunan Bagian',
    notationBadge: 'Notasi: S, ∅, A ⊂ B',
    learningObjective:
      'Siswa mampu mengidentifikasi himpunan semesta (S), himpunan kosong (∅ atau {}), himpunan bagian (A ⊂ B), dan himpunan saling lepas.',
    conceptLead: 'Jenis-Jenis Himpunan',
    conceptDetail:
      'meliputi Himpunan Semesta (S) sebagai ruang lingkup pembicaraan, Himpunan Kosong (∅) yang tidak memiliki anggota (n = 0), serta Himpunan Bagian (A ⊂ S) jika seluruh anggota A berada di dalam S.',
    mathNotation: '∅ = { }   dan   A ⊂ S',
    mathReadAs: '“Himpunan kosong dan A himpunan bagian dari S”',
    exampleIntro:
      'Misalkan S adalah himpunan shalat fardhu sehari semalam, A adalah shalat 4 rakaat, dan B adalah shalat berjamaah di malam hari:',
    exampleSetA: 'A = {Zuhur, Asar, Isya}',
    exampleSetB: 'B = {Magrib, Isya}',
    exampleResultTitle: 'A ⊂ S dan C = {Shalat fardhu 5 rakaat} = ∅',
    exampleResultDetail:
      'Semua anggota A berada dalam S sehingga A ⊂ S, sedangkan shalat fardhu 5 rakaat tidak ada sehingga menjadi himpunan kosong (∅).',
    diagramCaption: 'Semua shalat pada A dan B merupakan bagian dari himpunan semesta S',
    diagramConfig: {
      highlightOp: 'subset',
      labelA: 'A (4 Rakaat)',
      labelB: 'B (Malam)',
      aOnly: ['Zuhur', 'Asar'],
      inter: ['Isya'],
      bOnly: ['Magrib'],
      outside: ['Subuh'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: 'inter',
      labelA: 'A (4 Rakaat)',
      labelB: 'B (Malam)',
      setA: ['Zuhur', 'Asar', 'Isya'],
      setB: ['Magrib', 'Isya'],
      setS: ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya'],
      activePresetId: 'shalat',
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Dalam kajian zakat fitrah, masyarakat satu kampung adalah Himpunan Semesta (S). Di dalamnya ada kelompok muzakki (A) dan mustahik (B). Pada ketentuan zakat fitrah di satu waktu yang sama, tidak ada orang yang sekaligus wajib memberi dan berhak menerima, sehingga keduanya saling lepas.',
    islamicValueTitle: 'Nilai Keadilan & Kepedulian',
    islamicValueDesc:
      'Memahami pembagian himpunan membantu menyalurkan amanah zakat secara tepat sasaran kepada yang berhak.',
    islamicSource: 'QS. At-Taubah [9]: 60 tentang 8 golongan penerima zakat (Asnaf).',
    quickCheck: [
      {
        id: 'm3-q1',
        prompt: '1. Manakah contoh himpunan kosong (∅)?',
        options: [
          { value: 'a', label: 'Himpunan bilangan prima genap' },
          { value: 'b', label: 'Himpunan nama bulan Hijriah yang berjumlah 25 hari' },
          { value: 'c', label: 'Himpunan shalat fardhu yang terdiri dari 2 rakaat' },
        ],
        correctValue: 'b',
      },
      {
        id: 'm3-q2',
        prompt: '2. Jika P = {Subuh, Magrib} dan S = {Subuh, Zuhur, Asar, Magrib, Isya}, maka...',
        options: [
          { value: 'a', label: 'P ⊂ S' },
          { value: 'b', label: 'S ⊂ P' },
          { value: 'c', label: 'P = ∅' },
        ],
        correctValue: 'a',
      },
    ],
    quickCheckSuccessFeedback:
      'Mantap! Bulan Hijriah berjumlah 29 atau 30 hari (bukan 25), sehingga himpunannya kosong, dan setiap anggota P ada di S (P ⊂ S).',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Bulan Hijriah selalu 29 atau 30 hari, jadi tidak ada yang 25 hari (∅). (2) Semua anggota P termuat di S, jadi P ⊂ S.',
  },
  {
    id: 4,
    groupNumber: 3,
    groupTitle: 'Kelompok 3 · Gabungan',
    shortTitle: '4. Gabungan (A ∪ B)',
    title: 'Operasi Gabungan Dua Himpunan',
    notationBadge: 'Notasi: A ∪ B',
    learningObjective:
      'Siswa mampu menentukan anggota dan banyak anggota hasil gabungan dua himpunan (A ∪ B), menuliskannya dalam notasi himpunan, serta mengarsir wilayah gabungan pada Diagram Venn secara tepat.',
    conceptLead: 'Gabungan (Union)',
    conceptDetail:
      'dari himpunan A dan himpunan B adalah himpunan yang anggotanya terdiri atas semua anggota yang berada di A, semua anggota yang berada di B, atau berada pada keduanya. Anggota yang sama cukup dituliskan satu kali.',
    mathNotation: 'A ∪ B = { x | x ∈ A atau x ∈ B }',
    mathReadAs: '“A gabungan B”',
    exampleIntro:
      'Diketahui himpunan bilangan cacah berikut dalam semesta S = {1, 2, 3, 4, 5, 6, 7, 8}:',
    exampleSetA: 'A = {1, 2, 3, 4}',
    exampleSetB: 'B = {3, 4, 5, 6}',
    exampleResultTitle: 'A ∪ B = {1, 2, 3, 4, 5, 6}',
    exampleResultDetail: 'Banyak anggota: n(A ∪ B) = 6. Angka 3 dan 4 hanya ditulis satu kali.',
    diagramCaption: 'Wilayah tersorot: seluruh area Himpunan A dan Himpunan B',
    diagramConfig: {
      highlightOp: 'union',
      labelA: 'A',
      labelB: 'B',
      aOnly: ['1', '2'],
      inter: ['3', '4'],
      bOnly: ['5', '6'],
      outside: ['7', '8'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: 'union',
      labelA: 'A (Himpunan A)',
      labelB: 'B (Himpunan B)',
      setA: ['1', '2', '3', '4'],
      setB: ['3', '4', '5', '6'],
      setS: ['1', '2', '3', '4', '5', '6', '7', '8'],
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Dalam kegiatan bakti sosial madrasah, kelompok santri yang bertugas mengumpulkan infak (A) dan kelompok santri yang menyalurkan paket sembako (B) bergabung dalam satu tim panitia (A ∪ B). Jika ada santri yang bertugas di kedua bagian, ia tetap dihitung sebagai satu pribadi yang aktif berkontribusi.',
    islamicValueTitle: 'Nilai Amanah & Teliti',
    islamicValueDesc:
      'Mencatat anggota gabungan tanpa menggandakan nama melatih ketelitian dan kejujuran data.',
    islamicSource:
      'QS. Al-Ma’idah [5]: 2 tentang tolong-menolong dalam kebaikan; Kurikulum Merdeka Matematika Kelas VII.',
    quickCheck: [
      {
        id: 'm4-q1',
        prompt:
          '1. Jika P = {Subuh, Zuhur} dan Q = {Zuhur, Asar, Magrib}, manakah hasil dari P ∪ Q?',
        options: [
          { value: 'a', label: '{Zuhur}' },
          { value: 'b', label: '{Subuh, Zuhur, Asar, Magrib}' },
          { value: 'c', label: '{Subuh, Zuhur, Zuhur, Asar, Magrib}' },
        ],
        correctValue: 'b',
      },
      {
        id: 'm4-q2',
        prompt:
          '2. Diketahui n(A) = 5, n(B) = 4, dan keduanya memiliki 2 anggota yang sama. Berapa nilai n(A ∪ B)?',
        options: [
          { value: 'a', label: '7' },
          { value: 'b', label: '9' },
          { value: 'c', label: '2' },
        ],
        correctValue: 'a',
      },
    ],
    quickCheckSuccessFeedback:
      'Tepat sekali! Anggota yang sama (Zuhur) cukup ditulis satu kali, dan n(A ∪ B) = 5 + 4 − 2 = 7.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Gabungan P ∪ Q = {Subuh, Zuhur, Asar, Magrib} tanpa mengulang Zuhur. (2) n(A ∪ B) = n(A) + n(B) − n(A ∩ B) = 5 + 4 − 2 = 7.',
  },
  {
    id: 5,
    groupNumber: 4,
    groupTitle: 'Kelompok 4 · Irisan',
    shortTitle: '5. Irisan (A ∩ B)',
    title: 'Operasi Irisan Dua Himpunan',
    notationBadge: 'Notasi: A ∩ B',
    learningObjective:
      'Siswa mampu menentukan anggota persekutuan dari dua himpunan (A ∩ B) serta membedakan himpunan yang beririsan dan saling lepas.',
    conceptLead: 'Irisan (Intersection)',
    conceptDetail:
      'dari himpunan A dan himpunan B adalah himpunan yang anggotanya merupakan anggota persekutuan—yakni objek yang sekaligus berada di A dan berada di B. Jika tidak ada anggota yang sama, maka A ∩ B = ∅.',
    mathNotation: 'A ∩ B = { x | x ∈ A dan x ∈ B }',
    mathReadAs: '“A irisan B”',
    exampleIntro:
      'Dalam kegiatan ekstrakurikuler pesantren, berikut daftar santri kelas VII:',
    exampleSetA: 'A (Tilawah) = {Ahmad, Budi, Citra, Dina}',
    exampleSetB: 'B (Tahfiz) = {Citra, Dina, Eka, Faris}',
    exampleResultTitle: 'A ∩ B = {Citra, Dina}',
    exampleResultDetail:
      'Banyak anggota: n(A ∩ B) = 2. Hanya Citra dan Dina yang mengikuti Tilawah sekaligus Tahfiz.',
    diagramCaption: 'Wilayah tersorot: bagian tengah tempat lingkaran A dan B tumpang tindih',
    diagramConfig: {
      highlightOp: 'inter',
      labelA: 'A (Tilawah)',
      labelB: 'B (Tahfiz)',
      aOnly: ['Ahmad', 'Budi'],
      inter: ['Citra', 'Dina'],
      bOnly: ['Eka', 'Faris'],
      outside: ['Gani'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'auto',
      op: 'inter',
      labelA: 'A (Tilawah)',
      labelB: 'B (Tahfiz)',
      setA: ['Ahmad', 'Budi', 'Citra', 'Dina'],
      setB: ['Citra', 'Dina', 'Eka', 'Faris'],
      setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka', 'Faris'],
      activePresetId: 'santri',
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Santri yang mengikuti program Tilawah sekaligus Tahfiz memiliki komitmen ganda dalam menjaga keindahan bacaan dan hafalan Al-Qur’an. Irisan menunjukkan titik temu dua kebaikan yang saling menguatkan.',
    islamicValueTitle: 'Nilai Istiqamah & Sinergi',
    islamicValueDesc:
      'Menemukan irisan berarti mengenali kesamaan tujuan untuk memperkuat kolaborasi dalam kebaikan.',
    islamicSource: 'Hadits keutamaan mempelajari dan mengajarkan Al-Qur’an (HR. Bukhari).',
    quickCheck: [
      {
        id: 'm5-q1',
        prompt: '1. Jika A = {1, 3, 5, 7} dan B = {2, 3, 5, 8}, maka A ∩ B adalah...',
        options: [
          { value: 'a', label: '{1, 2, 3, 5, 7, 8}' },
          { value: 'b', label: '{3, 5}' },
          { value: 'c', label: '{1, 7}' },
        ],
        correctValue: 'b',
      },
      {
        id: 'm5-q2',
        prompt: '2. Apabila A ∩ B = ∅, maka hubungan kedua himpunan disebut...',
        options: [
          { value: 'a', label: 'Himpunan saling lepas' },
          { value: 'b', label: 'Himpunan sama' },
          { value: 'c', label: 'Himpunan semesta' },
        ],
        correctValue: 'a',
      },
    ],
    quickCheckSuccessFeedback:
      'Cerdas! Angka yang ada di A dan B sekaligus adalah 3 dan 5, dan himpunan tanpa irisan disebut saling lepas.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Anggota persekutuan A dan B adalah {3, 5}. (2) Jika irisannya kosong (∅), kedua himpunan disebut saling lepas.',
  },
  {
    id: 6,
    groupNumber: 5,
    groupTitle: 'Kelompok 5 · Selisih & Komplemen',
    shortTitle: '6. Selisih (A − B)',
    title: 'Operasi Selisih Dua Himpunan',
    notationBadge: 'Notasi: A − B dan B − A',
    learningObjective:
      'Siswa mampu menentukan selisih A − B serta membedakannya dengan B − A baik secara himpunan anggota maupun arsiran Diagram Venn.',
    conceptLead: 'Selisih (Difference)',
    conceptDetail:
      'antara himpunan A dan B (ditulis A − B) adalah himpunan semua anggota A yang tidak menjadi anggota B. Perhatikan bahwa A − B pada umumnya tidak sama dengan B − A.',
    mathNotation: 'A − B = { x | x ∈ A dan x ∉ B }',
    mathReadAs: '“Selisih A terhadap B, atau anggota A saja”',
    exampleIntro:
      'Dari data kegiatan santri A (Tilawah) dan B (Tahfiz):',
    exampleSetA: 'A = {Ahmad, Budi, Citra, Dina}',
    exampleSetB: 'B = {Citra, Dina, Eka, Faris}',
    exampleResultTitle: 'A − B = {Ahmad, Budi}',
    exampleResultDetail:
      'Citra dan Dina tidak masuk dalam A − B karena mereka juga mengikuti Tahfiz (B). Sebaliknya, B − A = {Eka, Faris}.',
    diagramCaption: 'Wilayah tersorot: bulan sabit kiri (anggota A saja tanpa irisan B)',
    diagramConfig: {
      highlightOp: 'diffAB',
      labelA: 'A (Tilawah)',
      labelB: 'B (Tahfiz)',
      aOnly: ['Ahmad', 'Budi'],
      inter: ['Citra', 'Dina'],
      bOnly: ['Eka', 'Faris'],
      outside: ['Gani'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'auto',
      op: 'diffAB',
      labelA: 'A (Tilawah)',
      labelB: 'B (Tahfiz)',
      setA: ['Ahmad', 'Budi', 'Citra', 'Dina'],
      setB: ['Citra', 'Dina', 'Eka', 'Faris'],
      setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka', 'Faris'],
      activePresetId: 'santri',
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Saat pembina madrasah ingin menjadwalkan pelatihan khusus bagi santri yang baru ikut Tilawah dan belum ikut Tahfiz, data yang dicari adalah A − B. Pengelompokan ini membantu pembinaan sesuai kebutuhan masing-masing santri.',
    islamicValueTitle: 'Nilai Proporsional & Tepat Sasaran',
    islamicValueDesc:
      'Menempatkan program pembinaan sesuai kebutuhan peserta didik mencerminkan sikap bijaksana.',
    islamicSource: 'Prinsip pendidikan bertahap dalam Islam; Kurikulum Merdeka Matematika Kelas VII.',
    quickCheck: [
      {
        id: 'm6-q1',
        prompt: '1. Jika K = {1, 2, 3, 4, 5} dan L = {4, 5, 6}, maka K − L adalah...',
        options: [
          { value: 'a', label: '{1, 2, 3}' },
          { value: 'b', label: '{4, 5}' },
          { value: 'c', label: '{6}' },
        ],
        correctValue: 'a',
      },
      {
        id: 'm6-q2',
        prompt: '2. Dari soal nomor 1, manakah hasil dari L − K?',
        options: [
          { value: 'a', label: '{1, 2, 3}' },
          { value: 'b', label: '{6}' },
          { value: 'c', label: '{4, 5}' },
        ],
        correctValue: 'b',
      },
    ],
    quickCheckSuccessFeedback:
      'Bagus! K − L menyisakan {1, 2, 3} yang hanya di K, sedangkan L − K menyisakan {6} yang hanya di L.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) K − L membuang anggota K yang ada di L (4, 5), tersisa {1, 2, 3}. (2) L − K membuang anggota L yang ada di K, tersisa {6}.',
  },
  {
    id: 7,
    groupNumber: 5,
    groupTitle: 'Kelompok 5 · Selisih & Komplemen',
    shortTitle: '7. Komplemen (Aᶜ)',
    title: 'Operasi Komplemen Himpunan',
    notationBadge: 'Notasi: Aᶜ dan Bᶜ',
    learningObjective:
      'Siswa mampu menentukan komplemen suatu himpunan (Aᶜ) terhadap himpunan semesta S dan mengenali area di luar lingkaran pada Diagram Venn.',
    conceptLead: 'Komplemen Himpunan A',
    conceptDetail:
      '(ditulis Aᶜ atau A′) adalah himpunan semua anggota Himpunan Semesta (S) yang bukan merupakan anggota A. Oleh karena itu, penentuan komplemen selalu bergantung pada himpunan semesta S yang ditetapkan.',
    mathNotation: 'Aᶜ = { x | x ∈ S dan x ∉ A }',
    mathReadAs: '“Komplemen A, yaitu anggota S di luar A”',
    exampleIntro:
      'Diketahui S = {Subuh, Zuhur, Asar, Magrib, Isya} dan A = {Zuhur, Asar, Isya}:',
    exampleSetA: 'A (4 Rakaat) = {Zuhur, Asar, Isya}',
    exampleSetB: 'B (Malam) = {Magrib, Isya}',
    exampleResultTitle: 'Aᶜ = {Subuh, Magrib}',
    exampleResultDetail:
      'Shalat fardhu yang jumlah rakaatnya bukan 4 adalah Subuh (2 rakaat) dan Magrib (3 rakaat).',
    diagramCaption: 'Wilayah tersorot: seluruh area S di luar lingkaran A',
    diagramConfig: {
      highlightOp: 'compA',
      labelA: 'A (4 Rakaat)',
      labelB: 'B (Malam)',
      aOnly: ['Zuhur', 'Asar'],
      inter: ['Isya'],
      bOnly: ['Magrib'],
      outside: ['Subuh'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: 'compA',
      labelA: 'A (4 Rakaat)',
      labelB: 'B (Malam)',
      setA: ['Zuhur', 'Asar', 'Isya'],
      setB: ['Magrib', 'Isya'],
      setS: ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya'],
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Jika Himpunan Semesta (S) adalah seluruh waktu shalat wajib, maka selain shalat 4 rakaat (Aᶜ) terdapat Subuh dan Magrib yang memiliki jumlah rakaat berbeda. Mengenal komplemen melatih kita melihat gambaran utuh, bukan hanya satu sisi.',
    islamicValueTitle: 'Nilai Keseimbangan & Wawasan Utuh',
    islamicValueDesc:
      'Memperhatikan apa yang berada di luar himpunan melatih kita untuk tidak mengabaikan bagian lain dari semesta masalah.',
    islamicSource: 'Fiqih Shalat Lima Waktu; Kurikulum Merdeka Matematika Kelas VII.',
    quickCheck: [
      {
        id: 'm7-q1',
        prompt: '1. Jika S = {1, 2, 3, 4, 5, 6} dan A = {1, 3, 5}, maka Aᶜ adalah...',
        options: [
          { value: 'a', label: '{2, 4, 6}' },
          { value: 'b', label: '{1, 3, 5}' },
          { value: 'c', label: '∅' },
        ],
        correctValue: 'a',
      },
      {
        id: 'm7-q2',
        prompt: '2. Berapakah hasil dari n(A) + n(Aᶜ) untuk sembarang himpunan A dalam semesta S?',
        options: [
          { value: 'a', label: 'n(A ∩ B)' },
          { value: 'b', label: 'n(S)' },
          { value: 'c', label: '0' },
        ],
        correctValue: 'b',
      },
    ],
    quickCheckSuccessFeedback:
      'Luar biasa! Anggota S di luar ganjil adalah genap {2, 4, 6}, dan jumlah anggota A ditambah komplemennya selalu sama dengan n(S).',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Anggota S selain {1, 3, 5} adalah {2, 4, 6}. (2) Setiap anggota S pasti berada di A atau di Aᶜ, sehingga n(A) + n(Aᶜ) = n(S).',
  },
  {
    id: 8,
    groupNumber: 6,
    groupTitle: 'Kelompok 6 · Aplikasi',
    shortTitle: '8. Soal Cerita & Penerapan',
    title: 'Penerapan Himpunan & Kardinalitas dalam Soal Cerita',
    notationBadge: 'Rumus: n(A ∪ B)',
    learningObjective:
      'Siswa mampu menyelesaikan soal cerita kontekstual menggunakan rumus kardinalitas gabungan dan pemetaan wilayah Diagram Venn.',
    conceptLead: 'Kardinalitas Gabungan',
    conceptDetail:
      'digunakan ketika kita hanya mengetahui jumlah anggota tiap kelompok tanpa mendaftar nama satu per satu. Agar anggota di irisan tidak terhitung dua kali, kita mengurangkan n(A ∩ B).',
    mathNotation: 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)',
    mathReadAs: '“Jumlah A gabungan B sama dengan jumlah A tambah jumlah B dikurangi irisannya”',
    exampleIntro:
      'Di sebuah madrasah terdapat 40 santri kelas VII. Sebanyak 22 santri gemar Kaligrafi (A), 14 santri gemar Hadrah (B), dan 6 santri gemar keduanya:',
    exampleSetA: 'n(S) = 40, n(A) = 22',
    exampleSetB: 'n(B) = 14, n(A ∩ B) = 6',
    exampleResultTitle: 'n(A ∪ B) = 30, Di luar A & B = 10',
    exampleResultDetail:
      'A saja = 22 − 6 = 16; B saja = 14 − 6 = 8; total gemar minimal satu = 16 + 6 + 8 = 30; tidak gemar keduanya = 40 − 30 = 10.',
    diagramCaption: 'Mode Kardinalitas: angka di setiap wilayah menunjukkan banyaknya santri',
    diagramConfig: {
      highlightOp: 'union',
      labelA: 'A (Kaligrafi)',
      labelB: 'B (Hadrah)',
      aOnly: ['16 santri'],
      inter: ['6 santri'],
      bOnly: ['8 santri'],
      outside: ['10 santri'],
    },
    simulatorLaunch: {
      mode: 'kardinalitas',
      semestaMode: 'manual',
      op: 'union',
      labelA: 'A (Kaligrafi)',
      labelB: 'B (Hadrah)',
      cardNs: 40,
      cardNa: 22,
      cardNb: 14,
      cardNab: 6,
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Panitia penyaluran zakat fitrah di satu RW mencatat 40 kepala keluarga (n(S) = 40). Sebanyak 22 keluarga merupakan muzakki dan 14 keluarga merupakan mustahik, serta tidak ada irisan antara keduanya (n(A ∩ B) = 0). Dengan himpunan, panitia langsung tahu ada 4 keluarga yang berstatus netral.',
    islamicValueTitle: 'Nilai Akuntabilitas & Kejujuran',
    islamicValueDesc:
      'Menghitung kardinalitas secara cermat menjaga agar amanah umat tercatat tepat tanpa selisih.',
    islamicSource: 'Manajemen Zakat Produktif; Kurikulum Merdeka Matematika Kelas VII.',
    quickCheck: [
      {
        id: 'm8-q1',
        prompt:
          '1. Dari 30 santri, 18 suka Kaligrafi, 15 suka Hadrah, dan 7 suka keduanya. Berapa banyak santri yang menyukai Kaligrafi saja?',
        options: [
          { value: 'a', label: '11 santri' },
          { value: 'b', label: '18 santri' },
          { value: 'c', label: '8 santri' },
        ],
        correctValue: 'a',
      },
      {
        id: 'm8-q2',
        prompt: '2. Dari soal nomor 1, berapa santri yang tidak menyukai keduanya?',
        options: [
          { value: 'a', label: '3 santri' },
          { value: 'b', label: '4 santri' },
          { value: 'c', label: '7 santri' },
        ],
        correctValue: 'b',
      },
    ],
    quickCheckSuccessFeedback:
      'Sempurna! Kaligrafi saja = 18 − 7 = 11 santri, dan yang tidak suka keduanya = 30 − (18 + 15 − 7) = 4 santri.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Kaligrafi saja = n(A) − n(A ∩ B) = 18 − 7 = 11. (2) n(A ∪ B) = 18 + 15 − 7 = 26, sehingga di luar = 30 − 26 = 4 santri.',
  },
];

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
      'Dalam semesta kegiatan ibadah harian S = {Subuh, Zuhur, Asar, Magrib, Isya, Dhuha, Tahajud, Tilawah} (n(S) = 8), misalkan A adalah himpunan shalat fardhu 5 waktu dan B adalah himpunan shalat sunnah:',
    exampleSetA: 'A = {Subuh, Zuhur, Asar, Magrib, Isya}',
    exampleSetB: 'B = {Dhuha, Tahajud}',
    exampleResultTitle: 'n(A) = 5, Subuh ∈ A, dan Dhuha ∉ A',
    exampleResultDetail:
      'Kelima shalat wajib terdefinisi jelas di A, dua shalat sunnah di B (n(B) = 2), dan Tilawah berada di luar A dan B. Sebaliknya, kumpulan "bacaan yang merdu" bersifat subjektif sehingga bukan himpunan.',
    diagramCaption:
      'Wilayah A memuat 5 shalat fardhu, wilayah B memuat 2 shalat sunnah, dan Tilawah di luar A & B (S = 8)',
    diagramConfig: {
      highlightOp: 'basic',
      labelA: 'A (Wajib)',
      labelB: 'B (Sunnah)',
      aOnly: ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya'],
      inter: [],
      bOnly: ['Dhuha', 'Tahajud'],
      outside: ['Tilawah'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: null,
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
    islamicDalil: {
      reference: 'QS. Al-Hujurat [49]: 13',
      arabic: 'وَجَعَلْنٰكُمْ شُعُوْبًا وَّقَبَاۤىِٕلَ لِتَعَارَفُوْا ۚ',
      translation:
        '“Dan Kami menjadikan kamu berbangsa-bangsa dan bersuku-suku agar kamu saling mengenal.” (QS. Al-Hujurat [49]: 13, Kemenag RI)',
      connection:
        'Pengelompokan yang memiliki batasan jelas memudahkan kita mengenali anggota setiap golongan (∈) dan membedakannya dari yang bukan anggota (∉) secara objektif.',
    },
    islamicValueTitle: 'Nilai Kejelasan & Objektivitas',
    islamicValueDesc:
      'Menilai sesuatu secara objektif sesuai kriteria yang jelas melatih sikap adil dan tidak berprasangka.',
    islamicSource: 'QS. Al-Hujurat [49]: 13; HR. Bukhari no. 8 & Muslim no. 16 tentang Rukun Islam.',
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
      'Dalam semesta bilangan asli S = {1, 2, 3, 4, 5, 6} (n(S) = 6), misalkan A adalah himpunan jumlah rakaat shalat fardhu (daftar unik dari 2, 4, 4, 3, 4) dan B adalah himpunan bilangan prima kurang dari 6:',
    exampleSetA: 'A = {2, 3, 4}',
    exampleSetB: 'B = {2, 3, 5}',
    exampleResultTitle: 'n(A) = 3, n(B) = 3, dan n(S) = 6',
    exampleResultDetail:
      'Meskipun jumlah rakaat 4 muncul tiga kali (Zuhur, Asar, Isya), dalam himpunan angka 4 hanya ditulis satu kali. Elemen 2 dan 3 ada di kedua himpunan, sedangkan 1 dan 6 berada di luar A dan B.',
    diagramCaption: 'Elemen yang sama pada himpunan A dan B (2 dan 3) berada di bagian tengah (S = 6)',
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
    islamicDalil: {
      reference: 'QS. Al-Baqarah [2]: 282',
      arabic: 'فَاكْتُبُوْهُۗ وَلْيَكْتُبْ بَّيْنَكُمْ كَاتِبٌۢ بِالْعَدْلِۖ',
      translation:
        '“Hendaklah kamu menuliskannya. Dan hendaklah seorang penulis di antara kamu menuliskannya dengan benar.” (QS. Al-Baqarah [2]: 282, Kemenag RI)',
      connection:
        'Pencatatan yang tertib, adil, dan bebas kekeliruan sejalan dengan penulisan himpunan—jelas syarat keanggotaannya serta tidak menggandakan anggota yang sama.',
    },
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
    shortTitle: '3. Himpunan Semesta & Kosong',
    title: 'Himpunan Semesta & Himpunan Kosong',
    notationBadge: 'Notasi: S, ∅, { }',
    learningObjective:
      'Siswa mampu mengidentifikasi himpunan semesta (S) sebagai ruang lingkup pembicaraan, himpunan kosong (∅ atau {}), serta himpunan saling lepas.',
    conceptLead: 'Himpunan Semesta & Himpunan Kosong',
    conceptDetail:
      'memuat dua konsep penting: Himpunan Semesta (S) sebagai seluruh objek yang sedang dibicarakan, dan Himpunan Kosong (∅ atau { }) yang tidak memiliki satu pun anggota (n = 0). Semua himpunan yang dibahas berada di dalam S.',
    mathNotation: '∅ = { }   dan   A ⊂ S',
    mathReadAs: '“Himpunan kosong dan A himpunan bagian dari S”',
    exampleIntro:
      'Dalam semesta shalat fardhu S = {Subuh, Zuhur, Asar, Magrib, Isya} (n(S) = 5), misalkan A adalah himpunan shalat 4 rakaat dan B adalah himpunan shalat fardhu pada waktu malam:',
    exampleSetA: 'A = {Zuhur, Asar, Isya}',
    exampleSetB: 'B = {Magrib, Isya}',
    exampleResultTitle: 'A ⊂ S, B ⊂ S, dan C = { x | x shalat fardhu 5 rakaat } = ∅',
    exampleResultDetail:
      'Semua anggota A dan B termuat dalam S (dengan Subuh di luar A dan B), sedangkan tidak ada shalat fardhu 5 rakaat sehingga C menjadi himpunan kosong (∅).',
    diagramCaption: 'Seluruh anggota A dan B merupakan bagian dari himpunan semesta S (S = 5)',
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
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Dalam kajian zakat fitrah, masyarakat satu kampung adalah Himpunan Semesta (S). Di dalamnya ada kelompok muzakki (A) dan mustahik (B). Pada ketentuan zakat fitrah di satu waktu yang sama, tidak ada orang yang sekaligus wajib memberi dan berhak menerima, sehingga keduanya saling lepas.',
    islamicDalil: {
      reference: 'QS. At-Taubah [9]: 60',
      arabic: 'اِنَّمَا الصَّدَقٰتُ لِلْفُقَرَآءِ وَا لْمَسٰكِيْنِ ... فَرِيْضَةً مِّنَ اللّٰهِ ۗ',
      translation:
        '“Sesungguhnya zakat itu hanyalah untuk orang-orang fakir, orang miskin... sebagai kewajiban dari Allah.” (QS. At-Taubah [9]: 60, Kemenag RI)',
      connection:
        'Dalam semesta masyarakat (S), delapan golongan penerima zakat (asnaf) ditetapkan tegas; pihak di luar kriteria asnaf tidak masuk himpunan mustahik (irisannya ∅).',
    },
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
    groupNumber: 2,
    groupTitle: 'Kelompok 2 · Jenis Himpunan',
    shortTitle: '4. Himpunan Bagian (Subset)',
    title: 'Himpunan Bagian, Bagian Sejati & Bukan Bagian',
    notationBadge: 'Notasi: ⊆, ⊂, ⊈',
    learningObjective:
      'Siswa mampu membedakan himpunan bagian (⊆), himpunan bagian sejati (⊂), dan bukan himpunan bagian (⊈), serta memahami sifat khusus himpunan kosong (∅ ⊆ A) dan himpunan itu sendiri (A ⊆ A).',
    conceptLead: 'Himpunan Bagian (Subset)',
    conceptDetail:
      'terjadi ketika setiap anggota himpunan pertama juga merupakan anggota himpunan kedua. Artinya, tidak ada satu pun anggota himpunan pertama yang berada di luar himpunan kedua.',
    mathNotation: 'A ⊆ B   ·   A ⊂ B   ·   B ⊈ A',
    mathReadAs: '“A subset B, A subset sejati B, B bukan subset A”',
    notationBreakdown: [
      {
        symbol: 'A ⊆ B',
        title: 'Himpunan Bagian (Subset)',
        description:
          'Setiap anggota A juga anggota B. Boleh sama persis (A = B) maupun lebih kecil.',
        bgClass: 'bg-[#BAE6FD]',
      },
      {
        symbol: 'A ⊂ B',
        title: 'Himpunan Bagian Sejati (Proper)',
        description:
          'Setiap anggota A ada di B, dan B memiliki minimal satu anggota tambahan yang tidak ada di A (A ≠ B).',
        bgClass: 'bg-[#A3E635]',
      },
      {
        symbol: 'A ⊈ B',
        title: 'Bukan Himpunan Bagian',
        description:
          'Ada minimal satu anggota A yang tidak terdapat di B (cukup temukan 1 anggota penyangkal).',
        bgClass: 'bg-[#FECDD3]',
      },
    ],
    edgeCaseNotes: [
      'Himpunan Kosong (∅ ⊆ A): Himpunan kosong adalah himpunan bagian dari setiap himpunan (dan ∅ ⊂ A jika A tidak kosong), karena tidak ada anggota ∅ yang gagal masuk ke A.',
      'Diri Sendiri (A ⊆ A): Setiap himpunan selalu merupakan himpunan bagian dari dirinya sendiri (A ⊆ A), tetapi bukan himpunan bagian sejati dari dirinya sendiri (A ⊄ A).',
    ],
    exampleIntro:
      'Dalam semesta 5 santri S = {Ahmad, Budi, Citra, Dina, Eka} (n(S) = 5), misalkan A adalah tim Lomba Adzan dan B adalah tim Hadrah:',
    exampleSetA: 'A = {Ahmad, Budi}',
    exampleSetB: 'B = {Ahmad, Budi, Citra}',
    exampleResultTitle: 'A ⊆ B, A ⊂ B, namun B ⊈ A',
    exampleResultDetail:
      'Ahmad dan Budi semuanya tergabung di B sehingga A ⊆ B. Karena Citra berada di B tetapi tidak di A, maka A ⊂ B (sejati) dan sebaliknya B ⊈ A.',
    diagramCaption:
      'Wilayah A saja kosong karena seluruh anggota A berada di dalam B, sementara Citra di B saja (A ⊂ B, S = 5)',
    diagramConfig: {
      highlightOp: 'inter',
      labelA: 'A (Adzan)',
      labelB: 'B (Hadrah)',
      aOnly: [],
      inter: ['Ahmad', 'Budi'],
      bOnly: ['Citra'],
      outside: ['Dina', 'Eka'],
    },
    simulatorLaunch: {
      mode: 'anggota',
      semestaMode: 'manual',
      op: 'inter',
      labelA: 'A (Adzan)',
      labelB: 'B (Hadrah)',
      setA: ['Ahmad', 'Budi'],
      setB: ['Ahmad', 'Budi', 'Citra'],
      setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka'],
      activePresetId: null,
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Dalam kepengurusan rohis atau majelis taklim, seluruh anggota tim inti adzan (A) juga tergabung dalam tim hadrah (B), sehingga A ⊂ B. Meski memiliki peran lebih khusus, mereka tetap menjadi bagian utuh dari keluarga besar santri (S).',
    islamicDalil: {
      reference: 'QS. Ali ‘Imran [3]: 103',
      arabic: 'وَاَعْتَصِمُوْا بِحَبْلِ اللّٰهِ جَمِيْعًا وَّلَا تَفَرَّقُوْا',
      translation:
        '“Dan berpegangteguhlah kamu semuanya pada tali (agama) Allah, dan janganlah kamu bercerai berai.” (QS. Ali ‘Imran [3]: 103, Kemenag RI)',
      connection:
        'Sebagaimana himpunan bagian sejati (A ⊂ B) yang termuat utuh di dalam himpunan induknya, kelompok tugas yang lebih khusus tetap menyatu dalam persatuan yang lebih luas.',
    },
    islamicValueTitle: 'Nilai Keterikatan & Kebersamaan',
    islamicValueDesc:
      'Memahami relasi himpunan bagian mengajarkan bahwa kelompok kecil yang khusus tetap harmonis menjadi bagian dari kesatuan umat yang lebih luas.',
    islamicSource: 'QS. Ali ‘Imran [3]: 103 tentang persatuan; Kurikulum Merdeka Matematika Kelas VII.',
    quickCheck: [
      {
        id: 'm4-subset-q1',
        prompt: '1. Diketahui P = {1, 3} dan Q = {1, 2, 3, 4}. Pernyataan manakah yang benar?',
        options: [
          { value: 'a', label: 'P ⊂ Q' },
          { value: 'b', label: 'Q ⊆ P' },
          { value: 'c', label: 'P ⊈ Q' },
        ],
        correctValue: 'a',
      },
      {
        id: 'm4-subset-q2',
        prompt: '2. Untuk sembarang himpunan A, pernyataan manakah yang selalu benar?',
        options: [
          { value: 'a', label: '∅ ⊆ A dan A ⊆ A' },
          { value: 'b', label: 'A ⊂ ∅' },
          { value: 'c', label: 'A ⊂ A' },
        ],
        correctValue: 'a',
      },
    ],
    quickCheckSuccessFeedback:
      'Tepat sekali! Setiap anggota P ada di Q dengan Q memiliki anggota tambahan (P ⊂ Q), dan sifat dasar subset menjamin ∅ ⊆ A serta A ⊆ A.',
    quickCheckReviewFeedback:
      'Pembahasan: (1) Semua anggota P ({1, 3}) termuat di Q dan Q punya 2 dan 4, maka P ⊂ Q. (2) Himpunan kosong adalah subset setiap himpunan (∅ ⊆ A) dan setiap himpunan adalah subset dirinya sendiri (A ⊆ A), tetapi bukan proper subset dirinya (A ⊄ A).',
  },
  {
    id: 5,
    groupNumber: 3,
    groupTitle: 'Kelompok 3 · Gabungan',
    shortTitle: '5. Gabungan (A ∪ B)',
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
      'Diketahui dua himpunan dalam semesta bilangan asli S = {1, 2, 3, 4, 5, 6, 7, 8} (n(S) = 8):',
    exampleSetA: 'A = {1, 2, 3, 4}',
    exampleSetB: 'B = {3, 4, 5, 6}',
    exampleResultTitle: 'A ∪ B = {1, 2, 3, 4, 5, 6}',
    exampleResultDetail:
      'Banyak anggota: n(A ∪ B) = 6. Angka 3 dan 4 hanya ditulis satu kali, sementara 7 dan 8 berada di luar A dan B.',
    diagramCaption: 'Wilayah tersorot: seluruh area Himpunan A dan Himpunan B (n(A ∪ B) = 6, S = 8)',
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
    islamicDalil: {
      reference: 'QS. Al-Ma’idah [5]: 2',
      arabic: 'وَتَعَاوَنُوْا عَلَى الْبِرِّ وَالتَّقْوٰىۖ وَلَا تَعَاوَنُوْا عَلَى الْاِثْمِ وَالْعُدْوَانِ',
      translation:
        '“Dan tolong-menolonglah kamu dalam (mengerjakan) kebajikan dan takwa, dan jangan tolong-menolong dalam berbuat dosa dan permusuhan.” (QS. Al-Ma’idah [5]: 2, Kemenag RI)',
      connection:
        'Operasi gabungan (A ∪ B) memadukan seluruh anggota dari dua kelompok berbeda ke dalam satu barisan kolaborasi kebaikan tanpa menghitung orang yang sama dua kali.',
    },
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
    id: 6,
    groupNumber: 4,
    groupTitle: 'Kelompok 4 · Irisan',
    shortTitle: '6. Irisan (A ∩ B)',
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
      'Dalam semesta 7 santri kelas VII S = {Ahmad, Budi, Citra, Dina, Eka, Faris, Gani} (n(S) = 7), misalkan A adalah himpunan santri kelas Tilawah dan B adalah himpunan santri kelas Tahfiz:',
    exampleSetA: 'A = {Ahmad, Budi, Citra, Dina}',
    exampleSetB: 'B = {Citra, Dina, Eka, Faris}',
    exampleResultTitle: 'A ∩ B = {Citra, Dina}',
    exampleResultDetail:
      'Banyak anggota: n(A ∩ B) = 2. Hanya Citra dan Dina yang mengikuti Tilawah sekaligus Tahfiz, sedangkan Gani berada di luar A dan B.',
    diagramCaption:
      'Wilayah tersorot: bagian tengah tempat A (Tilawah) dan B (Tahfiz) tumpang tindih (n(A ∩ B) = 2, S = 7)',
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
      semestaMode: 'manual',
      op: 'inter',
      labelA: 'A (Tilawah)',
      labelB: 'B (Tahfiz)',
      setA: ['Ahmad', 'Budi', 'Citra', 'Dina'],
      setB: ['Citra', 'Dina', 'Eka', 'Faris'],
      setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka', 'Faris', 'Gani'],
      activePresetId: 'santri',
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Santri yang mengikuti program Tilawah sekaligus Tahfiz memiliki komitmen ganda dalam menjaga keindahan bacaan dan hafalan Al-Qur’an. Irisan menunjukkan titik temu dua kebaikan yang saling menguatkan.',
    islamicDalil: {
      reference: 'HR. Bukhari no. 5027',
      arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
      translation:
        '“Sebaik-baik orang di antara kalian adalah yang mempelajari Al-Qur’an dan mengajarkannya.” (HR. Bukhari no. 5027, dari ‘Utsman bin ‘Affan r.a.)',
      connection:
        'Kata penghubung “dan” menggambarkan irisan (A ∩ B): keutamaan utama lahir pada titik temu dua himpunan—yakni tekun belajar sekaligus berbagi ilmu.',
    },
    islamicValueTitle: 'Nilai Istiqamah & Sinergi',
    islamicValueDesc:
      'Menemukan irisan berarti mengenali kesamaan tujuan untuk memperkuat kolaborasi dalam kebaikan.',
    islamicSource: 'HR. Bukhari no. 5027 tentang keutamaan mempelajari dan mengajarkan Al-Qur’an.',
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
    id: 7,
    groupNumber: 5,
    groupTitle: 'Kelompok 5 · Selisih & Komplemen',
    shortTitle: '7. Selisih (A − B)',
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
      'Dari semesta 7 santri S = {Ahmad, Budi, Citra, Dina, Eka, Faris, Gani} (n(S) = 7) pada kegiatan Tilawah (A) dan Tahfiz (B):',
    exampleSetA: 'A = {Ahmad, Budi, Citra, Dina}',
    exampleSetB: 'B = {Citra, Dina, Eka, Faris}',
    exampleResultTitle: 'A − B = {Ahmad, Budi}',
    exampleResultDetail:
      'Citra dan Dina tidak masuk dalam A − B karena juga mengikuti Tahfiz (B), sementara Gani berada di luar A dan B. Sebaliknya, B − A = {Eka, Faris}.',
    diagramCaption: 'Wilayah tersorot: bulan sabit kiri (anggota A saja tanpa irisan B, n(A − B) = 2, S = 7)',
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
      semestaMode: 'manual',
      op: 'diffAB',
      labelA: 'A (Tilawah)',
      labelB: 'B (Tahfiz)',
      setA: ['Ahmad', 'Budi', 'Citra', 'Dina'],
      setB: ['Citra', 'Dina', 'Eka', 'Faris'],
      setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka', 'Faris', 'Gani'],
      activePresetId: 'santri',
    },
    islamicTitle: 'Konteks & Nilai Islam',
    islamicStory:
      'Saat pembina madrasah ingin menjadwalkan pelatihan khusus bagi santri yang baru ikut Tilawah dan belum ikut Tahfiz, data yang dicari adalah A − B. Pengelompokan ini membantu pembinaan sesuai kebutuhan masing-masing santri.',
    islamicDalil: {
      reference: 'QS. Al-Baqarah [2]: 286',
      arabic: 'لَا يُكَلِّفُ اللّٰهُ نَفْسًا اِلَّا وُسْعَهَا',
      translation:
        '“Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.” (QS. Al-Baqarah [2]: 286, Kemenag RI)',
      connection:
        'Menentukan selisih (A − B) membantu pembina mengenali santri yang hanya berada di kelompok A agar pembinaan disusun bertahap dan proporsional sesuai kapasitas.',
    },
    islamicValueTitle: 'Nilai Proporsional & Tepat Sasaran',
    islamicValueDesc:
      'Menempatkan program pembinaan sesuai kebutuhan peserta didik mencerminkan sikap bijaksana.',
    islamicSource: 'QS. Al-Baqarah [2]: 286; Kurikulum Merdeka Matematika Kelas VII.',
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
    id: 8,
    groupNumber: 5,
    groupTitle: 'Kelompok 5 · Selisih & Komplemen',
    shortTitle: '8. Komplemen (Aᶜ)',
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
      'Dalam semesta shalat fardhu S = {Subuh, Zuhur, Asar, Magrib, Isya} (n(S) = 5), misalkan A adalah shalat 4 rakaat dan B adalah shalat waktu malam:',
    exampleSetA: 'A = {Zuhur, Asar, Isya}',
    exampleSetB: 'B = {Magrib, Isya}',
    exampleResultTitle: 'Aᶜ = {Subuh, Magrib}',
    exampleResultDetail:
      'Banyak anggota: n(Aᶜ) = 2. Shalat fardhu yang jumlah rakaatnya bukan 4 adalah Subuh (di luar A dan B) dan Magrib (di B saja).',
    diagramCaption: 'Wilayah tersorot: seluruh area S di luar lingkaran A (Aᶜ = {Subuh, Magrib}, S = 5)',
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
    islamicDalil: {
      reference: 'QS. Az-Zariyat [51]: 49',
      arabic: 'وَمِنْ كُلِّ شَيْءٍ خَلَقْنَا زَوْجَيْنِ لَعَلَّكُمْ تَذَكَّرُوْنَ',
      translation:
        '“Segala sesuatu Kami ciptakan berpasang-pasangan agar kamu mengingat (kebesaran Allah).” (QS. Az-Zariyat [51]: 49, Kemenag RI)',
      connection:
        'Dalam semesta S, himpunan A dan komplemennya (Aᶜ) saling melengkapi menjadi pasangan utuh: setiap elemen S pasti termasuk A atau Aᶜ sehingga n(A) + n(Aᶜ) = n(S).',
    },
    islamicValueTitle: 'Nilai Keseimbangan & Wawasan Utuh',
    islamicValueDesc:
      'Memperhatikan apa yang berada di luar himpunan melatih kita untuk tidak mengabaikan bagian lain dari semesta masalah.',
    islamicSource: 'QS. Az-Zariyat [51]: 49; Fiqih Shalat Lima Waktu.',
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
    id: 9,
    groupNumber: 6,
    groupTitle: 'Kelompok 6 · Aplikasi',
    shortTitle: '9. Soal Cerita & Penerapan',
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
    diagramCaption:
      'Setiap wilayah menampilkan banyaknya santri: 16 + 6 + 8 = 30 di dalam A ∪ B, dan 10 di luar (S = 40)',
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
    islamicDalil: {
      reference: 'QS. Ar-Rahman [55]: 9',
      arabic: 'وَاَقِيْمُوا الْوَزْنَ بِالْقِسْطِ وَلَا تُخْسِرُوا الْمِيْزَانَ',
      translation:
        '“Dan tegakkanlah timbangan itu dengan adil dan janganlah kamu mengurangi neraca itu.” (QS. Ar-Rahman [55]: 9, Kemenag RI)',
      connection:
        'Rumus inklusi-eksklusi n(A ∪ B) = n(A) + n(B) − n(A ∩ B) menjaga neraca perhitungan tetap tepat: tidak ada anggota yang dihitung ganda maupun terlewat.',
    },
    islamicValueTitle: 'Nilai Akuntabilitas & Kejujuran',
    islamicValueDesc:
      'Menghitung kardinalitas secara cermat menjaga agar amanah umat tercatat tepat tanpa selisih.',
    islamicSource: 'QS. Ar-Rahman [55]: 9 tentang ketepatan neraca; Kurikulum Merdeka Matematika Kelas VII.',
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

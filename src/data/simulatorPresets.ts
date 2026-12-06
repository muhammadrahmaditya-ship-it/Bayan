import type { SetOperation, SimulatorConfig, SimulatorPreset } from '../types/bayanset';

export const OPERATION_META: Record<
  SetOperation,
  { name: string; shortName: string; symbol: string; desc: string }
> = {
  union: {
    name: 'Gabungan',
    shortName: 'Gabungan',
    symbol: 'A ∪ B',
    desc: 'Menyorot seluruh wilayah A dan B: anggota yang ada di A, di B, atau di keduanya.',
  },
  inter: {
    name: 'Irisan',
    shortName: 'Irisan',
    symbol: 'A ∩ B',
    desc: 'Menyorot wilayah irisan tengah: anggota yang terdapat di Himpunan A dan Himpunan B sekaligus.',
  },
  diffAB: {
    name: 'Selisih A − B',
    shortName: 'Selisih',
    symbol: 'A − B',
    desc: 'Menyorot wilayah A saja: anggota Himpunan A yang tidak termasuk dalam Himpunan B.',
  },
  diffBA: {
    name: 'Selisih B − A',
    shortName: 'Selisih',
    symbol: 'B − A',
    desc: 'Menyorot wilayah B saja: anggota Himpunan B yang tidak termasuk dalam Himpunan A.',
  },
  diffCA: {
    name: 'Hanya C',
    shortName: 'Hanya C',
    symbol: 'C − (A ∪ B)',
    desc: 'Menyorot wilayah C saja: anggota Himpunan C yang tidak termasuk dalam A maupun B.',
  },
  compA: {
    name: 'Komplemen A',
    shortName: 'Komplemen A',
    symbol: 'Aᶜ',
    desc: 'Menyorot wilayah S di luar A: anggota Himpunan Semesta S yang bukan anggota A.',
  },
  compB: {
    name: 'Komplemen B',
    shortName: 'Komplemen B',
    symbol: 'Bᶜ',
    desc: 'Menyorot wilayah S di luar B: anggota Himpunan Semesta S yang bukan anggota B.',
  },
  compC: {
    name: 'Komplemen C',
    shortName: 'Komplemen C',
    symbol: 'Cᶜ',
    desc: 'Menyorot wilayah S di luar C: anggota Himpunan Semesta S yang bukan anggota C.',
  },
};

export function getOperationMetaForSetCount(
  op: SetOperation,
  setCount: 2 | 3
): { name: string; shortName: string; symbol: string; desc: string } {
  if (setCount === 2) {
    return OPERATION_META[op];
  }

  switch (op) {
    case 'union':
      return {
        name: 'Gabungan',
        shortName: 'Gabungan',
        symbol: 'A ∪ B ∪ C',
        desc: 'Menyorot seluruh wilayah A, B, dan C: anggota yang berada pada minimal satu dari ketiga himpunan.',
      };
    case 'inter':
      return {
        name: 'Irisan',
        shortName: 'Irisan',
        symbol: 'A ∩ B ∩ C',
        desc: 'Menyorot wilayah irisan tengah: anggota yang sekaligus berada di Himpunan A, B, dan C.',
      };
    case 'diffAB':
      return {
        name: 'Hanya A',
        shortName: 'Hanya A',
        symbol: 'A − (B ∪ C)',
        desc: 'Menyorot anggota Himpunan A saja yang tidak termasuk dalam Himpunan B maupun C.',
      };
    case 'diffBA':
      return {
        name: 'Hanya B',
        shortName: 'Hanya B',
        symbol: 'B − (A ∪ C)',
        desc: 'Menyorot anggota Himpunan B saja yang tidak termasuk dalam Himpunan A maupun C.',
      };
    case 'diffCA':
      return {
        name: 'Hanya C',
        shortName: 'Hanya C',
        symbol: 'C − (A ∪ B)',
        desc: 'Menyorot anggota Himpunan C saja yang tidak termasuk dalam Himpunan A maupun B.',
      };
    case 'compA':
      return OPERATION_META.compA;
    case 'compB':
      return OPERATION_META.compB;
    case 'compC':
      return OPERATION_META.compC;
  }
}

export const SIMULATOR_PRESETS: SimulatorPreset[] = [
  {
    id: 'santri',
    chipLabel: 'Preset 1: Kegiatan Santri',
    title: 'Kegiatan Santri Tilawah & Tahfiz',
    setCount: 2,
    mode: 'anggota',
    semestaMode: 'auto',
    op: null,
    labelA: 'A (Tilawah)',
    labelB: 'B (Tahfiz)',
    labelC: 'C (Hadrah)',
    setA: ['Ahmad', 'Budi', 'Citra', 'Dina'],
    setB: ['Citra', 'Dina', 'Eka', 'Faris'],
    setC: ['Budi', 'Dina', 'Gani'],
    setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka', 'Faris', 'Gani'],
    cardNs: 20,
    cardNa: 10,
    cardNb: 10,
    cardNc: 6,
    cardNab: 4,
    cardNac: 2,
    cardNbc: 2,
    cardNabc: 1,
  },
  {
    id: 'shalat',
    chipLabel: 'Preset 2: Karakteristik Shalat Fardhu',
    title: 'Karakteristik Shalat Fardhu',
    setCount: 2,
    mode: 'anggota',
    semestaMode: 'manual',
    op: null,
    labelA: 'A (4 Rakaat)',
    labelB: 'B (Siang Hari)',
    labelC: 'C (Berjamaah)',
    setA: ['Zuhur', 'Asar', 'Isya'],
    setB: ['Zuhur', 'Asar'],
    setC: ['Subuh', 'Magrib', 'Isya'],
    setS: ['Subuh', 'Zuhur', 'Asar', 'Magrib', 'Isya'],
    cardNs: 5,
    cardNa: 3,
    cardNb: 2,
    cardNc: 3,
    cardNab: 2,
    cardNac: 1,
    cardNbc: 0,
    cardNabc: 0,
  },
  {
    id: 'zakat',
    chipLabel: 'Preset 3: Ilustrasi Zakat Fitrah',
    title: 'Ilustrasi Zakat Fitrah',
    setCount: 2,
    mode: 'kardinalitas',
    semestaMode: 'manual',
    op: null,
    labelA: 'A (Muzakki)',
    labelB: 'B (Mustahik)',
    labelC: 'C (Amil)',
    setA: ['Warga Mampu'],
    setB: ['Warga Penerima'],
    setC: ['Panitia Zakat'],
    setS: ['Warga Mampu', 'Warga Penerima', 'Panitia Zakat'],
    cardNs: 40,
    cardNa: 22,
    cardNb: 14,
    cardNc: 4,
    cardNab: 0,
    cardNac: 2,
    cardNbc: 0,
    cardNabc: 0,
  },
];

export const DEFAULT_SIMULATOR_CONFIG: SimulatorConfig = {
  setCount: 2,
  mode: 'anggota',
  semestaMode: 'auto',
  op: null,
  setA: ['Ahmad', 'Budi', 'Citra', 'Dina'],
  setB: ['Citra', 'Dina', 'Eka', 'Faris'],
  setC: ['Budi', 'Dina', 'Gani'],
  setS: ['Ahmad', 'Budi', 'Citra', 'Dina', 'Eka', 'Faris', 'Gani'],
  labelA: 'A (Tilawah)',
  labelB: 'B (Tahfiz)',
  labelC: 'C (Hadrah)',
  cardNs: 40,
  cardNa: 22,
  cardNb: 14,
  cardNc: 10,
  cardNab: 6,
  cardNac: 3,
  cardNbc: 2,
  cardNabc: 1,
  activePresetId: 'santri',
};

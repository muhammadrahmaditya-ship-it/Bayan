import { useState, type KeyboardEvent } from 'react';
import { VennDiagramSvg } from '../components/VennDiagramSvg';
import { DEFAULT_SIMULATOR_CONFIG, OPERATION_META, SIMULATOR_PRESETS } from '../data/simulatorPresets';
import type { SetOperation, SimulatorConfig, SimulatorPreset } from '../types/bayanset';

interface SimulatorPageProps {
  config: SimulatorConfig;
  onChangeConfig: (next: SimulatorConfig) => void;
}

const OPERATIONS: SetOperation[] = ['union', 'inter', 'diffAB', 'diffBA', 'compA', 'compB'];

function unique(arr: string[]): string[] {
  return Array.from(new Set(arr));
}

export function SimulatorPage({ config, onChangeConfig }: SimulatorPageProps) {
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');
  const [inputS, setInputS] = useState('');
  const [limitNotice, setLimitNotice] = useState('');
  const [guessOpen, setGuessOpen] = useState(false);
  const [guessInput, setGuessInput] = useState('');
  const [guessFeedback, setGuessFeedback] = useState<{ tone: 'success' | 'info' | 'error'; text: string } | null>(
    null
  );

  const effS = config.semestaMode === 'auto' ? unique([...config.setA, ...config.setB]) : config.setS;
  const aOnly = config.setA.filter((x) => !config.setB.includes(x));
  const bOnly = config.setB.filter((x) => !config.setA.includes(x));
  const inter = config.setA.filter((x) => config.setB.includes(x));
  const outside = effS.filter((x) => !config.setA.includes(x) && !config.setB.includes(x));

  const missingFromManualS =
    config.mode === 'anggota' && config.semestaMode === 'manual'
      ? unique([...config.setA, ...config.setB]).filter((x) => !effS.includes(x))
      : [];

  const cardInter = Math.max(0, config.cardNab);
  const cardAOnly = Math.max(0, config.cardNa - config.cardNab);
  const cardBOnly = Math.max(0, config.cardNb - config.cardNab);
  const cardUnion = config.cardNa + config.cardNb - config.cardNab;
  const cardOutside = Math.max(0, config.cardNs - cardUnion);

  let cardinalityError = '';
  if (config.mode === 'kardinalitas') {
    if (config.cardNab > config.cardNa || config.cardNab > config.cardNb) {
      cardinalityError = 'Nilai n(A ∩ B) tidak boleh melebihi n(A) maupun n(B).';
    } else if (cardUnion > config.cardNs) {
      cardinalityError = `Nilai gabungan n(A ∪ B) = ${cardUnion} melebihi jumlah semesta n(S) = ${config.cardNs}.`;
    }
  }

  const validationMessage =
    limitNotice ||
    (missingFromManualS.length > 0
      ? `Anggota '${missingFromManualS[0]}' belum tercantum dalam Himpunan Semesta. Tambahkan ke S atau ubah mode semesta menjadi Otomatis.`
      : '') ||
    cardinalityError;

  const opMeta = OPERATION_META[config.op];

  let resArr: string[] = [];
  if (config.op === 'union') resArr = unique([...config.setA, ...config.setB]);
  if (config.op === 'inter') resArr = inter;
  if (config.op === 'diffAB') resArr = aOnly;
  if (config.op === 'diffBA') resArr = bOnly;
  if (config.op === 'compA') resArr = effS.filter((x) => !config.setA.includes(x));
  if (config.op === 'compB') resArr = effS.filter((x) => !config.setB.includes(x));

  let cardResult = 0;
  if (config.op === 'union') cardResult = cardUnion;
  if (config.op === 'inter') cardResult = cardInter;
  if (config.op === 'diffAB') cardResult = cardAOnly;
  if (config.op === 'diffBA') cardResult = cardBOnly;
  if (config.op === 'compA') cardResult = Math.max(0, config.cardNs - config.cardNa);
  if (config.op === 'compB') cardResult = Math.max(0, config.cardNs - config.cardNb);

  const addMembers = (target: 'A' | 'B' | 'S') => {
    const rawText = target === 'A' ? inputA : target === 'B' ? inputB : inputS;
    const clearFn = target === 'A' ? setInputA : target === 'B' ? setInputB : setInputS;
    const maxLen = target === 'S' ? 16 : 8;
    const key = target === 'A' ? 'setA' : target === 'B' ? 'setB' : 'setS';

    const parsed = rawText
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (parsed.length === 0) return;

    const currentArr = [...config[key]];
    let hitLimit = false;
    for (const val of parsed) {
      if (!currentArr.includes(val)) {
        if (currentArr.length < maxLen) {
          currentArr.push(val);
        } else {
          hitLimit = true;
        }
      }
    }

    setLimitNotice(
      hitLimit ? `Batas maksimal Himpunan ${target} adalah ${maxLen} anggota agar diagram tetap terbaca jelas.` : ''
    );
    clearFn('');
    onChangeConfig({
      ...config,
      [key]: currentArr,
      activePresetId: null,
    });
  };

  const handleKeyDownAdd = (e: KeyboardEvent<HTMLInputElement>, target: 'A' | 'B' | 'S') => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addMembers(target);
    }
  };

  const removeMember = (target: 'A' | 'B' | 'S', item: string) => {
    setLimitNotice('');
    const key = target === 'A' ? 'setA' : target === 'B' ? 'setB' : 'setS';
    onChangeConfig({
      ...config,
      [key]: config[key].filter((x) => x !== item),
      activePresetId: null,
    });
  };

  const applyPreset = (preset: SimulatorPreset) => {
    setLimitNotice('');
    setGuessFeedback(null);
    onChangeConfig({
      mode: preset.mode,
      semestaMode: preset.semestaMode,
      op: preset.op,
      setA: [...preset.setA],
      setB: [...preset.setB],
      setS: [...preset.setS],
      labelA: preset.labelA,
      labelB: preset.labelB,
      cardNs: preset.cardNs,
      cardNa: preset.cardNa,
      cardNb: preset.cardNb,
      cardNab: preset.cardNab,
      activePresetId: preset.id,
    });
  };

  const handleReset = () => {
    setLimitNotice('');
    setInputA('');
    setInputB('');
    setInputS('');
    setGuessInput('');
    setGuessFeedback(null);
    onChangeConfig({
      ...DEFAULT_SIMULATOR_CONFIG,
      setA: [...DEFAULT_SIMULATOR_CONFIG.setA],
      setB: [...DEFAULT_SIMULATOR_CONFIG.setB],
      setS: [...DEFAULT_SIMULATOR_CONFIG.setS],
    });
  };

  const handleCheckGuess = () => {
    const trimmed = guessInput.trim();
    if (!trimmed) {
      setGuessFeedback({
        tone: 'error',
        text:
          config.mode === 'anggota'
            ? 'Masukkan prediksi anggota terlebih dahulu (pisahkan dengan koma, atau ketik "-" jika kosong).'
            : 'Masukkan prediksi angka kardinalitas terlebih dahulu.',
      });
      return;
    }

    if (config.mode === 'kardinalitas') {
      const parsedNum = Number(trimmed);
      if (Number.isNaN(parsedNum)) {
        setGuessFeedback({ tone: 'error', text: 'Pada Mode Kardinalitas, masukkan angka bulat yang valid.' });
        return;
      }
      if (parsedNum === cardResult) {
        setGuessFeedback({
          tone: 'success',
          text: `Tepat sekali! Prediksi Anda (${parsedNum}) sesuai dengan nilai n(${opMeta.symbol}) = ${cardResult}.`,
        });
      } else {
        setGuessFeedback({
          tone: 'info',
          text: `Prediksi Anda ${parsedNum}, sedangkan hasil operasi ${opMeta.symbol} adalah ${cardResult}. Perhatikan wilayah arsiran pada diagram!`,
        });
      }
      return;
    }

    const guessedTokens =
      trimmed === '-' || trimmed === '∅' || trimmed === '{}'
        ? []
        : unique(
            trimmed
              .split(/[,\n]+/)
              .map((s) => s.trim())
              .filter(Boolean)
          );

    const normalize = (arr: string[]) => arr.map((s) => s.toLowerCase()).sort();
    const normGuess = normalize(guessedTokens);
    const normActual = normalize(resArr);

    const exactMatch =
      normGuess.length === normActual.length && normGuess.every((v, i) => v === normActual[i]);

    if (exactMatch) {
      setGuessFeedback({
        tone: 'success',
        text: `Tepat sekali! Prediksi Anda cocok dengan hasil ${opMeta.symbol} = {${resArr.join(', ')}}.`,
      });
    } else {
      setGuessFeedback({
        tone: 'info',
        text: `Tebakan Anda belum persis sama. Bandingkan dengan Hasil Operasi: ${opMeta.symbol} = {${resArr.join(', ')}}.`,
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Page Header + Reset Simulator */}
      <div className="bg-white border-b-[3px] border-black">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl py-lg flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <h1 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
              Simulator Diagram Venn
            </h1>
            <p className="font-body text-body-md text-black/80">
              Eksplorasi hubungan dua himpunan (A dan B) dalam semesta S secara interaktif.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-xs min-h-[44px] px-xl py-sm rounded-md bg-[#FECDD3] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              restart_alt
            </span>
            <span>Reset Simulator</span>
          </button>
        </div>
      </div>

      <main id="simulator" className="flex-1 py-xl md:py-2xl nb-grid-bg">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl flex flex-col gap-xl">
          {/* 2. Baris Kontrol Atas */}
          <section
            aria-label="Kontrol mode dan preset"
            className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg md:p-xl flex flex-col lg:flex-row lg:items-center justify-between gap-lg"
          >
            {/* Segmented Control 1: Mode Representasi */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-sm">
              <span className="font-label font-extrabold text-label-md text-black whitespace-nowrap">
                Mode Representasi:
              </span>
              <div
                role="group"
                aria-label="Pilih mode representasi"
                className="inline-flex p-xs rounded-md bg-[#FFF9E6] border-[2.5px] border-black gap-xs"
              >
                <button
                  type="button"
                  aria-pressed={config.mode === 'anggota'}
                  onClick={() => {
                    setGuessFeedback(null);
                    onChangeConfig({ ...config, mode: 'anggota' });
                  }}
                  className={`min-h-[40px] px-lg py-xs rounded-sm border-2 font-headline font-extrabold text-label-lg whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                    config.mode === 'anggota'
                      ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                      : 'bg-transparent border-transparent text-black hover:bg-white'
                  }`}
                >
                  Mode Anggota
                </button>
                <button
                  type="button"
                  aria-pressed={config.mode === 'kardinalitas'}
                  onClick={() => {
                    setGuessFeedback(null);
                    onChangeConfig({ ...config, mode: 'kardinalitas' });
                  }}
                  className={`min-h-[40px] px-lg py-xs rounded-sm border-2 font-headline font-extrabold text-label-lg whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                    config.mode === 'kardinalitas'
                      ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                      : 'bg-transparent border-transparent text-black hover:bg-white'
                  }`}
                >
                  Mode Kardinalitas
                </button>
              </div>
            </div>

            {/* Preset Selector */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-sm">
              <span className="font-label font-extrabold text-label-md text-black whitespace-nowrap">
                Skenario Cepat:
              </span>
              <div className="flex flex-wrap gap-xs">
                {SIMULATOR_PRESETS.map((preset) => {
                  const active = config.activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`inline-flex items-center min-h-[40px] px-md py-xs rounded-full border-[2.5px] border-black font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                        active
                          ? 'bg-[#A3E635] text-black shadow-[3px_3px_0px_#000]'
                          : 'bg-white text-black hover:bg-[#BAE6FD] shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                      }`}
                    >
                      {preset.chipLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Workspace Utama (2 Kolom Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            {/* KOLOM KIRI: Panel Input Himpunan */}
            <section aria-label="Panel input himpunan" className="lg:col-span-5 flex flex-col gap-lg">
              {config.mode === 'anggota' ? (
                <div className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-xl">
                  <div className="flex items-center justify-between gap-sm">
                    <h2 className="font-headline font-black text-headline-md text-black">Input Himpunan</h2>
                    <span className="px-sm py-0.5 rounded-full bg-[#FFEE32] border-2 border-black font-label font-bold text-label-md text-black">
                      Maks. 8 anggota/himpunan
                    </span>
                  </div>

                  {/* Segmented Control Mode Semesta */}
                  <div className="flex flex-col gap-xs">
                    <span className="font-headline font-extrabold text-label-md text-black">
                      Mode Himpunan Semesta (S)
                    </span>
                    <div
                      role="group"
                      aria-label="Mode himpunan semesta"
                      className="grid grid-cols-2 p-xs rounded-md bg-[#FFF9E6] border-[2.5px] border-black gap-xs"
                    >
                      <button
                        type="button"
                        aria-pressed={config.semestaMode === 'auto'}
                        onClick={() => {
                          setLimitNotice('');
                          onChangeConfig({ ...config, semestaMode: 'auto' });
                        }}
                        className={`min-h-[40px] px-sm py-xs rounded-sm border-2 font-headline font-extrabold text-label-md text-center transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                          config.semestaMode === 'auto'
                            ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                            : 'border-transparent text-black hover:bg-white'
                        }`}
                      >
                        Semesta Otomatis (S = A ∪ B)
                      </button>
                      <button
                        type="button"
                        aria-pressed={config.semestaMode === 'manual'}
                        onClick={() => {
                          setLimitNotice('');
                          onChangeConfig({
                            ...config,
                            semestaMode: 'manual',
                            setS: config.setS.length > 0 ? config.setS : unique([...config.setA, ...config.setB]),
                          });
                        }}
                        className={`min-h-[40px] px-sm py-xs rounded-sm border-2 font-headline font-extrabold text-label-md text-center transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                          config.semestaMode === 'manual'
                            ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                            : 'border-transparent text-black hover:bg-white'
                        }`}
                      >
                        Semesta Manual
                      </button>
                    </div>
                  </div>

                  {/* Input Himpunan Semesta (S) */}
                  <div className="flex flex-col gap-sm p-lg rounded-lg bg-[#FFFDF5] border-[2.5px] border-black shadow-[4px_4px_0px_#000]">
                    <div className="flex items-center justify-between gap-sm">
                      <label htmlFor="input-s" className="font-headline font-black text-title-md text-black">
                        Himpunan Semesta (S)
                      </label>
                      <span className="font-math font-bold text-label-md text-black tabular-nums">
                        {effS.length}/16
                      </span>
                    </div>
                    <div className="flex gap-sm">
                      <input
                        id="input-s"
                        type="text"
                        disabled={config.semestaMode === 'auto'}
                        value={inputS}
                        onChange={(e) => setInputS(e.target.value)}
                        onKeyDown={(e) => handleKeyDownAdd(e, 'S')}
                        placeholder={
                          config.semestaMode === 'auto' ? 'Otomatis mengikuti A ∪ B' : 'Tambah anggota S'
                        }
                        className={`flex-1 min-h-[44px] px-md py-sm rounded-md border-[2.5px] border-black text-body-md font-medium ${
                          config.semestaMode === 'auto'
                            ? 'bg-black/5 text-black/50 cursor-not-allowed'
                            : 'bg-white text-black focus:bg-[#FFF9E6] focus:outline-none'
                        }`}
                      />
                      <button
                        type="button"
                        disabled={config.semestaMode === 'auto'}
                        onClick={() => addMembers('S')}
                        className={`min-h-[44px] px-lg py-sm rounded-md border-[2.5px] border-black font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ${
                          config.semestaMode === 'auto'
                            ? 'bg-black/10 text-black/40 cursor-not-allowed'
                            : 'bg-[#A3E635] text-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                        }`}
                      >
                        Tambah
                      </button>
                    </div>
                    <p className="font-label font-semibold text-label-sm text-black/75">
                      {config.semestaMode === 'auto'
                        ? 'Semesta otomatis berisi seluruh anggota A dan B (maksimal 16 anggota).'
                        : 'Tambahkan anggota S termasuk elemen di luar A dan B (maksimal 16 anggota).'}
                    </p>
                    <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan Semesta">
                      {effS.map((item) => (
                        <span
                          key={`s-${item}`}
                          className="inline-flex items-center min-h-[30px] gap-xs px-md py-xs rounded-full bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000]"
                        >
                          <span className="text-label-md font-body font-bold">{item}</span>
                          {config.semestaMode === 'manual' && (
                            <button
                              type="button"
                              aria-label={`Hapus ${item} dari S`}
                              onClick={() => removeMember('S', item)}
                              className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#FECDD3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                            >
                              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                close
                              </span>
                            </button>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Input Himpunan A */}
                  <div className="flex flex-col gap-sm p-lg rounded-lg bg-[#BAE6FD] border-[2.5px] border-black shadow-[4px_4px_0px_#000]">
                    <div className="flex items-center justify-between gap-sm">
                      <label htmlFor="input-a" className="font-headline font-black text-title-md text-black">
                        {config.labelA}
                      </label>
                      <span className="font-math font-bold text-label-md text-black tabular-nums">
                        {config.setA.length}/8
                      </span>
                    </div>
                    <div className="flex gap-sm">
                      <input
                        id="input-a"
                        type="text"
                        value={inputA}
                        onChange={(e) => setInputA(e.target.value)}
                        onKeyDown={(e) => handleKeyDownAdd(e, 'A')}
                        placeholder="Contoh: Ahmad, Budi"
                        className="flex-1 min-h-[44px] px-md py-sm rounded-md bg-white text-black border-[2.5px] border-black placeholder:text-black/45 text-body-md font-medium focus:bg-[#FFFDF5] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => addMembers('A')}
                        className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        Tambah
                      </button>
                    </div>
                    <span className="font-label font-semibold text-label-sm text-black">
                      Pisahkan beberapa anggota dengan koma atau baris baru (maks. 8 anggota).
                    </span>
                    <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan A">
                      {config.setA.map((item) => (
                        <span
                          key={`a-${item}`}
                          className="inline-flex items-center min-h-[30px] gap-xs pl-md pr-xs py-xs rounded-full bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000]"
                        >
                          <span className="text-label-md font-body font-bold">{item}</span>
                          <button
                            type="button"
                            aria-label={`Hapus ${item} dari A`}
                            onClick={() => removeMember('A', item)}
                            className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#FECDD3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                          >
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Input Himpunan B */}
                  <div className="flex flex-col gap-sm p-lg rounded-lg bg-[#FEF08A] border-[2.5px] border-black shadow-[4px_4px_0px_#000]">
                    <div className="flex items-center justify-between gap-sm">
                      <label htmlFor="input-b" className="font-headline font-black text-title-md text-black">
                        {config.labelB}
                      </label>
                      <span className="font-math font-bold text-label-md text-black tabular-nums">
                        {config.setB.length}/8
                      </span>
                    </div>
                    <div className="flex gap-sm">
                      <input
                        id="input-b"
                        type="text"
                        value={inputB}
                        onChange={(e) => setInputB(e.target.value)}
                        onKeyDown={(e) => handleKeyDownAdd(e, 'B')}
                        placeholder="Contoh: Citra, Eka"
                        className="flex-1 min-h-[44px] px-md py-sm rounded-md bg-white text-black border-[2.5px] border-black placeholder:text-black/45 text-body-md font-medium focus:bg-[#FFFDF5] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => addMembers('B')}
                        className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-[#F472B6] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        Tambah
                      </button>
                    </div>
                    <span className="font-label font-semibold text-label-sm text-black">
                      Anggota yang sama di A dan B otomatis masuk ke wilayah irisan.
                    </span>
                    <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan B">
                      {config.setB.map((item) => (
                        <span
                          key={`b-${item}`}
                          className="inline-flex items-center min-h-[30px] gap-xs pl-md pr-xs py-xs rounded-full bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000]"
                        >
                          <span className="text-label-md font-body font-bold">{item}</span>
                          <button
                            type="button"
                            aria-label={`Hapus ${item} dari B`}
                            onClick={() => removeMember('B', item)}
                            className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#FECDD3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                          >
                            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                              close
                            </span>
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Area Alert Validasi */}
                  {validationMessage && (
                    <div
                      role="alert"
                      className="p-md rounded-lg bg-[#FECDD3] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-sm"
                    >
                      <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                        error
                      </span>
                      <p className="font-body font-bold text-body-md text-black text-pretty">
                        {validationMessage}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                /* Panel Mode Kardinalitas */
                <div className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-lg">
                  <div className="flex items-center justify-between gap-sm">
                    <h2 className="font-headline font-black text-headline-md text-black">Input Kardinalitas</h2>
                    <span className="px-sm py-0.5 rounded-full bg-[#FFEE32] border-2 border-black font-label font-bold text-label-md text-black">
                      Hanya nilai jumlah
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-md">
                    <label className="flex flex-col gap-xs">
                      <span className="font-math font-bold text-label-md text-black">n(S)</span>
                      <input
                        type="number"
                        min={0}
                        value={config.cardNs}
                        onChange={(e) =>
                          onChangeConfig({ ...config, cardNs: Math.max(0, parseInt(e.target.value || '0', 10)) })
                        }
                        className="min-h-[44px] px-md py-sm rounded-md bg-white border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:bg-[#FFF9E6] focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-xs">
                      <span className="font-math font-bold text-label-md text-black">n(A)</span>
                      <input
                        type="number"
                        min={0}
                        value={config.cardNa}
                        onChange={(e) =>
                          onChangeConfig({ ...config, cardNa: Math.max(0, parseInt(e.target.value || '0', 10)) })
                        }
                        className="min-h-[44px] px-md py-sm rounded-md bg-[#BAE6FD] border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-xs">
                      <span className="font-math font-bold text-label-md text-black">n(B)</span>
                      <input
                        type="number"
                        min={0}
                        value={config.cardNb}
                        onChange={(e) =>
                          onChangeConfig({ ...config, cardNb: Math.max(0, parseInt(e.target.value || '0', 10)) })
                        }
                        className="min-h-[44px] px-md py-sm rounded-md bg-[#FEF08A] border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-xs">
                      <span className="font-math font-bold text-label-md text-black">n(A ∩ B)</span>
                      <input
                        type="number"
                        min={0}
                        value={config.cardNab}
                        onChange={(e) =>
                          onChangeConfig({ ...config, cardNab: Math.max(0, parseInt(e.target.value || '0', 10)) })
                        }
                        className="min-h-[44px] px-md py-sm rounded-md bg-[#F472B6]/40 border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                      />
                    </label>
                  </div>
                  <p className="font-body text-body-md text-black/80">
                    Mode Kardinalitas menampilkan jumlah elemen di setiap wilayah tanpa nama anggota fiktif.
                  </p>
                  {validationMessage && (
                    <div
                      role="alert"
                      className="p-md rounded-lg bg-[#FECDD3] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-sm"
                    >
                      <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                        error
                      </span>
                      <p className="font-body font-bold text-body-md text-black text-pretty">
                        {validationMessage}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* KOLOM KANAN: Visualisasi, Operasi, Hasil, Status & Prediksi */}
            <section aria-label="Visualisasi diagram dan hasil operasi" className="lg:col-span-7 flex flex-col gap-lg">
              {/* Panel Pilihan Operasi (6 Pill Buttons) */}
              <div className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg flex flex-col gap-md">
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <h2 className="font-headline font-black text-title-lg text-black">Pilih Operasi Himpunan</h2>
                  <span className="px-md py-xs rounded-full bg-[#FFEE32] border-2 border-black font-label font-extrabold text-label-md text-black">
                    Aktif: {opMeta.name} ({opMeta.symbol})
                  </span>
                </div>
                <div role="radiogroup" aria-label="Pilihan operasi himpunan" className="grid grid-cols-2 sm:grid-cols-3 gap-sm">
                  {OPERATIONS.map((op) => {
                    const meta = OPERATION_META[op];
                    const active = config.op === op;
                    return (
                      <button
                        key={op}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => {
                          setGuessFeedback(null);
                          onChangeConfig({ ...config, op });
                        }}
                        className={`min-h-[44px] px-md py-sm rounded-md border-[2.5px] border-black font-headline font-extrabold text-left flex items-center justify-between gap-xs transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                          active
                            ? 'bg-[#FFEE32] text-black shadow-[3px_3px_0px_#000] -translate-x-[1px] -translate-y-[1px]'
                            : 'bg-white text-black hover:bg-[#BAE6FD] shadow-[2px_2px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none'
                        }`}
                      >
                        <span className="text-label-md">{meta.shortName}</span>
                        <span className="font-math font-bold text-math-md">{meta.symbol}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Area Diagram Venn SVG */}
              <div className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg md:p-xl flex flex-col gap-md">
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <h2 className="font-headline font-black text-title-md text-black">Visualisasi Diagram Venn</h2>
                  <div className="flex items-center gap-md text-label-md font-label font-extrabold text-black">
                    <span className="inline-flex items-center gap-xs">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#60A5FA] border-2 border-black inline-block" /> A
                    </span>
                    <span className="inline-flex items-center gap-xs">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#FFEE32] border-2 border-black inline-block" /> B
                    </span>
                    <span className="inline-flex items-center gap-xs">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#F472B6] border-2 border-black inline-block" /> A ∩ B
                    </span>
                  </div>
                </div>

                <div className="bg-[#FFFDF5] border-[2.5px] border-black rounded-lg p-sm md:p-md">
                  <VennDiagramSvg
                    highlightOp={config.op}
                    labelA={config.labelA}
                    labelB={config.labelB}
                    aOnlyLines={config.mode === 'anggota' ? aOnly : [String(cardAOnly)]}
                    interLines={config.mode === 'anggota' ? inter : [String(cardInter)]}
                    bOnlyLines={config.mode === 'anggota' ? bOnly : [String(cardBOnly)]}
                    outsideText={
                      config.mode === 'anggota'
                        ? outside.length > 0
                          ? `Di luar A & B: ${outside.join(', ')}`
                          : undefined
                        : `Di luar A & B: ${cardOutside}`
                    }
                  />
                </div>
              </div>

              {/* Panel Hasil Operasi */}
              <article className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md">
                <header className="flex flex-wrap items-center justify-between gap-sm">
                  <h2 className="font-headline font-black text-title-lg text-black">Hasil Operasi</h2>
                  <span className="px-md py-xs rounded-full bg-[#A3E635] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-math font-bold text-math-md tabular-nums">
                    {config.mode === 'anggota'
                      ? `n(${opMeta.symbol}) = ${resArr.length}`
                      : `Kardinalitas: ${cardResult}`}
                  </span>
                </header>
                <div className="p-lg rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-xs">
                  <p className="font-math font-bold text-math-lg text-black tabular-nums">
                    {config.mode === 'anggota'
                      ? resArr.length > 0
                        ? `${opMeta.symbol} = {${resArr.join(', ')}}`
                        : `${opMeta.symbol} = ∅`
                      : `n(${opMeta.symbol}) = ${cardResult}`}
                  </p>
                  <p className="font-body font-medium text-body-md text-black text-pretty">{opMeta.desc}</p>
                </div>
              </article>

              {/* Panel Penjelasan Status Keanggotaan */}
              <section className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md">
                <h2 className="font-headline font-black text-title-lg text-black">
                  {config.mode === 'anggota'
                    ? 'Status Keanggotaan Semesta (S)'
                    : 'Ringkasan Kardinalitas Wilayah Semesta (S)'}
                </h2>
                <div className="overflow-x-auto border-2 border-black rounded-lg">
                  {config.mode === 'anggota' ? (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FFEE32] border-b-2 border-black text-black">
                          <th className="py-sm px-md font-headline font-black text-label-md">Anggota</th>
                          <th className="py-sm px-md font-headline font-black text-label-md">Posisi Wilayah</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y-2 divide-black">
                        {effS.length === 0 ? (
                          <tr>
                            <td colSpan={2} className="py-md px-md font-body text-body-md text-black/75">
                              Belum ada anggota pada Himpunan Semesta.
                            </td>
                          </tr>
                        ) : (
                          effS.map((member) => {
                            const inA = config.setA.includes(member);
                            const inB = config.setB.includes(member);
                            let pos = 'Di luar A dan B';
                            if (inA && inB) pos = 'Anggota A dan B (Irisan)';
                            else if (inA) pos = 'Anggota A saja';
                            else if (inB) pos = 'Anggota B saja';

                            return (
                              <tr key={`row-${member}`} className="bg-white">
                                <td className="py-sm px-md font-body text-body-md text-black font-bold">
                                  {member}
                                </td>
                                <td className="py-sm px-md font-body font-medium text-body-md text-black/85">{pos}</td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  ) : (
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#FFEE32] border-b-2 border-black text-black">
                          <th className="py-sm px-md font-headline font-black text-label-md">Wilayah Diagram</th>
                          <th className="py-sm px-md font-headline font-black text-label-md text-right">Jumlah</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y-2 divide-black">
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            Anggota A saja (A − B)
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {cardAOnly}
                          </td>
                        </tr>
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            Irisan A dan B (A ∩ B)
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {cardInter}
                          </td>
                        </tr>
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            Anggota B saja (B − A)
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {cardBOnly}
                          </td>
                        </tr>
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            Di luar A dan B ((A ∪ B)ᶜ)
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {cardOutside}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  )}
                </div>
              </section>

              {/* Panel Opsional "Coba Tebak Dulu" */}
              <section className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={guessOpen}
                  aria-controls="guess-panel"
                  onClick={() => setGuessOpen((prev) => !prev)}
                  className="w-full min-h-[52px] px-xl py-md flex items-center justify-between gap-sm bg-[#BAE6FD] hover:bg-[#FFEE32] transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                >
                  <span className="flex items-center gap-sm">
                    <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                      psychology
                    </span>
                    <span className="font-headline font-black text-title-md text-black">
                      Coba Tebak Dulu (Mode Prediksi)
                    </span>
                  </span>
                  <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                    {guessOpen ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                {guessOpen && (
                  <div
                    id="guess-panel"
                    className="p-xl border-t-[3px] border-black flex flex-col gap-md bg-[#FFFDF5]"
                  >
                    <p className="font-body font-medium text-body-md text-black">
                      {config.mode === 'anggota'
                        ? `Tuliskan prediksi anggota hasil operasi ${opMeta.symbol} (pisahkan dengan koma) sebelum memeriksa hasil:`
                        : `Tuliskan prediksi angka kardinalitas n(${opMeta.symbol}) sebelum memeriksa hasil:`}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-sm">
                      <input
                        type="text"
                        value={guessInput}
                        onChange={(e) => setGuessInput(e.target.value)}
                        placeholder={config.mode === 'anggota' ? 'Contoh: Citra, Dina' : 'Contoh: 6'}
                        className="flex-1 min-h-[44px] px-md py-sm rounded-md bg-white text-black border-[2.5px] border-black text-body-md font-medium focus:bg-[#FFF9E6] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleCheckGuess}
                        className="inline-flex items-center justify-center min-h-[44px] px-xl py-sm rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
                      >
                        Cek Tebakan
                      </button>
                    </div>
                    {guessFeedback && (
                      <p
                        className={`p-md rounded-md border-2 border-black font-body font-bold text-body-md text-black ${
                          guessFeedback.tone === 'success'
                            ? 'bg-[#A3E635]'
                            : guessFeedback.tone === 'error'
                              ? 'bg-[#FECDD3]'
                              : 'bg-[#BAE6FD]'
                        }`}
                      >
                        {guessFeedback.text}
                      </p>
                    )}
                  </div>
                )}
              </section>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

import { useRef, useState, type ChangeEvent, type FormEvent, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Modal } from '../components/Modal';
import { NeoTooltip } from '../components/NeoTooltip';
import { OperationSelector } from '../components/OperationSelector';
import { SensoryToggleButtons } from '../components/SensoryToggleButtons';
import { VennDiagramSvg, type VennRegionHit } from '../components/VennDiagramSvg';
import {
  DEFAULT_SIMULATOR_CONFIG,
  SIMULATOR_PRESETS,
  getOperationMetaForSetCount,
} from '../data/simulatorPresets';
import type { SemestaMode, SetOperation, SimulatorConfig, SimulatorPreset } from '../types/bayanset';
import { useGsapPageAnimations } from '../utils/gsapAnimations';
import { NB_EASE, NB_QUICK_TRANSITION, NB_SPRING } from '../utils/motionPresets';
import {
  feedbackVennMemberAdd,
  feedbackVennMemberRemove,
  feedbackVennModeOrPreset,
  feedbackVennOperation,
  feedbackVennReset,
  feedbackVennWarning,
} from '../utils/sensoryFeedback';
import {
  buildShareableSimulatorUrl,
  exportSimulatorConfigJson,
  parseSimulatorConfigJson,
} from '../utils/simulatorShare';
import type { SensoryPrefs } from '../utils/storage';

interface SimulatorPageProps {
  config: SimulatorConfig;
  customPresets: SimulatorPreset[];
  sensoryPrefs: SensoryPrefs;
  onToggleSound: () => void;
  onToggleHaptics: () => void;
  onChangeConfig: (next: SimulatorConfig) => void;
  onAddCustomPreset: (preset: SimulatorPreset) => void;
  onDeleteCustomPreset: (presetId: string) => void;
}

const OPERATIONS_2_SETS: SetOperation[] = ['union', 'inter', 'diffAB', 'diffBA', 'compA', 'compB'];
const OPERATIONS_3_SETS: SetOperation[] = [
  'union',
  'inter',
  'diffAB',
  'diffBA',
  'diffCA',
  'compA',
  'compB',
  'compC',
];

function unique(arr: string[]): string[] {
  return Array.from(new Set(arr));
}

function parseList(raw: string): string[] {
  return unique(
    raw
      .split(/[,\n]+/)
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

interface SubsetPairRelation {
  key: string;
  pairLabel: string;
  hasSubset: boolean;
  badgeText: string;
  badgeBgClass: string;
  cardBgClass: string;
  formulaText: string;
  explanation: string;
}

function formatMemberSample(items: string[]): string {
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} dan ${items[1]}`;
  return `${items[0]}, ${items[1]} (+${items.length - 2} lainnya)`;
}

function evaluateSubsetPairMembers(
  leftName: string,
  leftSet: string[],
  rightName: string,
  rightSet: string[]
): SubsetPairRelation {
  const leftInRight = leftSet.every((x) => rightSet.includes(x));
  const rightInLeft = rightSet.every((x) => leftSet.includes(x));
  const leftOnly = leftSet.filter((x) => !rightSet.includes(x));
  const rightOnly = rightSet.filter((x) => !leftSet.includes(x));
  const bothEmpty = leftSet.length === 0 && rightSet.length === 0;
  const pairLabel = `Himpunan ${leftName} & ${rightName}`;

  if (leftInRight && rightInLeft) {
    return {
      key: `${leftName}-${rightName}`,
      pairLabel,
      hasSubset: true,
      badgeText: bothEmpty ? `${leftName} = ${rightName} = ∅` : `${leftName} = ${rightName}`,
      badgeBgClass: 'bg-[#A3E635]',
      cardBgClass: 'bg-[#DCFCE7]/70',
      formulaText: `${leftName} ⊆ ${rightName}  dan  ${rightName} ⊆ ${leftName}`,
      explanation: bothEmpty
        ? 'Kedua himpunan kosong (∅), sehingga saling menjadi himpunan bagian.'
        : `Semua anggota ${leftName} dan ${rightName} sama persis (saling subset, bukan subset sejati).`,
    };
  }

  if (leftInRight) {
    return {
      key: `${leftName}-${rightName}`,
      pairLabel,
      hasSubset: true,
      badgeText: `${leftName} ⊂ ${rightName}`,
      badgeBgClass: 'bg-[#A3E635]',
      cardBgClass: 'bg-[#DCFCE7]/70',
      formulaText: `${leftName} ⊆ ${rightName},  ${leftName} ⊂ ${rightName},  ${rightName} ⊈ ${leftName}`,
      explanation:
        leftSet.length === 0
          ? `${leftName} = ∅. Himpunan kosong selalu menjadi himpunan bagian sejati dari himpunan tak kosong.`
          : `Setiap anggota ${leftName} ada di ${rightName}, sementara ${formatMemberSample(rightOnly)} di ${rightName} tidak ada di ${leftName}.`,
    };
  }

  if (rightInLeft) {
    return {
      key: `${leftName}-${rightName}`,
      pairLabel,
      hasSubset: true,
      badgeText: `${rightName} ⊂ ${leftName}`,
      badgeBgClass: 'bg-[#FFEE32]',
      cardBgClass: 'bg-[#FFF9E6]',
      formulaText: `${rightName} ⊆ ${leftName},  ${rightName} ⊂ ${leftName},  ${leftName} ⊈ ${rightName}`,
      explanation:
        rightSet.length === 0
          ? `${rightName} = ∅. Himpunan kosong selalu menjadi himpunan bagian sejati dari himpunan tak kosong.`
          : `Setiap anggota ${rightName} ada di ${leftName}, sementara ${formatMemberSample(leftOnly)} di ${leftName} tidak ada di ${rightName}.`,
    };
  }

  const disjoint = leftSet.every((x) => !rightSet.includes(x));
  return {
    key: `${leftName}-${rightName}`,
    pairLabel,
    hasSubset: false,
    badgeText: disjoint ? 'Saling Lepas (⊈)' : 'Bukan Subset (⊈)',
    badgeBgClass: 'bg-[#BAE6FD]',
    cardBgClass: 'bg-[#FFFDF5]',
    formulaText: `${leftName} ⊈ ${rightName}  dan  ${rightName} ⊈ ${leftName}`,
    explanation: disjoint
      ? `Tidak ada anggota bersama (${leftName} ∩ ${rightName} = ∅), sehingga tidak saling menjadi himpunan bagian.`
      : `Ada ${formatMemberSample(leftOnly)} yang hanya di ${leftName} serta ${formatMemberSample(rightOnly)} yang hanya di ${rightName}.`,
  };
}

function evaluateSubsetPairCardinality(
  leftName: string,
  nLeft: number,
  rightName: string,
  nRight: number,
  nInter: number
): SubsetPairRelation {
  const leftInRight = nInter === nLeft;
  const rightInLeft = nInter === nRight;
  const pairLabel = `Himpunan ${leftName} & ${rightName}`;

  if (leftInRight && rightInLeft) {
    return {
      key: `${leftName}-${rightName}`,
      pairLabel,
      hasSubset: true,
      badgeText: nLeft === 0 ? `${leftName} = ${rightName} = ∅` : `${leftName} = ${rightName}`,
      badgeBgClass: 'bg-[#A3E635]',
      cardBgClass: 'bg-[#DCFCE7]/70',
      formulaText: `${leftName} ⊆ ${rightName}  dan  ${rightName} ⊆ ${leftName}`,
      explanation:
        nLeft === 0
          ? 'Kardinalitas kedua himpunan nol (∅), sehingga saling menjadi himpunan bagian.'
          : `Seluruh anggota ${leftName} dan ${rightName} beririsan penuh (n(${leftName}) = n(${rightName}) = n(${leftName} ∩ ${rightName}) = ${nLeft}).`,
    };
  }

  if (leftInRight) {
    return {
      key: `${leftName}-${rightName}`,
      pairLabel,
      hasSubset: true,
      badgeText: `${leftName} ⊂ ${rightName}`,
      badgeBgClass: 'bg-[#A3E635]',
      cardBgClass: 'bg-[#DCFCE7]/70',
      formulaText: `${leftName} ⊆ ${rightName},  ${leftName} ⊂ ${rightName},  ${rightName} ⊈ ${leftName}`,
      explanation:
        nLeft === 0
          ? `n(${leftName}) = 0 (himpunan kosong ∅), sehingga ${leftName} ⊂ ${rightName}.`
          : `n(${leftName} ∩ ${rightName}) = n(${leftName}) = ${nLeft}, sehingga seluruh anggota ${leftName} termuat di ${rightName}.`,
    };
  }

  if (rightInLeft) {
    return {
      key: `${leftName}-${rightName}`,
      pairLabel,
      hasSubset: true,
      badgeText: `${rightName} ⊂ ${leftName}`,
      badgeBgClass: 'bg-[#FFEE32]',
      cardBgClass: 'bg-[#FFF9E6]',
      formulaText: `${rightName} ⊆ ${leftName},  ${rightName} ⊂ ${leftName},  ${leftName} ⊈ ${rightName}`,
      explanation:
        nRight === 0
          ? `n(${rightName}) = 0 (himpunan kosong ∅), sehingga ${rightName} ⊂ ${leftName}.`
          : `n(${leftName} ∩ ${rightName}) = n(${rightName}) = ${nRight}, sehingga seluruh anggota ${rightName} termuat di ${leftName}.`,
    };
  }

  const disjoint = nInter === 0 && nLeft > 0 && nRight > 0;
  return {
    key: `${leftName}-${rightName}`,
    pairLabel,
    hasSubset: false,
    badgeText: disjoint ? 'Saling Lepas (⊈)' : 'Bukan Subset (⊈)',
    badgeBgClass: 'bg-[#BAE6FD]',
    cardBgClass: 'bg-[#FFFDF5]',
    formulaText: `${leftName} ⊈ ${rightName}  dan  ${rightName} ⊈ ${leftName}`,
    explanation: disjoint
      ? `Nilai irisan n(${leftName} ∩ ${rightName}) = 0, sehingga kedua himpunan saling lepas.`
      : `Terdapat ${nLeft - nInter} anggota di ${leftName} saja dan ${nRight - nInter} anggota di ${rightName} saja.`,
  };
}

export function SimulatorPage({
  config,
  customPresets,
  sensoryPrefs,
  onToggleSound,
  onToggleHaptics,
  onChangeConfig,
  onAddCustomPreset,
  onDeleteCustomPreset,
}: SimulatorPageProps) {
  const [inputA, setInputA] = useState('');
  const [inputB, setInputB] = useState('');
  const [inputC, setInputC] = useState('');
  const [inputS, setInputS] = useState('');
  const [limitNotice, setLimitNotice] = useState('');

  // Simulator Guide Modal State (only exists inside SimulatorPage)
  const [guideOpen, setGuideOpen] = useState(false);

  // Custom Preset Modal State
  const [presetModalOpen, setPresetModalOpen] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [presetSetCount, setPresetSetCount] = useState<2 | 3>(2);
  const [presetLabelA, setPresetLabelA] = useState('A (Himpunan A)');
  const [presetMembersA, setPresetMembersA] = useState('Ahmad, Budi, Citra');
  const [presetLabelB, setPresetLabelB] = useState('B (Himpunan B)');
  const [presetMembersB, setPresetMembersB] = useState('Citra, Dina, Eka');
  const [presetLabelC, setPresetLabelC] = useState('C (Himpunan C)');
  const [presetMembersC, setPresetMembersC] = useState('Budi, Eka, Faris');
  const [presetSemestaMode, setPresetSemestaMode] = useState<SemestaMode>('manual');
  const [presetMembersS, setPresetMembersS] = useState('Ahmad, Budi, Citra, Dina, Eka, Faris, Gani');
  const [presetError, setPresetError] = useState('');

  // Export & Share Modal State
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareNotice, setShareNotice] = useState<{ tone: 'success' | 'error'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(rootRef);
  const [hoveredRegion, setHoveredRegion] = useState<VennRegionHit | null>(null);

  const isThreeSets = config.setCount === 3;
  const activeSetC = isThreeSets ? config.setC : [];

  const effS =
    config.semestaMode === 'auto'
      ? unique([...config.setA, ...config.setB, ...activeSetC])
      : config.setS;

  // 2-set region breakdown
  const aOnly2 = config.setA.filter((x) => !config.setB.includes(x));
  const bOnly2 = config.setB.filter((x) => !config.setA.includes(x));
  const inter2 = config.setA.filter((x) => config.setB.includes(x));

  // 3-set region breakdown (7 disjoint regions inside A ∪ B ∪ C)
  const aOnly3 = config.setA.filter((x) => !config.setB.includes(x) && !activeSetC.includes(x));
  const bOnly3 = config.setB.filter((x) => !config.setA.includes(x) && !activeSetC.includes(x));
  const cOnly3 = activeSetC.filter((x) => !config.setA.includes(x) && !config.setB.includes(x));
  const abOnly3 = config.setA.filter((x) => config.setB.includes(x) && !activeSetC.includes(x));
  const acOnly3 = config.setA.filter((x) => !config.setB.includes(x) && activeSetC.includes(x));
  const bcOnly3 = config.setB.filter((x) => !config.setA.includes(x) && activeSetC.includes(x));
  const abc3 = config.setA.filter((x) => config.setB.includes(x) && activeSetC.includes(x));

  const outside = effS.filter(
    (x) => !config.setA.includes(x) && !config.setB.includes(x) && !activeSetC.includes(x)
  );

  const missingFromManualS =
    config.mode === 'anggota' && config.semestaMode === 'manual'
      ? unique([...config.setA, ...config.setB, ...activeSetC]).filter((x) => !effS.includes(x))
      : [];

  // Cardinality calculations (2 sets vs 3 sets)
  const cardAbc = isThreeSets ? Math.max(0, config.cardNabc) : 0;
  const cardAbOnly = isThreeSets ? Math.max(0, config.cardNab - cardAbc) : Math.max(0, config.cardNab);
  const cardAcOnly = isThreeSets ? Math.max(0, config.cardNac - cardAbc) : 0;
  const cardBcOnly = isThreeSets ? Math.max(0, config.cardNbc - cardAbc) : 0;
  const cardAOnly = isThreeSets
    ? Math.max(0, config.cardNa - cardAbOnly - cardAcOnly - cardAbc)
    : Math.max(0, config.cardNa - config.cardNab);
  const cardBOnly = isThreeSets
    ? Math.max(0, config.cardNb - cardAbOnly - cardBcOnly - cardAbc)
    : Math.max(0, config.cardNb - config.cardNab);
  const cardCOnly = isThreeSets ? Math.max(0, config.cardNc - cardAcOnly - cardBcOnly - cardAbc) : 0;

  const cardUnion = isThreeSets
    ? config.cardNa +
      config.cardNb +
      config.cardNc -
      config.cardNab -
      config.cardNac -
      config.cardNbc +
      config.cardNabc
    : config.cardNa + config.cardNb - config.cardNab;
  const cardOutside = Math.max(0, config.cardNs - cardUnion);

  let cardinalityError = '';
  if (config.mode === 'kardinalitas') {
    if (!isThreeSets) {
      if (config.cardNab > config.cardNa || config.cardNab > config.cardNb) {
        cardinalityError = 'Nilai n(A ∩ B) tidak boleh melebihi n(A) maupun n(B).';
      } else if (cardUnion > config.cardNs) {
        cardinalityError = `Nilai gabungan n(A ∪ B) = ${cardUnion} melebihi jumlah semesta n(S) = ${config.cardNs}.`;
      }
    } else {
      if (config.cardNabc > config.cardNab || config.cardNabc > config.cardNac || config.cardNabc > config.cardNbc) {
        cardinalityError = 'Nilai n(A ∩ B ∩ C) tidak boleh melebihi irisan dua himpunan.';
      } else if (
        config.cardNab + config.cardNac - config.cardNabc > config.cardNa ||
        config.cardNab + config.cardNbc - config.cardNabc > config.cardNb ||
        config.cardNac + config.cardNbc - config.cardNabc > config.cardNc
      ) {
        cardinalityError = 'Jumlah irisan pada himpunan melebihi nilai kardinalitas himpunan induknya.';
      } else if (cardUnion > config.cardNs) {
        cardinalityError = `Nilai gabungan n(A ∪ B ∪ C) = ${cardUnion} melebihi jumlah semesta n(S) = ${config.cardNs}.`;
      }
    }
  }

  const validationMessage =
    limitNotice ||
    (missingFromManualS.length > 0
      ? `Anggota '${missingFromManualS[0]}' belum tercantum dalam Himpunan Semesta. Tambahkan ke S atau ubah mode semesta menjadi Otomatis.`
      : '') ||
    cardinalityError;

  const opMeta = config.op ? getOperationMetaForSetCount(config.op, config.setCount) : null;

  let resArr: string[] = [];
  if (config.op === 'union') {
    resArr = unique([...config.setA, ...config.setB, ...activeSetC]);
  } else if (config.op === 'inter') {
    resArr = isThreeSets ? abc3 : inter2;
  } else if (config.op === 'diffAB') {
    resArr = isThreeSets ? aOnly3 : aOnly2;
  } else if (config.op === 'diffBA') {
    resArr = isThreeSets ? bOnly3 : bOnly2;
  } else if (config.op === 'diffCA') {
    resArr = cOnly3;
  } else if (config.op === 'compA') {
    resArr = effS.filter((x) => !config.setA.includes(x));
  } else if (config.op === 'compB') {
    resArr = effS.filter((x) => !config.setB.includes(x));
  } else if (config.op === 'compC') {
    resArr = effS.filter((x) => !activeSetC.includes(x));
  }

  let cardResult = 0;
  if (config.op === 'union') cardResult = cardUnion;
  else if (config.op === 'inter') cardResult = isThreeSets ? cardAbc : config.cardNab;
  else if (config.op === 'diffAB') cardResult = cardAOnly;
  else if (config.op === 'diffBA') cardResult = cardBOnly;
  else if (config.op === 'diffCA') cardResult = cardCOnly;
  else if (config.op === 'compA') cardResult = Math.max(0, config.cardNs - config.cardNa);
  else if (config.op === 'compB') cardResult = Math.max(0, config.cardNs - config.cardNb);
  else if (config.op === 'compC') cardResult = Math.max(0, config.cardNs - config.cardNc);

  const subsetRelations: SubsetPairRelation[] = (() => {
    if (config.mode === 'anggota') {
      const pairs: SubsetPairRelation[] = [
        evaluateSubsetPairMembers('A', config.setA, 'B', config.setB),
      ];
      if (isThreeSets) {
        pairs.push(evaluateSubsetPairMembers('A', config.setA, 'C', activeSetC));
        pairs.push(evaluateSubsetPairMembers('B', config.setB, 'C', activeSetC));
      }
      return pairs;
    }

    if (cardinalityError) return [];
    const pairs: SubsetPairRelation[] = [
      evaluateSubsetPairCardinality('A', config.cardNa, 'B', config.cardNb, config.cardNab),
    ];
    if (isThreeSets) {
      pairs.push(evaluateSubsetPairCardinality('A', config.cardNa, 'C', config.cardNc, config.cardNac));
      pairs.push(evaluateSubsetPairCardinality('B', config.cardNb, 'C', config.cardNc, config.cardNbc));
    }
    return pairs;
  })();

  const activeSubsetCount = subsetRelations.filter((rel) => rel.hasSubset).length;

  const addMembers = (target: 'A' | 'B' | 'C' | 'S') => {
    const rawText =
      target === 'A' ? inputA : target === 'B' ? inputB : target === 'C' ? inputC : inputS;
    const clearFn =
      target === 'A' ? setInputA : target === 'B' ? setInputB : target === 'C' ? setInputC : setInputS;
    const maxLen = target === 'S' ? 20 : 8;
    const key =
      target === 'A' ? 'setA' : target === 'B' ? 'setB' : target === 'C' ? 'setC' : 'setS';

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
    if (hitLimit && currentArr.length === config[key].length) {
      feedbackVennWarning(sensoryPrefs);
    } else {
      feedbackVennMemberAdd(sensoryPrefs);
    }
    onChangeConfig({
      ...config,
      [key]: currentArr,
      activePresetId: null,
    });
  };

  const handleKeyDownAdd = (e: KeyboardEvent<HTMLInputElement>, target: 'A' | 'B' | 'C' | 'S') => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addMembers(target);
    }
  };

  const removeMember = (target: 'A' | 'B' | 'C' | 'S', item: string) => {
    setLimitNotice('');
    feedbackVennMemberRemove(sensoryPrefs);
    const key =
      target === 'A' ? 'setA' : target === 'B' ? 'setB' : target === 'C' ? 'setC' : 'setS';
    onChangeConfig({
      ...config,
      [key]: config[key].filter((x) => x !== item),
      activePresetId: null,
    });
  };

  const handleSetCountChange = (nextCount: 2 | 3) => {
    if (nextCount === config.setCount) return;
    setLimitNotice('');
    feedbackVennModeOrPreset(sensoryPrefs);
    const nextOp =
      nextCount === 2 && (config.op === 'diffCA' || config.op === 'compC') ? null : config.op;
    onChangeConfig({
      ...config,
      setCount: nextCount,
      op: nextOp,
      setC:
        nextCount === 3 && config.setC.length === 0
          ? ['Budi', 'Dina', 'Gani']
          : config.setC,
      activePresetId: null,
    });
  };

  const applyPreset = (preset: SimulatorPreset) => {
    setLimitNotice('');
    feedbackVennModeOrPreset(sensoryPrefs);
    onChangeConfig({
      setCount: preset.setCount ?? 2,
      mode: preset.mode,
      semestaMode: preset.semestaMode,
      op: null,
      setA: [...preset.setA],
      setB: [...preset.setB],
      setC: preset.setC ? [...preset.setC] : [],
      setS: [...preset.setS],
      labelA: preset.labelA,
      labelB: preset.labelB,
      labelC: preset.labelC ?? 'C (Himpunan C)',
      cardNs: preset.cardNs,
      cardNa: preset.cardNa,
      cardNb: preset.cardNb,
      cardNc: preset.cardNc ?? 0,
      cardNab: preset.cardNab,
      cardNac: preset.cardNac ?? 0,
      cardNbc: preset.cardNbc ?? 0,
      cardNabc: preset.cardNabc ?? 0,
      activePresetId: preset.id,
    });
  };

  const handleReset = () => {
    setLimitNotice('');
    setInputA('');
    setInputB('');
    setInputC('');
    setInputS('');
    feedbackVennReset(sensoryPrefs);
    onChangeConfig({
      ...DEFAULT_SIMULATOR_CONFIG,
      op: null,
      setCount: 2,
      setA: [...DEFAULT_SIMULATOR_CONFIG.setA],
      setB: [...DEFAULT_SIMULATOR_CONFIG.setB],
      setC: [...DEFAULT_SIMULATOR_CONFIG.setC],
      setS: [...DEFAULT_SIMULATOR_CONFIG.setS],
    });
  };

  const handleToggleOperation = (op: SetOperation) => {
    const nextOp = config.op === op ? null : op;
    feedbackVennOperation(sensoryPrefs, nextOp !== null);
    onChangeConfig({ ...config, op: nextOp });
  };

  const handleVennRegionClick = (region: VennRegionHit) => {
    if (region === 'outside') {
      if (config.op !== null) {
        feedbackVennOperation(sensoryPrefs, false);
        onChangeConfig({ ...config, op: null });
      } else {
        feedbackVennMemberRemove(sensoryPrefs);
      }
      return;
    }

    const mappedOp: SetOperation =
      region === 'onlyA'
        ? 'diffAB'
        : region === 'onlyB'
        ? 'diffBA'
        : region === 'onlyC'
        ? isThreeSets
          ? 'diffCA'
          : 'inter'
        : 'inter';

    handleToggleOperation(mappedOp);
  };

  const openPresetModal = () => {
    setPresetError('');
    setPresetName(`Preset Saya ${customPresets.length + 1}`);
    setPresetSetCount(2);
    setPresetLabelA('A (Himpunan A)');
    setPresetMembersA('Ahmad, Budi, Citra');
    setPresetLabelB('B (Himpunan B)');
    setPresetMembersB('Citra, Dina, Eka');
    setPresetLabelC('C (Himpunan C)');
    setPresetMembersC('Budi, Eka, Faris');
    setPresetSemestaMode('manual');
    setPresetMembersS('Ahmad, Budi, Citra, Dina, Eka, Faris, Gani');
    setPresetModalOpen(true);
  };

  const handleSaveCustomPreset = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = presetName.trim();
    if (!cleanName) {
      setPresetError('Nama preset tidak boleh kosong.');
      return;
    }

    const parsedA = parseList(presetMembersA).slice(0, 8);
    const parsedB = parseList(presetMembersB).slice(0, 8);
    const parsedC = presetSetCount === 3 ? parseList(presetMembersC).slice(0, 8) : [];
    const unionAll = unique([...parsedA, ...parsedB, ...parsedC]);

    if (unionAll.length === 0) {
      setPresetError('Isi minimal satu anggota pada Himpunan A, B, atau C.');
      return;
    }

    const parsedManualS = parseList(presetMembersS);
    const finalS =
      presetSemestaMode === 'auto'
        ? unionAll
        : unique([...unionAll, ...parsedManualS]).slice(0, 20);

    const newPreset: SimulatorPreset = {
      id: `custom-${Date.now()}`,
      chipLabel: cleanName,
      title: cleanName,
      isCustom: true,
      setCount: presetSetCount,
      mode: 'anggota',
      semestaMode: presetSemestaMode,
      op: null,
      labelA: presetLabelA.trim() || 'A (Himpunan A)',
      labelB: presetLabelB.trim() || 'B (Himpunan B)',
      labelC: presetLabelC.trim() || 'C (Himpunan C)',
      setA: parsedA,
      setB: parsedB,
      setC: parsedC,
      setS: finalS,
      cardNs: finalS.length,
      cardNa: parsedA.length,
      cardNb: parsedB.length,
      cardNc: parsedC.length,
      cardNab: parsedA.filter((x) => parsedB.includes(x)).length,
      cardNac: parsedA.filter((x) => parsedC.includes(x)).length,
      cardNbc: parsedB.filter((x) => parsedC.includes(x)).length,
      cardNabc: parsedA.filter((x) => parsedB.includes(x) && parsedC.includes(x)).length,
    };

    onAddCustomPreset(newPreset);
    applyPreset(newPreset);
    setPresetModalOpen(false);
  };

  const shareableUrl = shareModalOpen ? buildShareableSimulatorUrl(config) : '';

  const openShareModal = () => {
    setCopiedLink(false);
    setShareNotice(null);
    setShareModalOpen(true);
  };

  const handleDownloadJson = () => {
    exportSimulatorConfigJson(config);
    setShareNotice({
      tone: 'success',
      text: 'File JSON konfigurasi simulator berhasil diunduh.',
    });
  };

  const handleCopyShareLink = async () => {
    const url = buildShareableSimulatorUrl(config);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
      } else {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedLink(true);
      setShareNotice({
        tone: 'success',
        text: 'Tautan berbagi berhasil disalin ke papan klip.',
      });
    } catch {
      setShareNotice({
        tone: 'error',
        text: 'Gagal menyalin otomatis. Silakan salin tautan langsung dari kolom di atas.',
      });
    }
  };

  const handleImportJsonFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseSimulatorConfigJson(text);
      if (!imported) {
        setShareNotice({
          tone: 'error',
          text: 'Format file JSON tidak valid untuk konfigurasi Simulator BayanSet.',
        });
        return;
      }
      onChangeConfig(imported);
      setShareNotice({
        tone: 'success',
        text: 'Konfigurasi dari file JSON berhasil dimuat ke Simulator!',
      });
    } catch {
      setShareNotice({
        tone: 'error',
        text: 'Tidak dapat membaca file JSON yang dipilih.',
      });
    }
  };

  const allPresets = [...SIMULATOR_PRESETS, ...customPresets];
  const activeOperations = isThreeSets ? OPERATIONS_3_SETS : OPERATIONS_2_SETS;
  const semestaCountDisplay = config.mode === 'anggota' ? effS.length : config.cardNs;

  const hoveredRegionDetails = (() => {
    if (!hoveredRegion) return null;
    const fmtMembers = (arr: string[], cardVal: number) =>
      config.mode === 'anggota'
        ? arr.length > 0
          ? `{${arr.join(', ')}} (${arr.length})`
          : '∅ (0 anggota)'
        : `${cardVal} elemen`;

    if (hoveredRegion === 'onlyA') {
      return {
        title: isThreeSets ? 'Wilayah A saja (A − (B ∪ C))' : 'Wilayah A saja (A − B)',
        value: fmtMembers(isThreeSets ? aOnly3 : aOnly2, cardAOnly),
        hint: 'Klik untuk menyorot selisih A',
      };
    }
    if (hoveredRegion === 'onlyB') {
      return {
        title: isThreeSets ? 'Wilayah B saja (B − (A ∪ C))' : 'Wilayah B saja (B − A)',
        value: fmtMembers(isThreeSets ? bOnly3 : bOnly2, cardBOnly),
        hint: 'Klik untuk menyorot selisih B',
      };
    }
    if (hoveredRegion === 'onlyC') {
      return {
        title: 'Wilayah C saja (C − (A ∪ B))',
        value: fmtMembers(cOnly3, cardCOnly),
        hint: 'Klik untuk menyorot selisih C',
      };
    }
    if (hoveredRegion === 'inter') {
      return {
        title: isThreeSets ? 'Wilayah Irisan (A ∩ B ∩ C)' : 'Wilayah Irisan (A ∩ B)',
        value: fmtMembers(isThreeSets ? abc3 : inter2, isThreeSets ? cardAbc : config.cardNab),
        hint: 'Klik untuk menyorot irisan',
      };
    }
    return {
      title: isThreeSets ? 'Di luar A, B, dan C' : 'Di luar A dan B',
      value: fmtMembers(outside, cardOutside),
      hint: config.op ? 'Klik untuk menonaktifkan arsiran' : 'Anggota semesta di luar himpunan',
    };
  })();

  return (
    <div ref={rootRef} className="flex-1 flex flex-col">
      {/* Page Header + Petunjuk & Reset */}
      <div className="bg-white border-b-[3px] border-black">
        <div data-gsap-mount className="max-w-7xl mx-auto px-lg md:px-2xl py-lg flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs min-w-0">
            <h1 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
              Simulator Diagram Venn
            </h1>
            <p className="font-body text-body-md text-black/80 text-pretty">
              Eksplorasi hubungan {isThreeSets ? 'tiga himpunan (A, B, dan C)' : 'dua himpunan (A dan B)'} dalam semesta S secara interaktif.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-sm">
            <SensoryToggleButtons
              prefs={sensoryPrefs}
              onToggleSound={onToggleSound}
              onToggleHaptics={onToggleHaptics}
            />
            <NeoTooltip content="Simpan konfigurasi JSON atau salin tautan berbagi" bgClass="bg-[#A3E635]">
              <button
                type="button"
                onClick={openShareModal}
                className="inline-flex items-center justify-center gap-xs min-h-[44px] px-lg py-sm rounded-md bg-[#A3E635] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  ios_share
                </span>
                <span>Ekspor / Bagikan</span>
              </button>
            </NeoTooltip>

            <NeoTooltip content="Buka panduan langkah penggunaan simulator" bgClass="bg-[#BAE6FD]">
              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="inline-flex items-center justify-center gap-xs min-h-[44px] px-lg py-sm rounded-md bg-[#BAE6FD] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  help
                </span>
                <span>Petunjuk Penggunaan</span>
              </button>
            </NeoTooltip>

            <NeoTooltip content="Kembalikan himpunan ke contoh awal" bgClass="bg-[#FECDD3]" align="end">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-xs min-h-[44px] px-lg py-sm rounded-md bg-[#FECDD3] text-black border-[3px] border-black shadow-[4px_4px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ease-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  restart_alt
                </span>
                <span>Reset Simulator</span>
              </button>
            </NeoTooltip>
          </div>
        </div>
      </div>

      <main id="simulator" className="flex-1 pt-xl pb-[calc(6.5rem+env(safe-area-inset-bottom))] md:py-2xl nb-grid-bg">
        <div className="max-w-7xl mx-auto px-lg md:px-2xl flex flex-col gap-xl">
          {/* 2. Baris Kontrol Atas */}
          <section
            data-gsap-mount
            aria-label="Kontrol mode dan preset"
            className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg md:p-xl flex flex-col gap-lg"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
              {/* Segmented Control 1: Mode Representasi */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-sm">
                <span className="font-label font-extrabold text-label-md text-black whitespace-nowrap">
                  Mode Representasi:
                </span>
                <div
                  role="group"
                  aria-label="Pilih mode representasi"
                  className="inline-flex flex-wrap p-xs rounded-md bg-[#FFF9E6] border-[2.5px] border-black gap-xs"
                >
                  <button
                    type="button"
                    aria-pressed={config.mode === 'anggota'}
                    onClick={() => {
                      if (config.mode !== 'anggota') {
                        feedbackVennModeOrPreset(sensoryPrefs);
                      }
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
                      if (config.mode !== 'kardinalitas') {
                        feedbackVennModeOrPreset(sensoryPrefs);
                      }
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

              {/* Segmented Control 2: Jumlah Himpunan (Default 2, Maks 3) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-sm">
                <span className="font-label font-extrabold text-label-md text-black whitespace-nowrap">
                  Jumlah Himpunan:
                </span>
                <div
                  role="group"
                  aria-label="Pilih jumlah himpunan"
                  className="inline-flex p-xs rounded-md bg-[#FFF9E6] border-[2.5px] border-black gap-xs"
                >
                  <button
                    type="button"
                    aria-pressed={config.setCount === 2}
                    onClick={() => handleSetCountChange(2)}
                    className={`min-h-[40px] px-md py-xs rounded-sm border-2 font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                      config.setCount === 2
                        ? 'bg-[#A3E635] text-black border-black shadow-[2px_2px_0px_#000]'
                        : 'bg-transparent border-transparent text-black hover:bg-white'
                    }`}
                  >
                    2 Himpunan (A, B)
                  </button>
                  <button
                    type="button"
                    aria-pressed={config.setCount === 3}
                    onClick={() => handleSetCountChange(3)}
                    className={`min-h-[40px] px-md py-xs rounded-sm border-2 font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                      config.setCount === 3
                        ? 'bg-[#A3E635] text-black border-black shadow-[2px_2px_0px_#000]'
                        : 'bg-transparent border-transparent text-black hover:bg-white'
                    }`}
                  >
                    3 Himpunan (Maks. 3)
                  </button>
                </div>
              </div>
            </div>

            {/* Baris Skenario Cepat + Tombol Buat Preset Mandiri */}
            <div className="pt-md border-t-[2.5px] border-black flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
              <div className="flex flex-col sm:flex-row sm:items-center gap-sm flex-wrap">
                <span className="font-label font-extrabold text-label-md text-black whitespace-nowrap">
                  Skenario Cepat:
                </span>
                <div className="flex flex-wrap items-center gap-xs">
                  {allPresets.map((preset) => {
                    const active = config.activePresetId === preset.id;
                    return (
                      <div key={preset.id} className="inline-flex items-center">
                        <button
                          type="button"
                          onClick={() => applyPreset(preset)}
                          className={`inline-flex items-center gap-xs min-h-[38px] px-md py-xs border-[2.5px] border-black font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                            preset.isCustom ? 'rounded-l-full border-r-0' : 'rounded-full'
                          } ${
                            active
                              ? 'bg-[#A3E635] text-black shadow-[3px_3px_0px_#000]'
                              : 'bg-white text-black hover:bg-[#BAE6FD] shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                          }`}
                        >
                          <span>{preset.chipLabel}</span>
                        </button>
                        {preset.isCustom && (
                          <button
                            type="button"
                            onClick={() => onDeleteCustomPreset(preset.id)}
                            aria-label={`Hapus preset ${preset.chipLabel}`}
                            title="Hapus preset kustom"
                            className="inline-flex items-center justify-center min-h-[38px] px-xs rounded-r-full bg-[#FECDD3] hover:bg-[#FB7185] text-black border-[2.5px] border-black shadow-[2px_2px_0px_#000] transition-colors"
                          >
                            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                              close
                            </span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={openPresetModal}
                className="inline-flex items-center justify-center gap-xs self-start sm:self-auto min-h-[40px] px-lg py-xs rounded-md bg-[#F472B6] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-md whitespace-nowrap transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add_circle
                </span>
                <span>Buat Preset</span>
              </button>
            </div>
          </section>

          {/* 3. Workspace Utama (2 Kolom Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-start">
            {/* KOLOM KIRI: Panel Input Himpunan */}
            <section data-gsap-card aria-label="Panel input himpunan" className="lg:col-span-5 flex flex-col gap-lg">
              <AnimatePresence mode="wait" initial={false}>
                {config.mode === 'anggota' ? (
                  <motion.div
                    key="mode-anggota-panel"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={NB_QUICK_TRANSITION}
                    className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-xl"
                  >
                  <div className="flex flex-wrap items-center justify-between gap-sm">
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
                          if (config.semestaMode !== 'auto') {
                            feedbackVennModeOrPreset(sensoryPrefs);
                          }
                          onChangeConfig({ ...config, semestaMode: 'auto' });
                        }}
                        className={`min-h-[40px] px-sm py-xs rounded-sm border-2 font-headline font-extrabold text-label-md text-center transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                          config.semestaMode === 'auto'
                            ? 'bg-[#FFEE32] text-black border-black shadow-[2px_2px_0px_#000]'
                            : 'border-transparent text-black hover:bg-white'
                        }`}
                      >
                        {isThreeSets ? 'Otomatis (A ∪ B ∪ C)' : 'Otomatis (A ∪ B)'}
                      </button>
                      <button
                        type="button"
                        aria-pressed={config.semestaMode === 'manual'}
                        onClick={() => {
                          setLimitNotice('');
                          if (config.semestaMode !== 'manual') {
                            feedbackVennModeOrPreset(sensoryPrefs);
                          }
                          onChangeConfig({
                            ...config,
                            semestaMode: 'manual',
                            setS:
                              config.setS.length > 0
                                ? config.setS
                                : unique([...config.setA, ...config.setB, ...activeSetC]),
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
                        Himpunan Semesta (S = {effS.length})
                      </label>
                      <span className="font-math font-bold text-label-md text-black tabular-nums">
                        {effS.length}/20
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
                          config.semestaMode === 'auto'
                            ? 'Otomatis mengikuti gabungan'
                            : 'Tambah anggota S'
                        }
                        className={`flex-1 min-w-0 min-h-[44px] px-md py-sm rounded-md border-[2.5px] border-black text-body-md font-medium ${
                          config.semestaMode === 'auto'
                            ? 'bg-black/5 text-black/50 cursor-not-allowed'
                            : 'bg-white text-black focus:bg-[#FFF9E6] focus:outline-none'
                        }`}
                      />
                      <button
                        type="button"
                        disabled={config.semestaMode === 'auto'}
                        onClick={() => addMembers('S')}
                        className={`min-h-[44px] px-lg py-sm rounded-md border-[2.5px] border-black font-headline font-black text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change ${
                          config.semestaMode === 'auto'
                            ? 'bg-black/10 text-black/40 cursor-not-allowed'
                            : 'bg-[#A3E635] text-black shadow-[3px_3px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                        }`}
                      >
                        Tambah
                      </button>
                    </div>
                    <p className="font-label font-semibold text-label-sm text-black/75 text-pretty">
                      {config.semestaMode === 'auto'
                        ? 'Semesta otomatis berisi seluruh anggota himpunan (maksimal 20 anggota).'
                        : 'Tambahkan anggota S termasuk elemen di luar himpunan (maksimal 20 anggota).'}
                    </p>
                    <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan Semesta">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {effS.map((item) => (
                          <motion.span
                            layout="position"
                            key={`s-${item}`}
                            initial={{ opacity: 0, scale: 0.86 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.82 }}
                            transition={NB_QUICK_TRANSITION}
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
                          </motion.span>
                        ))}
                      </AnimatePresence>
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
                        className="flex-1 min-w-0 min-h-[44px] px-md py-sm rounded-md bg-white text-black border-[2.5px] border-black placeholder:text-black/45 text-body-md font-medium focus:bg-[#FFFDF5] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => addMembers('A')}
                        className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        Tambah
                      </button>
                    </div>
                    <span className="font-label font-semibold text-label-sm text-black">
                      Pisahkan beberapa anggota dengan koma atau baris baru (maks. 8 anggota).
                    </span>
                    <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan A">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {config.setA.map((item) => (
                          <motion.span
                            layout="position"
                            key={`a-${item}`}
                            initial={{ opacity: 0, scale: 0.86 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.82 }}
                            transition={NB_QUICK_TRANSITION}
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
                          </motion.span>
                        ))}
                      </AnimatePresence>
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
                        className="flex-1 min-w-0 min-h-[44px] px-md py-sm rounded-md bg-white text-black border-[2.5px] border-black placeholder:text-black/45 text-body-md font-medium focus:bg-[#FFFDF5] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => addMembers('B')}
                        className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-[#F472B6] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                      >
                        Tambah
                      </button>
                    </div>
                    <span className="font-label font-semibold text-label-sm text-black">
                      Anggota yang sama antar himpunan otomatis masuk ke wilayah irisan.
                    </span>
                    <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan B">
                      <AnimatePresence mode="popLayout" initial={false}>
                        {config.setB.map((item) => (
                          <motion.span
                            layout="position"
                            key={`b-${item}`}
                            initial={{ opacity: 0, scale: 0.86 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.82 }}
                            transition={NB_QUICK_TRANSITION}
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
                          </motion.span>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Input Himpunan C (jika 3 himpunan) atau Tombol Tambah Himpunan C (Maks. 3) */}
                  <AnimatePresence mode="wait" initial={false}>
                    {isThreeSets ? (
                      <motion.div
                        key="set-c-card"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={NB_QUICK_TRANSITION}
                        className="flex flex-col gap-sm p-lg rounded-lg bg-[#DCFCE7] border-[2.5px] border-black shadow-[4px_4px_0px_#000]"
                      >
                        <div className="flex items-center justify-between gap-sm">
                          <label htmlFor="input-c" className="font-headline font-black text-title-md text-black">
                            {config.labelC}
                          </label>
                          <div className="flex items-center gap-xs">
                            <span className="font-math font-bold text-label-md text-black tabular-nums">
                              {config.setC.length}/8
                            </span>
                            <button
                              type="button"
                              onClick={() => handleSetCountChange(2)}
                              className="px-sm py-0.5 rounded-sm bg-[#FECDD3] hover:bg-[#FB7185] border-2 border-black font-headline font-extrabold text-label-sm text-black transition-colors"
                            >
                              Hapus C
                            </button>
                          </div>
                        </div>
                        <div className="flex gap-sm">
                          <input
                            id="input-c"
                            type="text"
                            value={inputC}
                            onChange={(e) => setInputC(e.target.value)}
                            onKeyDown={(e) => handleKeyDownAdd(e, 'C')}
                            placeholder="Contoh: Budi, Gani"
                            className="flex-1 min-w-0 min-h-[44px] px-md py-sm rounded-md bg-white text-black border-[2.5px] border-black placeholder:text-black/45 text-body-md font-medium focus:bg-[#FFFDF5] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => addMembers('C')}
                            className="inline-flex items-center justify-center min-h-[44px] px-lg py-sm rounded-md bg-[#A3E635] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                          >
                            Tambah
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-xs pt-xs" aria-label="Anggota Himpunan C">
                          <AnimatePresence mode="popLayout" initial={false}>
                            {config.setC.map((item) => (
                              <motion.span
                                layout="position"
                                key={`c-${item}`}
                                initial={{ opacity: 0, scale: 0.86 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.82 }}
                                transition={NB_QUICK_TRANSITION}
                                className="inline-flex items-center min-h-[30px] gap-xs pl-md pr-xs py-xs rounded-full bg-white text-black border-2 border-black shadow-[2px_2px_0px_#000]"
                              >
                                <span className="text-label-md font-body font-bold">{item}</span>
                                <button
                                  type="button"
                                  aria-label={`Hapus ${item} dari C`}
                                  onClick={() => removeMember('C', item)}
                                  className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-[#FECDD3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
                                >
                                  <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                    close
                                  </span>
                                </button>
                              </motion.span>
                            ))}
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.button
                        key="add-c-btn"
                        type="button"
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={NB_QUICK_TRANSITION}
                        onClick={() => handleSetCountChange(3)}
                        className="inline-flex items-center justify-center gap-xs min-h-[44px] px-lg py-sm rounded-lg bg-[#FFF9E6] hover:bg-[#A3E635] text-black border-[2.5px] border-dashed border-black font-headline font-black text-label-lg transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          add_circle_outline
                        </span>
                        <span>Tambah Himpunan C (Maks. 3 Himpunan)</span>
                      </motion.button>
                    )}
                  </AnimatePresence>

                  {/* Area Alert Validasi */}
                  <AnimatePresence>
                    {validationMessage && (
                      <motion.div
                        key="validation-alert-anggota"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={NB_QUICK_TRANSITION}
                        className="p-md rounded-lg bg-[#FECDD3] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-sm"
                      >
                        <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                          error
                        </span>
                        <p className="font-body font-bold text-body-md text-black text-pretty">
                          {validationMessage}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ) : (
                /* Panel Mode Kardinalitas */
                <motion.div
                  key="mode-kardinalitas-panel"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={NB_QUICK_TRANSITION}
                  className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-sm">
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
                    {isThreeSets && (
                      <label className="flex flex-col gap-xs">
                        <span className="font-math font-bold text-label-md text-black">n(C)</span>
                        <input
                          type="number"
                          min={0}
                          value={config.cardNc}
                          onChange={(e) =>
                            onChangeConfig({ ...config, cardNc: Math.max(0, parseInt(e.target.value || '0', 10)) })
                          }
                          className="min-h-[44px] px-md py-sm rounded-md bg-[#DCFCE7] border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                        />
                      </label>
                    )}
                    <label className="flex flex-col gap-xs">
                      <span className="font-math font-bold text-label-md text-black">n(A ∩ B)</span>
                      <input
                        type="number"
                        min={0}
                        value={config.cardNab}
                        onChange={(e) =>
                          onChangeConfig({ ...config, cardNab: Math.max(0, parseInt(e.target.value || '0', 10)) })
                        }
                        className="min-h-[44px] px-md py-sm rounded-md bg-[#F472B6]/35 border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                      />
                    </label>
                    {isThreeSets && (
                      <>
                        <label className="flex flex-col gap-xs">
                          <span className="font-math font-bold text-label-md text-black">n(A ∩ C)</span>
                          <input
                            type="number"
                            min={0}
                            value={config.cardNac}
                            onChange={(e) =>
                              onChangeConfig({
                                ...config,
                                cardNac: Math.max(0, parseInt(e.target.value || '0', 10)),
                              })
                            }
                            className="min-h-[44px] px-md py-sm rounded-md bg-[#F472B6]/35 border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                          />
                        </label>
                        <label className="flex flex-col gap-xs">
                          <span className="font-math font-bold text-label-md text-black">n(B ∩ C)</span>
                          <input
                            type="number"
                            min={0}
                            value={config.cardNbc}
                            onChange={(e) =>
                              onChangeConfig({
                                ...config,
                                cardNbc: Math.max(0, parseInt(e.target.value || '0', 10)),
                              })
                            }
                            className="min-h-[44px] px-md py-sm rounded-md bg-[#F472B6]/35 border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                          />
                        </label>
                        <label className="flex flex-col gap-xs">
                          <span className="font-math font-bold text-label-md text-black">n(A ∩ B ∩ C)</span>
                          <input
                            type="number"
                            min={0}
                            value={config.cardNabc}
                            onChange={(e) =>
                              onChangeConfig({
                                ...config,
                                cardNabc: Math.max(0, parseInt(e.target.value || '0', 10)),
                              })
                            }
                            className="min-h-[44px] px-md py-sm rounded-md bg-[#FFEE32] border-[2.5px] border-black text-body-md font-math font-bold tabular-nums focus:outline-none"
                          />
                        </label>
                      </>
                    )}
                  </div>

                  <p className="font-body text-body-md text-black/80 text-pretty">
                    Mode Kardinalitas menampilkan jumlah elemen di setiap wilayah tanpa nama anggota fiktif.
                  </p>
                  <AnimatePresence>
                    {validationMessage && (
                      <motion.div
                        key="validation-alert-card"
                        role="alert"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={NB_QUICK_TRANSITION}
                        className="p-md rounded-lg bg-[#FECDD3] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-sm"
                      >
                        <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                          error
                        </span>
                        <p className="font-body font-bold text-body-md text-black text-pretty">
                          {validationMessage}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
              </AnimatePresence>
            </section>

            {/* KOLOM KANAN: Visualisasi, Operasi, Hasil, Status & Prediksi */}
            <section aria-label="Visualisasi diagram dan hasil operasi" className="lg:col-span-7 flex flex-col gap-lg min-w-0">
              {/* Panel Pilihan Operasi (Toggleable, Unselected by Default) */}
              <OperationSelector
                setCount={config.setCount}
                operations={activeOperations}
                selectedOp={config.op}
                onToggleOperation={handleToggleOperation}
              />

              {/* Area Diagram Venn SVG */}
              <div data-gsap-card className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg md:p-xl flex flex-col gap-md">
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <h2 className="font-headline font-black text-title-md text-black">Visualisasi Diagram Venn</h2>
                  <div className="flex flex-wrap items-center gap-md text-label-md font-label font-extrabold text-black">
                    {config.op === null && (
                      <span className="inline-flex items-center gap-xs">
                        <span
                          className="w-4 h-4 rounded-sm border-2 border-black inline-block"
                          style={{ backgroundColor: 'var(--venn-inter-tint)' }}
                          aria-hidden="true"
                        />
                        Area Irisan
                      </span>
                    )}
                    <span className="inline-flex items-center gap-xs">
                      <span
                        className="w-4 h-4 rounded-sm border-2 border-black inline-block"
                        style={{
                          backgroundColor: 'var(--venn-shade-bg)',
                          backgroundImage:
                            'repeating-linear-gradient(45deg, transparent, transparent 2px, var(--venn-hatch-stroke) 2px, var(--venn-hatch-stroke) 4px)',
                        }}
                        aria-hidden="true"
                      />
                      Daerah Diarsir
                    </span>
                    <span className="inline-flex items-center gap-xs">
                      <span
                        className="w-4 h-4 rounded-sm bg-white border-2 border-black inline-block"
                        aria-hidden="true"
                      />
                      Tidak Dipilih
                    </span>
                  </div>
                </div>

                <div className="relative bg-[#FFFDF5] border-[2.5px] border-black rounded-lg p-sm md:p-md flex flex-col gap-xs">
                  <VennDiagramSvg
                    setCount={config.setCount}
                    mode={config.mode}
                    highlightOp={config.op ?? 'none'}
                    semestaCount={semestaCountDisplay}
                    labelA={config.labelA}
                    labelB={config.labelB}
                    labelC={config.labelC}
                    aOnlyLines={
                      config.mode === 'anggota'
                        ? isThreeSets
                          ? aOnly3
                          : aOnly2
                        : [String(cardAOnly)]
                    }
                    interLines={
                      config.mode === 'anggota'
                        ? isThreeSets
                          ? abOnly3
                          : inter2
                        : [String(isThreeSets ? cardAbOnly : config.cardNab)]
                    }
                    bOnlyLines={
                      config.mode === 'anggota'
                        ? isThreeSets
                          ? bOnly3
                          : bOnly2
                        : [String(cardBOnly)]
                    }
                    cOnlyLines={config.mode === 'anggota' ? cOnly3 : [String(cardCOnly)]}
                    acOnlyLines={config.mode === 'anggota' ? acOnly3 : [String(cardAcOnly)]}
                    bcOnlyLines={config.mode === 'anggota' ? bcOnly3 : [String(cardBcOnly)]}
                    abcLines={config.mode === 'anggota' ? abc3 : [String(cardAbc)]}
                    outsideText={
                      config.mode === 'anggota'
                        ? outside.length > 0
                          ? `Di luar himpunan: ${outside.join(', ')}`
                          : undefined
                        : `Di luar himpunan: ${cardOutside}`
                    }
                    onRegionClick={handleVennRegionClick}
                    onRegionHover={setHoveredRegion}
                  />

                  <AnimatePresence>
                    {hoveredRegionDetails && (
                      <motion.div
                        key={`venn-tip-${hoveredRegion}`}
                        role="status"
                        initial={{ opacity: 0, y: 5, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.96 }}
                        transition={{ duration: 0.13, ease: NB_EASE }}
                        className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 z-20 w-[calc(100%-24px)] max-w-[340px] px-3 py-2 rounded-lg bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[4px_4px_0px_#000] flex flex-col gap-0.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-headline font-black text-label-md text-black truncate">
                            {hoveredRegionDetails.title}
                          </span>
                          <span className="font-label font-bold text-[11px] text-black/75 shrink-0">
                            {hoveredRegionDetails.hint}
                          </span>
                        </div>
                        <p className="font-math font-bold text-label-md text-black break-words">
                          {hoveredRegionDetails.value}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <span className="font-label font-semibold text-label-sm text-black/70 text-center">
                    Tip: Arahkan kursor atau klik langsung area A, B{isThreeSets ? ', C' : ''}, atau bagian irisan pada diagram.
                  </span>
                </div>
              </div>

              {/* Panel Hasil Operasi */}
              <article data-gsap-card className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md">
                <header className="flex flex-wrap items-center justify-between gap-sm">
                  <h2 className="font-headline font-black text-title-lg text-black">Hasil Operasi</h2>
                  <AnimatePresence mode="wait" initial={false}>
                    {opMeta ? (
                      <motion.span
                        key={`res-badge-${config.op}-${config.mode}-${resArr.length}-${cardResult}`}
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.13, ease: NB_EASE }}
                        className="px-md py-xs rounded-full bg-[#A3E635] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-math font-bold text-math-md tabular-nums"
                      >
                        {config.mode === 'anggota'
                          ? `n(${opMeta.symbol}) = ${resArr.length}`
                          : `Kardinalitas: ${cardResult}`}
                      </motion.span>
                    ) : (
                      <motion.span
                        key="res-badge-idle"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.13, ease: NB_EASE }}
                        className="px-md py-xs rounded-full bg-[#FFF9E6] border-2 border-black text-black font-label font-extrabold text-label-md"
                      >
                        Menunggu Pilihan Operasi
                      </motion.span>
                    )}
                  </AnimatePresence>
                </header>

                <AnimatePresence mode="wait" initial={false}>
                  {opMeta ? (
                    <motion.div
                      key={`op-result-${config.op}-${config.setCount}`}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={NB_QUICK_TRANSITION}
                      className="p-lg rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-xs"
                    >
                      <p className="font-math font-bold text-math-lg text-black tabular-nums break-words">
                        {config.mode === 'anggota'
                          ? resArr.length > 0
                            ? `${opMeta.symbol} = {${resArr.join(', ')}}`
                            : `${opMeta.symbol} = ∅`
                          : `n(${opMeta.symbol}) = ${cardResult}`}
                      </p>
                      <p className="font-body font-medium text-body-md text-black text-pretty">{opMeta.desc}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="op-result-idle"
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={NB_QUICK_TRANSITION}
                      className="p-lg rounded-lg bg-[#FFF9E6] border-[2.5px] border-black flex items-start gap-sm"
                    >
                      <span className="material-symbols-outlined text-[20px] text-black shrink-0" aria-hidden="true">
                        touch_app
                      </span>
                      <p className="font-body font-medium text-body-md text-black text-pretty">
                        Belum ada operasi yang dipilih. Klik salah satu tombol pada panel{' '}
                        <strong>Pilih Operasi Himpunan</strong> untuk mengarsir wilayah dan melihat hasilnya.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>

              {/* Panel Deteksi Real-Time Himpunan Bagian (Subset) */}
              <section
                data-gsap-card
                aria-label="Status relasi himpunan bagian"
                className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-sm">
                  <div className="flex items-center gap-sm min-w-0">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-[#FFEE32] border-2 border-black shrink-0">
                      <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                        join_inner
                      </span>
                    </span>
                    <h2 className="font-headline font-black text-title-lg text-black">
                      Cek Relasi Himpunan Bagian (Subset)
                    </h2>
                  </div>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={
                        cardinalityError
                          ? 'err'
                          : !isThreeSets
                          ? subsetRelations[0]?.badgeText ?? 'none'
                          : `${activeSubsetCount}`
                      }
                      initial={{ opacity: 0, y: -3, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 3, scale: 0.96 }}
                      transition={{ duration: 0.14, ease: NB_EASE }}
                      className={`px-md py-xs rounded-full border-2 border-black font-label font-extrabold text-label-md text-black ${
                        cardinalityError
                          ? 'bg-[#FECDD3] shadow-[2px_2px_0px_#000]'
                          : activeSubsetCount > 0
                          ? 'bg-[#A3E635] shadow-[2px_2px_0px_#000]'
                          : 'bg-[#FFF9E6]'
                      }`}
                    >
                      {cardinalityError
                        ? 'Menunggu Input Valid'
                        : !isThreeSets
                        ? subsetRelations[0]?.badgeText
                        : activeSubsetCount > 0
                        ? `${activeSubsetCount} Relasi Subset Terdeteksi`
                        : 'Tidak Ada Relasi Subset'}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {cardinalityError ? (
                  <div className="p-md rounded-lg bg-[#FECDD3] border-[2.5px] border-black flex items-start gap-sm">
                    <span className="material-symbols-outlined text-[18px] text-black shrink-0" aria-hidden="true">
                      info
                    </span>
                    <p className="font-body font-medium text-body-md text-black text-pretty">
                      Perbaiki nilai kardinalitas di panel kiri agar relasi himpunan bagian dapat dievaluasi secara otomatis.
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-sm">
                    {subsetRelations.map((rel) => (
                      <motion.div
                        layout="position"
                        key={rel.key}
                        transition={NB_SPRING}
                        className={`p-md rounded-lg ${rel.cardBgClass} border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-xs transition-colors duration-state-change`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-xs">
                          <span className="font-headline font-black text-label-lg text-black">
                            {rel.pairLabel}
                          </span>
                          <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                              key={`${rel.key}-${rel.badgeText}`}
                              initial={{ opacity: 0, scale: 0.92 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.92 }}
                              transition={{ duration: 0.13, ease: NB_EASE }}
                              className={`px-sm py-0.5 rounded-full ${rel.badgeBgClass} border-2 border-black font-math font-bold text-math-md text-black`}
                            >
                              {rel.badgeText}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                        <p className="font-math font-bold text-math-md text-black break-words">
                          {rel.formulaText}
                        </p>
                        <p className="font-body font-medium text-body-md text-black/85 text-pretty">
                          {rel.explanation}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </section>

              {/* Panel Penjelasan Status Keanggotaan */}
              <section className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-xl flex flex-col gap-md">
                <h2 className="font-headline font-black text-title-lg text-black">
                  {config.mode === 'anggota'
                    ? `Status Keanggotaan Semesta (S = ${effS.length})`
                    : `Ringkasan Kardinalitas Wilayah Semesta (S = ${config.cardNs})`}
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
                            const inC = isThreeSets && config.setC.includes(member);

                            let pos = isThreeSets ? 'Di luar A, B, dan C' : 'Di luar A dan B';
                            if (isThreeSets) {
                              if (inA && inB && inC) pos = 'Irisan A, B, dan C (A ∩ B ∩ C)';
                              else if (inA && inB) pos = 'Irisan A dan B saja';
                              else if (inA && inC) pos = 'Irisan A dan C saja';
                              else if (inB && inC) pos = 'Irisan B dan C saja';
                              else if (inA) pos = 'Anggota A saja';
                              else if (inB) pos = 'Anggota B saja';
                              else if (inC) pos = 'Anggota C saja';
                            } else {
                              if (inA && inB) pos = 'Anggota A dan B (Irisan)';
                              else if (inA) pos = 'Anggota A saja';
                              else if (inB) pos = 'Anggota B saja';
                            }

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
                            {isThreeSets ? 'Anggota A saja (A − (B ∪ C))' : 'Anggota A saja (A − B)'}
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {cardAOnly}
                          </td>
                        </tr>
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            {isThreeSets ? 'Anggota B saja (B − (A ∪ C))' : 'Anggota B saja (B − A)'}
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {cardBOnly}
                          </td>
                        </tr>
                        {isThreeSets && (
                          <tr className="bg-white">
                            <td className="py-sm px-md font-body text-body-md text-black font-bold">
                              Anggota C saja (C − (A ∪ B))
                            </td>
                            <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                              {cardCOnly}
                            </td>
                          </tr>
                        )}
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            {isThreeSets ? 'Irisan A dan B saja' : 'Irisan A dan B (A ∩ B)'}
                          </td>
                          <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                            {isThreeSets ? cardAbOnly : cardAbOnly}
                          </td>
                        </tr>
                        {isThreeSets && (
                          <>
                            <tr className="bg-white">
                              <td className="py-sm px-md font-body text-body-md text-black font-bold">
                                Irisan A dan C saja
                              </td>
                              <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                                {cardAcOnly}
                              </td>
                            </tr>
                            <tr className="bg-white">
                              <td className="py-sm px-md font-body text-body-md text-black font-bold">
                                Irisan B dan C saja
                              </td>
                              <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                                {cardBcOnly}
                              </td>
                            </tr>
                            <tr className="bg-white">
                              <td className="py-sm px-md font-body text-body-md text-black font-bold">
                                Irisan ketiga himpunan (A ∩ B ∩ C)
                              </td>
                              <td className="py-sm px-md font-math font-bold text-math-md text-black text-right tabular-nums">
                                {cardAbc}
                              </td>
                            </tr>
                          </>
                        )}
                        <tr className="bg-white">
                          <td className="py-sm px-md font-body text-body-md text-black font-bold">
                            {isThreeSets ? 'Di luar A, B, dan C' : 'Di luar A dan B ((A ∪ B)ᶜ)'}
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

            </section>
          </div>
        </div>
      </main>

      {/* Pop-up Petunjuk Penggunaan Simulator (khusus halaman Simulator, klik di luar untuk menutup) */}
      <Modal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        titleId="guide-modal-title"
        title="Petunjuk Penggunaan Simulator"
        subtitle="Panduan cepat mengeksplorasi Diagram Venn BayanSet"
        icon="help"
        iconBgClass="bg-[#FFEE32]"
        closeLabel="Tutup petunjuk"
        maxWidthClass="max-w-[600px]"
        footer={
          <>
            <span className="font-label font-semibold text-label-sm text-black/75 text-pretty min-w-0 flex-1">
              Tip: Klik area gelap di luar kotak ini untuk menutup.
            </span>
            <button
              type="button"
              onClick={() => setGuideOpen(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-xl py-sm rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              Mengerti
            </button>
          </>
        }
      >
        <div className="w-full p-3.5 rounded-lg bg-[#FEF08A] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-2.5 mb-3">
          <span className="material-symbols-outlined text-[18px] text-black shrink-0 mt-0.5" aria-hidden="true">
            auto_stories
          </span>
          <p className="font-body font-medium text-body-md text-black leading-[1.55] text-pretty min-w-0 flex-1">
            <strong>Penguatan &amp; Ulasan Konsep:</strong> BayanSet dirancang untuk mengulas kembali konsep inti himpunan secara fleksibel, tidak terikat jumlah pertemuan kelas tertentu.
          </p>
        </div>

        <ol className="w-full flex flex-col gap-3">
          <li className="w-full p-4 rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#FFEE32] border-2 border-black font-headline font-black text-label-md shrink-0 mt-0.5">
              1
            </span>
            <div className="font-body text-body-md text-black leading-[1.6] text-pretty min-w-0 flex-1">
              <strong>Pilih Mode &amp; Jumlah Himpunan:</strong> Gunakan <em>Mode Anggota</em> untuk memasukkan nama/angka anggota, atau <em>Mode Kardinalitas</em> untuk memasukkan jumlah elemen saja. Anda bisa memilih <strong>2 Himpunan</strong> (default) atau <strong>3 Himpunan</strong> (maksimal 3).
            </div>
          </li>
          <li className="w-full p-4 rounded-lg bg-[#BAE6FD]/50 border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#BAE6FD] border-2 border-black font-headline font-black text-label-md shrink-0 mt-0.5">
              2
            </span>
            <div className="font-body text-body-md text-black leading-[1.6] text-pretty min-w-0 flex-1">
              <strong>Atur Anggota atau Buat Preset:</strong> Tambah/hapus anggota langsung di panel kiri, pilih skenario cepat, atau klik tombol <strong>Buat Preset</strong> untuk membuat skenario himpunan dan Semesta (S) buatan Anda sendiri.
            </div>
          </li>
          <li className="w-full p-4 rounded-lg bg-[#DCFCE7]/70 border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#A3E635] border-2 border-black font-headline font-black text-label-md shrink-0 mt-0.5">
              3
            </span>
            <div className="font-body text-body-md text-black leading-[1.6] text-pretty min-w-0 flex-1">
              <strong>Klik Operasi untuk Mengarsir (Toggle):</strong> Secara awal belum ada operasi yang dipilih. Klik satu operasi (seperti <em>Gabungan</em> atau <em>Irisan</em>) untuk menyorot daerah hasil dengan arsiran seragam. Klik tombol yang sama lagi untuk membatalkan pilihan.
            </div>
          </li>
          <li className="w-full p-4 rounded-lg bg-[#FCE7F3] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#F472B6] border-2 border-black font-headline font-black text-label-md shrink-0 mt-0.5">
              4
            </span>
            <div className="font-body text-body-md text-black leading-[1.6] text-pretty min-w-0 flex-1">
              <strong>Ekspor &amp; Bagikan Konfigurasi:</strong> Klik tombol <strong>Ekspor / Bagikan</strong> di bagian atas untuk mengunduh konfigurasi himpunan sebagai file <strong>JSON</strong> atau menyalin <strong>Tautan Berbagi</strong> agar dapat dibuka kembali persis seperti pengaturan Anda.
            </div>
          </li>
        </ol>
      </Modal>

      {/* Modal Form Interaktif "Buat Preset" Mandiri */}
      <Modal
        isOpen={presetModalOpen}
        onClose={() => setPresetModalOpen(false)}
        titleId="preset-modal-title"
        title="Buat Preset Mandiri"
        subtitle="Masukkan anggota Semesta (S) dan 2 atau 3 himpunan pilihan Anda."
        icon="tune"
        iconBgClass="bg-[#F472B6]"
        closeLabel="Tutup form preset"
        maxWidthClass="max-w-[640px]"
      >
        <form onSubmit={handleSaveCustomPreset} className="w-full flex flex-col gap-4">
          {/* Nama Preset */}
          <label className="w-full flex flex-col gap-1.5">
            <span className="font-headline font-black text-label-lg text-black">Nama Preset</span>
            <input
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              placeholder="Contoh: Preset Kelas VII-A"
              className="w-full min-h-[44px] px-3 py-2 rounded-md bg-white border-[2.5px] border-black text-body-md font-semibold text-black focus:bg-[#FFF9E6] focus:outline-none"
            />
          </label>

          {/* Pilihan Jumlah Himpunan (Default 2, Maks 3) */}
          <div className="w-full flex flex-col gap-1.5">
            <span className="font-headline font-black text-label-lg text-black">
              Jumlah Himpunan pada Diagram (Default 2, Maksimal 3)
            </span>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-md bg-[#FFF9E6] border-[2.5px] border-black">
              <button
                type="button"
                aria-pressed={presetSetCount === 2}
                onClick={() => setPresetSetCount(2)}
                className={`w-full min-h-[40px] px-3 py-1.5 rounded-sm border-2 font-headline font-extrabold text-label-md transition-all ${
                  presetSetCount === 2
                    ? 'bg-[#FFEE32] border-black text-black shadow-[2px_2px_0px_#000]'
                    : 'border-transparent text-black hover:bg-white'
                }`}
              >
                2 Himpunan (A, B)
              </button>
              <button
                type="button"
                aria-pressed={presetSetCount === 3}
                onClick={() => setPresetSetCount(3)}
                className={`w-full min-h-[40px] px-3 py-1.5 rounded-sm border-2 font-headline font-extrabold text-label-md transition-all ${
                  presetSetCount === 3
                    ? 'bg-[#A3E635] border-black text-black shadow-[2px_2px_0px_#000]'
                    : 'border-transparent text-black hover:bg-white'
                }`}
              >
                3 Himpunan (A, B, C)
              </button>
            </div>
          </div>

          {/* Himpunan A & B */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="w-full p-4 rounded-lg bg-[#BAE6FD] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-3 min-w-0">
              <label className="w-full flex flex-col gap-1">
                <span className="font-headline font-black text-label-md text-black">Label Himpunan A</span>
                <input
                  type="text"
                  value={presetLabelA}
                  onChange={(e) => setPresetLabelA(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-1.5 rounded-md bg-white border-2 border-black text-body-md font-bold text-black focus:bg-[#FFF9E6] focus:outline-none"
                />
              </label>
              <label className="w-full flex flex-col gap-1">
                <span className="font-headline font-black text-label-md text-black">
                  Anggota A (pisahkan koma)
                </span>
                <input
                  type="text"
                  value={presetMembersA}
                  onChange={(e) => setPresetMembersA(e.target.value)}
                  placeholder="Contoh: 1, 2, 3"
                  className="w-full min-h-[42px] px-3 py-1.5 rounded-md bg-white border-2 border-black text-body-md font-medium text-black focus:bg-[#FFF9E6] focus:outline-none"
                />
              </label>
            </div>

            <div className="w-full p-4 rounded-lg bg-[#FEF08A] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-3 min-w-0">
              <label className="w-full flex flex-col gap-1">
                <span className="font-headline font-black text-label-md text-black">Label Himpunan B</span>
                <input
                  type="text"
                  value={presetLabelB}
                  onChange={(e) => setPresetLabelB(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-1.5 rounded-md bg-white border-2 border-black text-body-md font-bold text-black focus:bg-[#FFF9E6] focus:outline-none"
                />
              </label>
              <label className="w-full flex flex-col gap-1">
                <span className="font-headline font-black text-label-md text-black">
                  Anggota B (pisahkan koma)
                </span>
                <input
                  type="text"
                  value={presetMembersB}
                  onChange={(e) => setPresetMembersB(e.target.value)}
                  placeholder="Contoh: 3, 4, 5"
                  className="w-full min-h-[42px] px-3 py-1.5 rounded-md bg-white border-2 border-black text-body-md font-medium text-black focus:bg-[#FFF9E6] focus:outline-none"
                />
              </label>
            </div>
          </div>

          {/* Himpunan C (jika dipilih 3 himpunan) */}
          {presetSetCount === 3 && (
            <div className="w-full p-4 rounded-lg bg-[#DCFCE7] border-[2.5px] border-black shadow-[3px_3px_0px_#000] grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <label className="w-full flex flex-col gap-1">
                <span className="font-headline font-black text-label-md text-black">Label Himpunan C</span>
                <input
                  type="text"
                  value={presetLabelC}
                  onChange={(e) => setPresetLabelC(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-1.5 rounded-md bg-white border-2 border-black text-body-md font-bold text-black focus:bg-[#FFF9E6] focus:outline-none"
                />
              </label>
              <label className="w-full flex flex-col gap-1">
                <span className="font-headline font-black text-label-md text-black">
                  Anggota C (pisahkan koma)
                </span>
                <input
                  type="text"
                  value={presetMembersC}
                  onChange={(e) => setPresetMembersC(e.target.value)}
                  placeholder="Contoh: 2, 5, 6"
                  className="w-full min-h-[42px] px-3 py-1.5 rounded-md bg-white border-2 border-black text-body-md font-medium text-black focus:bg-[#FFF9E6] focus:outline-none"
                />
              </label>
            </div>
          )}

          {/* Himpunan Semesta (S) */}
          <div className="w-full p-4 rounded-lg bg-[#FFFDF5] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-2.5">
            <div className="w-full flex flex-wrap items-center justify-between gap-2">
              <span className="font-headline font-black text-label-md text-black">
                Anggota Himpunan Semesta (S)
              </span>
              <div className="inline-flex gap-1 p-1 rounded-md bg-[#FFF9E6] border-2 border-black">
                <button
                  type="button"
                  onClick={() => setPresetSemestaMode('auto')}
                  className={`px-3 py-1 rounded-sm border font-headline font-extrabold text-label-sm transition-colors ${
                    presetSemestaMode === 'auto'
                      ? 'bg-[#FFEE32] border-black text-black'
                      : 'border-transparent text-black hover:bg-white'
                  }`}
                >
                  Otomatis
                </button>
                <button
                  type="button"
                  onClick={() => setPresetSemestaMode('manual')}
                  className={`px-3 py-1 rounded-sm border font-headline font-extrabold text-label-sm transition-colors ${
                    presetSemestaMode === 'manual'
                      ? 'bg-[#FFEE32] border-black text-black'
                      : 'border-transparent text-black hover:bg-white'
                  }`}
                >
                  Manual
                </button>
              </div>
            </div>
            <input
              type="text"
              disabled={presetSemestaMode === 'auto'}
              value={presetMembersS}
              onChange={(e) => setPresetMembersS(e.target.value)}
              placeholder={
                presetSemestaMode === 'auto'
                  ? 'Otomatis berisi semua anggota himpunan yang diinput'
                  : 'Contoh: 1, 2, 3, 4, 5, 6, 7'
              }
              className={`w-full min-h-[42px] px-3 py-1.5 rounded-md border-2 border-black text-body-md font-medium ${
                presetSemestaMode === 'auto'
                  ? 'bg-black/5 text-black/50 cursor-not-allowed'
                  : 'bg-white text-black focus:bg-[#FFF9E6] focus:outline-none'
              }`}
            />
            <span className="font-label font-semibold text-label-sm text-black/75 leading-relaxed">
              Anggota dari A, B{presetSetCount === 3 ? ', dan C' : ''} otomatis tergabung ke dalam Semesta S.
            </span>
          </div>

          {presetError && (
            <div role="alert" className="w-full p-3 rounded-md bg-[#FECDD3] border-2 border-black font-bold text-body-md text-black">
              {presetError}
            </div>
          )}

          <div className="w-full flex flex-wrap items-center justify-end gap-3 pt-3 border-t-[2.5px] border-black">
            <button
              type="button"
              onClick={() => setPresetModalOpen(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-white text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:bg-[#BAE6FD] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              Batal
            </button>
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-md bg-[#A3E635] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                check_circle
              </span>
              <span>Simpan &amp; Terapkan Preset</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* Modal Ekspor JSON & Tautan Berbagi Simulator */}
      <Modal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        titleId="share-modal-title"
        title="Ekspor & Bagikan Konfigurasi"
        subtitle="Simpan anggota himpunan dan operasi aktif sebagai file JSON atau tautan berbagi."
        icon="ios_share"
        iconBgClass="bg-[#A3E635]"
        closeLabel="Tutup dialog ekspor dan berbagi"
        maxWidthClass="max-w-[600px]"
        footer={
          <>
            <span className="font-label font-semibold text-label-sm text-black/75 text-pretty min-w-0 flex-1">
              Tautan encoding menyimpan seluruh anggota, label, mode, dan operasi yang sedang dipilih.
            </span>
            <button
              type="button"
              onClick={() => setShareModalOpen(false)}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-md bg-white text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:bg-[#BAE6FD] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              Tutup
            </button>
          </>
        }
      >
        <div className="w-full flex flex-col gap-4">
          {/* Opsi 1: Tautan Berbagi */}
          <div className="w-full p-4 rounded-lg bg-[#BAE6FD]/50 border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline font-black text-title-md text-black">
                1. Tautan Berbagi (Shareable Link)
              </h3>
              <p className="font-body text-body-md text-black/80 text-pretty">
                Siapa saja yang membuka tautan ini akan langsung melihat susunan himpunan dan operasi yang sama.
              </p>
            </div>
            <div className="w-full flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                readOnly
                aria-label="Tautan konfigurasi simulator"
                value={shareableUrl}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full flex-1 min-w-0 min-h-[44px] px-3 py-2 rounded-md bg-white border-2 border-black font-math text-math-md text-black focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopyShareLink}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-md border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg whitespace-nowrap hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all ${
                  copiedLink ? 'bg-[#FFEE32] text-black' : 'bg-[#A3E635] text-black'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {copiedLink ? 'check' : 'content_copy'}
                </span>
                <span>{copiedLink ? 'Tersalin!' : 'Salin Tautan'}</span>
              </button>
            </div>
          </div>

          {/* Opsi 2: File JSON */}
          <div className="w-full p-4 rounded-lg bg-[#FFF9E6] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline font-black text-title-md text-black">
                2. File Konfigurasi JSON
              </h3>
              <p className="font-body text-body-md text-black/80 text-pretty">
                Unduh sebagai cadangan lokal (.json) atau muat kembali file JSON yang pernah diekspor sebelumnya.
              </p>
            </div>
            <div className="w-full flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-[#FFEE32] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  download
                </span>
                <span>Unduh File JSON</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-md bg-white text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-black text-label-lg hover:bg-[#BAE6FD] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  upload_file
                </span>
                <span>Muat File JSON</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportJsonFile}
                className="hidden"
                aria-hidden="true"
              />
            </div>
          </div>

          {shareNotice && (
            <div
              role="status"
              className={`w-full p-3 rounded-md border-2 border-black font-body font-bold text-body-md text-black ${
                shareNotice.tone === 'success' ? 'bg-[#A3E635]' : 'bg-[#FECDD3]'
              }`}
            >
              {shareNotice.text}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}

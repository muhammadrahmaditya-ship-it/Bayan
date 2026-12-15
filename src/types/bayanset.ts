export type AppPage = 'beranda' | 'materi' | 'simulator' | 'kuis' | 'hasil-kuis' | 'tentang';

export type SetOperation =
  | 'union'
  | 'inter'
  | 'diffAB'
  | 'diffBA'
  | 'diffCA'
  | 'compA'
  | 'compB'
  | 'compC';

export type SimulatorMode = 'anggota' | 'kardinalitas';
export type SemestaMode = 'auto' | 'manual';

export interface SimulatorConfig {
  setCount: 2 | 3;
  mode: SimulatorMode;
  semestaMode: SemestaMode;
  op: SetOperation | null;
  setA: string[];
  setB: string[];
  setC: string[];
  setS: string[];
  labelA: string;
  labelB: string;
  labelC: string;
  cardNs: number;
  cardNa: number;
  cardNb: number;
  cardNc: number;
  cardNab: number;
  cardNac: number;
  cardNbc: number;
  cardNabc: number;
  activePresetId: string | null;
}

export interface SimulatorPreset {
  id: string;
  chipLabel: string;
  title: string;
  isCustom?: boolean;
  setCount: 2 | 3;
  mode: SimulatorMode;
  semestaMode: SemestaMode;
  op: SetOperation | null;
  labelA: string;
  labelB: string;
  labelC?: string;
  setA: string[];
  setB: string[];
  setC?: string[];
  setS: string[];
  cardNs: number;
  cardNa: number;
  cardNb: number;
  cardNc?: number;
  cardNab: number;
  cardNac?: number;
  cardNbc?: number;
  cardNabc?: number;
}

export interface QuickCheckQuestion {
  id: string;
  prompt: string;
  options: { value: string; label: string }[];
  correctValue: string;
}

export interface SubmateriItem {
  id: number;
  groupNumber: number;
  groupTitle: string;
  shortTitle: string;
  title: string;
  notationBadge: string;
  learningObjective: string;
  conceptLead: string;
  conceptDetail: string;
  mathNotation: string;
  mathReadAs: string;
  notationBreakdown?: {
    symbol: string;
    title: string;
    description: string;
    bgClass: string;
  }[];
  edgeCaseNotes?: string[];
  exampleIntro: string;
  exampleSetA: string;
  exampleSetB: string;
  exampleResultTitle: string;
  exampleResultDetail: string;
  diagramCaption: string;
  diagramConfig: {
    highlightOp: SetOperation | 'subset' | 'basic';
    labelA: string;
    labelB: string;
    aOnly: string[];
    inter: string[];
    bOnly: string[];
    outside: string[];
  };
  simulatorLaunch: Partial<SimulatorConfig>;
  islamicTitle: string;
  islamicStory: string;
  islamicDalil?: {
    reference: string;
    arabic: string;
    translation: string;
    connection: string;
  };
  islamicValueTitle: string;
  islamicValueDesc: string;
  islamicSource: string;
  quickCheck: [QuickCheckQuestion, QuickCheckQuestion];
  quickCheckSuccessFeedback: string;
  quickCheckReviewFeedback: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  subtopicGroup: string;
  recommendedSubmateriId: number;
  type: 'Pilihan Ganda' | 'Benar / Salah';
  prompt: string;
  context: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizAnswerState {
  selected: number | null;
  checked: boolean;
}

export interface QuizSubtopicMastery {
  subtopic: string;
  correctCount: number;
  totalCount: number;
  percentage: number;
  recommendedSubmateriId: number;
  recommendationTip: string;
}

export interface QuizAttempt {
  id: string;
  completedAt: string;
  scorePercent: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  answers: Record<number, number>;
  mastery: QuizSubtopicMastery[];
}

export interface BayanSetProgress {
  completedSubmateriIds: number[];
  lastVisitedSubmateriId: number;
}

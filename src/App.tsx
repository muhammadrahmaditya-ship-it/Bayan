import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { MobileBottomTabBar } from './components/MobileBottomTabBar';
import { Navbar } from './components/Navbar';
import { DEFAULT_SIMULATOR_CONFIG, SIMULATOR_PRESETS } from './data/simulatorPresets';
import { BerandaPage } from './pages/BerandaPage';
import { HasilKuisPage } from './pages/HasilKuisPage';
import { KuisPage } from './pages/KuisPage';
import { MateriPage } from './pages/MateriPage';
import { SimulatorPage } from './pages/SimulatorPage';
import { TentangPage } from './pages/TentangPage';
import type {
  AppPage,
  BayanSetProgress,
  QuizAnswerState,
  QuizAttempt,
  SimulatorConfig,
  SimulatorPreset,
} from './types/bayanset';
import {
  clearAllLocalData,
  loadCustomPresets,
  loadProgress,
  loadQuizHistory,
  loadSensoryPrefs,
  loadTheme,
  saveCustomPresets,
  saveProgress,
  saveQuizAttempt,
  saveSensoryPrefs,
  saveTheme,
  type SensoryPrefs,
  type ThemeMode,
} from './utils/storage';
import { feedbackToggleHapticsOn, feedbackToggleSoundOn } from './utils/sensoryFeedback';
import { decodeSimulatorConfigFromHash } from './utils/simulatorShare';
import { useLenisScroll } from './utils/useLenis';

const VALID_PAGES: AppPage[] = ['beranda', 'materi', 'simulator', 'kuis', 'hasil-kuis', 'tentang'];

function parseHashPage(rawHash: string): AppPage {
  const pageToken = rawHash.replace(/^#/, '').split('?')[0] as AppPage;
  return VALID_PAGES.includes(pageToken) ? pageToken : 'beranda';
}

function getInitialSimulatorConfig(): SimulatorConfig {
  return decodeSimulatorConfigFromHash(window.location.hash) ?? DEFAULT_SIMULATOR_CONFIG;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() => parseHashPage(window.location.hash));
  const { scrollToTop } = useLenisScroll(currentPage);
  const [progress, setProgress] = useState<BayanSetProgress>(loadProgress);
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>(loadQuizHistory);
  const [customPresets, setCustomPresets] = useState<SimulatorPreset[]>(loadCustomPresets);
  const [simulatorConfig, setSimulatorConfig] = useState<SimulatorConfig>(getInitialSimulatorConfig);
  const [theme, setTheme] = useState<ThemeMode>(loadTheme);
  const [sensoryPrefs, setSensoryPrefs] = useState<SensoryPrefs>(loadSensoryPrefs);

  // Active Quiz Session State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, QuizAnswerState>>({});
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [latestAttempt, setLatestAttempt] = useState<QuizAttempt | null>(() => {
    const history = loadQuizHistory();
    return history[0] ?? null;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const pageToken = window.location.hash.replace(/^#/, '').split('?')[0] as AppPage;
      if (VALID_PAGES.includes(pageToken)) {
        setCurrentPage(pageToken);
      }
      const sharedConfig = decodeSimulatorConfigFromHash(window.location.hash);
      if (sharedConfig) {
        setSimulatorConfig(sharedConfig);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: AppPage) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    scrollToTop(false);
  };

  const handleSelectSubmateri = (id: number) => {
    const next: BayanSetProgress = {
      ...progress,
      lastVisitedSubmateriId: id,
    };
    setProgress(next);
    saveProgress(next);
    scrollToTop(false);
  };

  const handleMarkCompleted = (id: number) => {
    if (progress.completedSubmateriIds.includes(id)) return;
    const next: BayanSetProgress = {
      ...progress,
      completedSubmateriIds: [...progress.completedSubmateriIds, id].sort((a, b) => a - b),
    };
    setProgress(next);
    saveProgress(next);
  };

  const handleToggleCompleted = (id: number) => {
    const exists = progress.completedSubmateriIds.includes(id);
    const nextIds = exists
      ? progress.completedSubmateriIds.filter((item) => item !== id)
      : [...progress.completedSubmateriIds, id].sort((a, b) => a - b);
    const next: BayanSetProgress = {
      ...progress,
      completedSubmateriIds: nextIds,
    };
    setProgress(next);
    saveProgress(next);
  };

  const handleLaunchPreset = (presetId: string) => {
    const preset = [...SIMULATOR_PRESETS, ...customPresets].find((p) => p.id === presetId);
    if (preset) {
      setSimulatorConfig({
        setCount: preset.setCount,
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
    }
    navigateTo('simulator');
  };

  const handleLaunchSimulatorWithConfig = (partial: Partial<SimulatorConfig>) => {
    setSimulatorConfig((prev) => ({
      ...prev,
      ...partial,
      setCount: partial.setCount ?? 2,
      setA: partial.setA ? [...partial.setA] : prev.setA,
      setB: partial.setB ? [...partial.setB] : prev.setB,
      setC: partial.setC ? [...partial.setC] : prev.setC,
      setS: partial.setS ? [...partial.setS] : prev.setS,
    }));
    navigateTo('simulator');
  };

  const handleAddCustomPreset = (preset: SimulatorPreset) => {
    const updated = [...customPresets, preset];
    setCustomPresets(updated);
    saveCustomPresets(updated);
  };

  const handleDeleteCustomPreset = (presetId: string) => {
    const updated = customPresets.filter((p) => p.id !== presetId);
    setCustomPresets(updated);
    saveCustomPresets(updated);
    if (simulatorConfig.activePresetId === presetId) {
      setSimulatorConfig((prev) => ({ ...prev, activePresetId: null }));
    }
  };

  const handleSelectQuizOption = (questionId: number, optionIdx: number) => {
    setQuizAnswers((prev) => ({
      ...prev,
      [questionId]: { selected: optionIdx, checked: false },
    }));
  };

  const handleCheckQuizQuestion = (questionId: number) => {
    setQuizAnswers((prev) => {
      const current = prev[questionId];
      if (!current || current.selected === null) return prev;
      return {
        ...prev,
        [questionId]: { ...current, checked: true },
      };
    });
  };

  const handleCompleteQuiz = (attempt: QuizAttempt) => {
    const updatedHistory = saveQuizAttempt(attempt);
    setQuizHistory(updatedHistory);
    setLatestAttempt(attempt);
    navigateTo('hasil-kuis');
  };

  const handleRetryQuiz = () => {
    setQuizAnswers({});
    setCurrentQuizIdx(0);
    navigateTo('kuis');
  };

  const handleReviewSubmateri = (submateriId: number) => {
    handleSelectSubmateri(submateriId);
    navigateTo('materi');
  };

  const handleClearLocalData = () => {
    clearAllLocalData();
    setProgress({ completedSubmateriIds: [], lastVisitedSubmateriId: 1 });
    setQuizHistory([]);
    setCustomPresets([]);
    setLatestAttempt(null);
  };

  const handleToggleSound = () => {
    setSensoryPrefs((prev) => {
      const next: SensoryPrefs = { ...prev, soundEnabled: !prev.soundEnabled };
      saveSensoryPrefs(next);
      if (next.soundEnabled) {
        feedbackToggleSoundOn();
      }
      return next;
    });
  };

  const handleToggleHaptics = () => {
    setSensoryPrefs((prev) => {
      const next: SensoryPrefs = { ...prev, hapticsEnabled: !prev.hapticsEnabled };
      saveSensoryPrefs(next);
      if (next.hapticsEnabled) {
        feedbackToggleHapticsOn();
      }
      return next;
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-light-background text-light-on-background font-body">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      {currentPage === 'beranda' && (
        <BerandaPage onNavigate={navigateTo} onLaunchPreset={handleLaunchPreset} />
      )}

      {currentPage === 'materi' && (
        <MateriPage
          activeSubmateriId={progress.lastVisitedSubmateriId}
          completedIds={progress.completedSubmateriIds}
          sensoryPrefs={sensoryPrefs}
          onSelectSubmateri={handleSelectSubmateri}
          onMarkCompleted={handleMarkCompleted}
          onToggleCompleted={handleToggleCompleted}
          onNavigate={navigateTo}
          onLaunchSimulatorWithConfig={handleLaunchSimulatorWithConfig}
        />
      )}

      {currentPage === 'simulator' && (
        <SimulatorPage
          config={simulatorConfig}
          customPresets={customPresets}
          sensoryPrefs={sensoryPrefs}
          onToggleSound={handleToggleSound}
          onToggleHaptics={handleToggleHaptics}
          onChangeConfig={setSimulatorConfig}
          onAddCustomPreset={handleAddCustomPreset}
          onDeleteCustomPreset={handleDeleteCustomPreset}
        />
      )}

      {currentPage === 'kuis' && (
        <KuisPage
          answers={quizAnswers}
          currentIdx={currentQuizIdx}
          hasPreviousAttempt={latestAttempt !== null}
          sensoryPrefs={sensoryPrefs}
          onToggleSound={handleToggleSound}
          onToggleHaptics={handleToggleHaptics}
          onSelectIndex={setCurrentQuizIdx}
          onSelectOption={handleSelectQuizOption}
          onCheckQuestion={handleCheckQuizQuestion}
          onCompleteQuiz={handleCompleteQuiz}
          onViewLastResult={() => navigateTo('hasil-kuis')}
        />
      )}

      {currentPage === 'hasil-kuis' && (
        <HasilKuisPage
          attempt={latestAttempt}
          onRetryQuiz={handleRetryQuiz}
          onReviewSubmateri={handleReviewSubmateri}
          onNavigate={navigateTo}
        />
      )}

      {currentPage === 'tentang' && (
        <TentangPage
          completedCount={progress.completedSubmateriIds.length}
          quizHistory={quizHistory}
          onClearLocalData={handleClearLocalData}
          onNavigate={navigateTo}
        />
      )}

      <Footer onNavigate={navigateTo} />
      <MobileBottomTabBar currentPage={currentPage} onNavigate={navigateTo} />
      </div>
    </MotionConfig>
  );
}

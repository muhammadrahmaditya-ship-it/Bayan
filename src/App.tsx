import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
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
  loadProgress,
  loadQuizHistory,
  saveProgress,
  saveQuizAttempt,
} from './utils/storage';

const VALID_PAGES: AppPage[] = ['beranda', 'materi', 'simulator', 'kuis', 'hasil-kuis', 'tentang'];

function getInitialPage(): AppPage {
  const hash = window.location.hash.replace('#', '') as AppPage;
  return VALID_PAGES.includes(hash) ? hash : 'beranda';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(getInitialPage);
  const [progress, setProgress] = useState<BayanSetProgress>(loadProgress);
  const [quizHistory, setQuizHistory] = useState<QuizAttempt[]>(loadQuizHistory);
  const [simulatorConfig, setSimulatorConfig] = useState<SimulatorConfig>(DEFAULT_SIMULATOR_CONFIG);

  // Active Quiz Session State
  const [quizAnswers, setQuizAnswers] = useState<Record<number, QuizAnswerState>>({});
  const [currentQuizIdx, setCurrentQuizIdx] = useState(0);
  const [latestAttempt, setLatestAttempt] = useState<QuizAttempt | null>(() => {
    const history = loadQuizHistory();
    return history[0] ?? null;
  });

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as AppPage;
      if (VALID_PAGES.includes(hash)) {
        setCurrentPage(hash);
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubmateri = (id: number) => {
    const next: BayanSetProgress = {
      ...progress,
      lastVisitedSubmateriId: id,
    };
    setProgress(next);
    saveProgress(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleLaunchPreset = (presetId: SimulatorPreset['id']) => {
    const preset = SIMULATOR_PRESETS.find((p) => p.id === presetId);
    if (preset) {
      setSimulatorConfig({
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
    }
    navigateTo('simulator');
  };

  const handleLaunchSimulatorWithConfig = (partial: Partial<SimulatorConfig>) => {
    setSimulatorConfig((prev) => ({
      ...prev,
      ...partial,
      setA: partial.setA ? [...partial.setA] : prev.setA,
      setB: partial.setB ? [...partial.setB] : prev.setB,
      setS: partial.setS ? [...partial.setS] : prev.setS,
    }));
    navigateTo('simulator');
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
    setLatestAttempt(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background font-body">
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {currentPage === 'beranda' && (
        <BerandaPage onNavigate={navigateTo} onLaunchPreset={handleLaunchPreset} />
      )}

      {currentPage === 'materi' && (
        <MateriPage
          activeSubmateriId={progress.lastVisitedSubmateriId}
          completedIds={progress.completedSubmateriIds}
          onSelectSubmateri={handleSelectSubmateri}
          onMarkCompleted={handleMarkCompleted}
          onToggleCompleted={handleToggleCompleted}
          onNavigate={navigateTo}
          onLaunchSimulatorWithConfig={handleLaunchSimulatorWithConfig}
        />
      )}

      {currentPage === 'simulator' && (
        <SimulatorPage config={simulatorConfig} onChangeConfig={setSimulatorConfig} />
      )}

      {currentPage === 'kuis' && (
        <KuisPage
          answers={quizAnswers}
          currentIdx={currentQuizIdx}
          hasPreviousAttempt={latestAttempt !== null}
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
        />
      )}

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

import type { BayanSetProgress, QuizAttempt } from '../types/bayanset';

const PROGRESS_KEY = 'bayanset_progress';
const QUIZ_HISTORY_KEY = 'bayanset_quiz_history';

const DEFAULT_PROGRESS: BayanSetProgress = {
  completedSubmateriIds: [],
  lastVisitedSubmateriId: 4,
};

export function loadProgress(): BayanSetProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<BayanSetProgress>;
    const completed = Array.isArray(parsed.completedSubmateriIds)
      ? parsed.completedSubmateriIds.filter((id): id is number => typeof id === 'number' && id >= 1 && id <= 8)
      : [];
    const lastId =
      typeof parsed.lastVisitedSubmateriId === 'number' &&
      parsed.lastVisitedSubmateriId >= 1 &&
      parsed.lastVisitedSubmateriId <= 8
        ? parsed.lastVisitedSubmateriId
        : 4;
    return {
      completedSubmateriIds: Array.from(new Set(completed)).sort((a, b) => a - b),
      lastVisitedSubmateriId: lastId,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: BayanSetProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadQuizHistory(): QuizAttempt[] {
  try {
    const raw = window.localStorage.getItem(QUIZ_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuizAttempt[]) : [];
  } catch {
    return [];
  }
}

export function saveQuizAttempt(attempt: QuizAttempt): QuizAttempt[] {
  const existing = loadQuizHistory();
  const updated = [attempt, ...existing].slice(0, 20);
  try {
    window.localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors
  }
  return updated;
}

export function clearAllLocalData(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
    window.localStorage.removeItem(QUIZ_HISTORY_KEY);
  } catch {
    // Ignore storage errors
  }
}

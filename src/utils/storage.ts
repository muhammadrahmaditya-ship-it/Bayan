import type { BayanSetProgress, QuizAttempt, SimulatorPreset } from '../types/bayanset';

const PROGRESS_KEY = 'bayanset_progress';
const QUIZ_HISTORY_KEY = 'bayanset_quiz_history';
const CUSTOM_PRESETS_KEY = 'bayanset_custom_presets';
const THEME_KEY = 'bayanset_theme';

export type ThemeMode = 'light' | 'dark';

export function loadTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore storage errors
  }
}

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

export function loadCustomPresets(): SimulatorPreset[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_PRESETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SimulatorPreset[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomPresets(presets: SimulatorPreset[]): void {
  try {
    window.localStorage.setItem(CUSTOM_PRESETS_KEY, JSON.stringify(presets));
  } catch {
    // Ignore storage errors
  }
}

export function clearAllLocalData(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
    window.localStorage.removeItem(QUIZ_HISTORY_KEY);
    window.localStorage.removeItem(CUSTOM_PRESETS_KEY);
  } catch {
    // Ignore storage errors
  }
}

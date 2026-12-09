import type { SensoryPrefs } from './storage';

let sharedAudioCtx: AudioContext | null = null;

export function isWebAudioSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext,
  );
}

export function isHapticsSupported(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
}

function getAudioContext(): AudioContext | null {
  if (!isWebAudioSupported()) return null;
  try {
    if (!sharedAudioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

interface ToneStep {
  freq: number;
  endFreq?: number;
  delay?: number;
  duration: number;
  gain?: number;
  type?: OscillatorType;
}

function playToneSequence(steps: ToneStep[]): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    for (const step of steps) {
      const start = now + (step.delay ?? 0);
      const dur = Math.max(0.02, step.duration);
      const peakGain = step.gain ?? 0.12;

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = step.type ?? 'triangle';
      osc.frequency.setValueAtTime(step.freq, start);
      if (step.endFreq && step.endFreq !== step.freq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, step.endFreq), start + dur);
      }

      gainNode.gain.setValueAtTime(0.0001, start);
      gainNode.gain.linearRampToValueAtTime(peakGain, start + 0.008);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, start + dur);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start(start);
      osc.stop(start + dur + 0.015);
    }
  } catch {
    // Ignore audio context errors cleanly
  }
}

function triggerHaptic(pattern: number | number[]): void {
  if (!isHapticsSupported()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Ignore vibration permission/hardware errors
  }
}

export function feedbackToggleSoundOn(): void {
  playToneSequence([
    { freq: 523.25, duration: 0.07, gain: 0.1, type: 'sine' },
    { freq: 659.25, delay: 0.055, duration: 0.1, gain: 0.11, type: 'sine' },
  ]);
}

export function feedbackToggleHapticsOn(): void {
  triggerHaptic([14, 24, 18]);
}

export function feedbackQuizSelect(prefs: SensoryPrefs): void {
  if (prefs.soundEnabled) {
    playToneSequence([{ freq: 440, endFreq: 560, duration: 0.045, gain: 0.08, type: 'triangle' }]);
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(10);
  }
}

export function feedbackQuizCheck(prefs: SensoryPrefs, isCorrect: boolean): void {
  if (prefs.soundEnabled) {
    if (isCorrect) {
      // Crisp celebratory major triad chime (C5 -> E5 -> G5)
      playToneSequence([
        { freq: 523.25, duration: 0.11, gain: 0.12, type: 'triangle' },
        { freq: 659.25, delay: 0.065, duration: 0.12, gain: 0.13, type: 'triangle' },
        { freq: 783.99, delay: 0.13, duration: 0.22, gain: 0.14, type: 'sine' },
      ]);
    } else {
      // Warm non-jarring descending two-tone nudge (E4 -> C4)
      playToneSequence([
        { freq: 329.63, duration: 0.11, gain: 0.11, type: 'triangle' },
        { freq: 261.63, delay: 0.09, duration: 0.18, gain: 0.11, type: 'sine' },
      ]);
    }
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(isCorrect ? [16, 32, 26] : [34, 28, 42]);
  }
}

export function feedbackQuizComplete(prefs: SensoryPrefs, scorePercent: number): void {
  if (prefs.soundEnabled) {
    if (scorePercent >= 75) {
      playToneSequence([
        { freq: 523.25, duration: 0.09, gain: 0.12, type: 'triangle' },
        { freq: 659.25, delay: 0.075, duration: 0.09, gain: 0.12, type: 'triangle' },
        { freq: 783.99, delay: 0.15, duration: 0.1, gain: 0.13, type: 'triangle' },
        { freq: 1046.5, delay: 0.23, duration: 0.28, gain: 0.15, type: 'sine' },
      ]);
    } else {
      playToneSequence([
        { freq: 392.0, duration: 0.1, gain: 0.11, type: 'triangle' },
        { freq: 493.88, delay: 0.08, duration: 0.1, gain: 0.11, type: 'triangle' },
        { freq: 587.33, delay: 0.16, duration: 0.22, gain: 0.13, type: 'sine' },
      ]);
    }
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(scorePercent >= 75 ? [18, 30, 18, 30, 42] : [20, 35, 28]);
  }
}

export function feedbackQuickCheck(
  prefs: SensoryPrefs,
  isAllCorrect: boolean,
  isIncomplete: boolean,
): void {
  if (isIncomplete) {
    feedbackVennWarning(prefs);
    return;
  }
  feedbackQuizCheck(prefs, isAllCorrect);
}

export function feedbackVennOperation(prefs: SensoryPrefs, isActivating: boolean): void {
  if (prefs.soundEnabled) {
    if (isActivating) {
      playToneSequence([
        { freq: 349.23, endFreq: 523.25, duration: 0.075, gain: 0.11, type: 'triangle' },
        { freq: 698.46, delay: 0.03, duration: 0.08, gain: 0.06, type: 'sine' },
      ]);
    } else {
      playToneSequence([{ freq: 466.16, endFreq: 311.13, duration: 0.065, gain: 0.09, type: 'sine' }]);
    }
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(isActivating ? 16 : 10);
  }
}

export function feedbackVennMemberAdd(prefs: SensoryPrefs): void {
  if (prefs.soundEnabled) {
    playToneSequence([{ freq: 493.88, endFreq: 740.0, duration: 0.055, gain: 0.095, type: 'sine' }]);
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(12);
  }
}

export function feedbackVennMemberRemove(prefs: SensoryPrefs): void {
  if (prefs.soundEnabled) {
    playToneSequence([{ freq: 440.0, endFreq: 277.18, duration: 0.055, gain: 0.085, type: 'sine' }]);
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(10);
  }
}

export function feedbackVennModeOrPreset(prefs: SensoryPrefs): void {
  if (prefs.soundEnabled) {
    playToneSequence([
      { freq: 392.0, duration: 0.06, gain: 0.09, type: 'triangle' },
      { freq: 523.25, delay: 0.045, duration: 0.085, gain: 0.1, type: 'sine' },
    ]);
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic(14);
  }
}

export function feedbackVennReset(prefs: SensoryPrefs): void {
  if (prefs.soundEnabled) {
    playToneSequence([{ freq: 493.88, endFreq: 246.94, duration: 0.095, gain: 0.1, type: 'triangle' }]);
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic([14, 24, 14]);
  }
}

export function feedbackVennWarning(prefs: SensoryPrefs): void {
  if (prefs.soundEnabled) {
    playToneSequence([{ freq: 246.94, endFreq: 207.65, duration: 0.085, gain: 0.1, type: 'triangle' }]);
  }
  if (prefs.hapticsEnabled) {
    triggerHaptic([24, 24, 24]);
  }
}

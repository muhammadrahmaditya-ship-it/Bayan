import { useCallback, useEffect, useRef, useState } from 'react';
import type { QuizQuestion } from '../types/bayanset';

export type SpeechTarget = 'question' | 'feedback' | null;

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Mengonversi notasi matematika himpunan menjadi kalimat bahasa Indonesia
 * yang natural saat dibacakan oleh Web Speech API (id-ID).
 */
export function formatMathTextForIndonesianSpeech(raw: string): string {
  let text = raw;

  // Normalisasi komplemen dengan superskrip ᶜ, misalnya Aᶜ atau (A ∪ B)ᶜ
  text = text.replace(/\(([^)]+)\)ᶜ/g, 'komplemen dari ($1)');
  text = text.replace(/([A-Za-z])ᶜ/g, 'komplemen $1');

  // Kardinalitas n(...) -> "banyak anggota ..."
  text = text.replace(/\bn\(([^)]+)\)/g, 'banyak anggota $1');

  // Notasi himpunan berulang {...} -> "himpunan ..."
  text = text.replace(/\{([^}]*)\}/g, (_match, inner: string) => {
    const cleanedInner = inner.trim();
    return cleanedInner ? `himpunan ${cleanedInner}` : 'himpunan kosong';
  });

  // Simbol relasi dan operasi himpunan
  text = text
    .replace(/⊈/g, ' bukan himpunan bagian dari ')
    .replace(/⊆/g, ' himpunan bagian dari ')
    .replace(/⊂/g, ' himpunan bagian sejati dari ')
    .replace(/∉/g, ' bukan anggota ')
    .replace(/∈/g, ' anggota ')
    .replace(/∪/g, ' gabungan ')
    .replace(/∩/g, ' irisan ')
    .replace(/∅/g, ' himpunan kosong ')
    .replace(/≠/g, ' tidak sama dengan ')
    .replace(/=/g, ' sama dengan ')
    .replace(/−/g, ' selisih ')
    .replace(/\s-\s/g, ' selisih ')
    .replace(/—/g, ', ')
    .replace(/…|\.\.\./g, ', titik titik');

  // Perapian tanda baca agar jeda intonasi terdengar wajar
  text = text.replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();
  return text;
}

export function buildQuestionSpeechText(question: QuizQuestion): string {
  const optionsSpeech = question.options
    .map((opt, idx) => `Pilihan ${OPTION_LETTERS[idx] ?? idx + 1}: ${formatMathTextForIndonesianSpeech(opt)}`)
    .join('. ');

  const parts = [
    `Soal nomor ${question.id}, ${question.type}.`,
    formatMathTextForIndonesianSpeech(question.prompt),
    question.context ? `Petunjuk: ${formatMathTextForIndonesianSpeech(question.context)}` : '',
    optionsSpeech,
  ].filter(Boolean);

  return parts.join(' ');
}

export function buildFeedbackSpeechText(isCorrect: boolean, explanation: string): string {
  const verdict = isCorrect
    ? 'Benar! Jawaban Anda tepat.'
    : 'Belum tepat. Simak pembahasan berikut.';

  return `${verdict} ${formatMathTextForIndonesianSpeech(explanation)}`;
}

function pickIndonesianVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const exactId = voices.find((v) => v.lang.toLowerCase() === 'id-id');
  if (exactId) return exactId;
  const prefixId = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
  if (prefixId) return prefixId;
  const namedId = voices.find((v) => /indones/i.test(v.name));
  return namedId ?? null;
}

export function useIndonesianSpeech() {
  const [supported] = useState<boolean>(() => isSpeechSynthesisSupported());
  const [speakingTarget, setSpeakingTarget] = useState<SpeechTarget>(null);
  const [indonesianVoice, setIndonesianVoice] = useState<SpeechSynthesisVoice | null>(null);
  const utteranceIdRef = useRef(0);

  useEffect(() => {
    if (!supported) return;
    const synth = window.speechSynthesis;

    const refreshVoices = () => {
      const voices = synth.getVoices();
      setIndonesianVoice(pickIndonesianVoice(voices));
    };

    refreshVoices();
    synth.addEventListener?.('voiceschanged', refreshVoices);

    return () => {
      synth.removeEventListener?.('voiceschanged', refreshVoices);
      utteranceIdRef.current += 1;
      synth.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    utteranceIdRef.current += 1;
    if (supported) {
      window.speechSynthesis.cancel();
    }
    setSpeakingTarget(null);
  }, [supported]);

  const speak = useCallback(
    (text: string, target: Exclude<SpeechTarget, null>) => {
      if (!supported || !text.trim()) return;

      const synth = window.speechSynthesis;
      const currentId = utteranceIdRef.current + 1;
      utteranceIdRef.current = currentId;

      synth.cancel();

      const utterance = new window.SpeechSynthesisUtterance(text);
      utterance.lang = indonesianVoice?.lang || 'id-ID';
      if (indonesianVoice) {
        utterance.voice = indonesianVoice;
      }
      utterance.rate = 0.96;
      utterance.pitch = 1;

      utterance.onend = () => {
        if (utteranceIdRef.current === currentId) {
          setSpeakingTarget(null);
        }
      };

      utterance.onerror = () => {
        if (utteranceIdRef.current === currentId) {
          setSpeakingTarget(null);
        }
      };

      setSpeakingTarget(target);
      synth.speak(utterance);
    },
    [indonesianVoice, supported],
  );

  return {
    supported,
    speakingTarget,
    hasIndonesianVoice: Boolean(indonesianVoice),
    speak,
    stop,
  };
}

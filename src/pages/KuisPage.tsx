import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { NeoTooltip } from '../components/NeoTooltip';
import { SensoryToggleButtons } from '../components/SensoryToggleButtons';
import { QUIZ_QUESTIONS, SUBTOPIC_ORDER, SUBTOPIC_RECOMMENDATION_TIPS } from '../data/quizData';
import type { QuizAnswerState, QuizAttempt, QuizSubtopicMastery } from '../types/bayanset';
import { useGsapPageAnimations } from '../utils/gsapAnimations';
import { NB_QUICK_TRANSITION } from '../utils/motionPresets';
import {
  feedbackQuizCheck,
  feedbackQuizComplete,
  feedbackQuizSelect,
} from '../utils/sensoryFeedback';
import {
  buildFeedbackSpeechText,
  buildQuestionSpeechText,
  useIndonesianSpeech,
} from '../utils/speechNarration';
import type { SensoryPrefs } from '../utils/storage';

interface KuisPageProps {
  answers: Record<number, QuizAnswerState>;
  currentIdx: number;
  hasPreviousAttempt: boolean;
  sensoryPrefs: SensoryPrefs;
  onToggleSound: () => void;
  onToggleHaptics: () => void;
  onSelectIndex: (idx: number) => void;
  onSelectOption: (questionId: number, optionIdx: number) => void;
  onCheckQuestion: (questionId: number) => void;
  onCompleteQuiz: (attempt: QuizAttempt) => void;
  onViewLastResult: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function KuisPage({
  answers,
  currentIdx,
  hasPreviousAttempt,
  sensoryPrefs,
  onToggleSound,
  onToggleHaptics,
  onSelectIndex,
  onSelectOption,
  onCheckQuestion,
  onCompleteQuiz,
  onViewLastResult,
}: KuisPageProps) {
  const currentQuestion = QUIZ_QUESTIONS[currentIdx] ?? QUIZ_QUESTIONS[0];
  const currentState = answers[currentQuestion.id] ?? { selected: null, checked: false };

  const checkedCount = QUIZ_QUESTIONS.filter((q) => answers[q.id]?.checked).length;
  const allChecked = checkedCount === QUIZ_QUESTIONS.length;

  const { supported: speechSupported, speakingTarget, speak, stop: stopSpeech } = useIndonesianSpeech();
  const [autoReadFeedback, setAutoReadFeedback] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  useGsapPageAnimations(rootRef);

  useEffect(() => {
    stopSpeech();
  }, [currentQuestion.id, stopSpeech]);

  const handleToggleQuestionSpeech = () => {
    if (speakingTarget === 'question') {
      stopSpeech();
      return;
    }
    speak(buildQuestionSpeechText(currentQuestion), 'question');
  };

  const handleToggleFeedbackSpeech = () => {
    if (speakingTarget === 'feedback') {
      stopSpeech();
      return;
    }
    const isCorrect = currentState.selected === currentQuestion.correct;
    speak(buildFeedbackSpeechText(isCorrect, currentQuestion.explanation), 'feedback');
  };

  const handleCheckAnswer = () => {
    if (currentState.checked || currentState.selected === null) return;
    const isCorrect = currentState.selected === currentQuestion.correct;
    onCheckQuestion(currentQuestion.id);
    feedbackQuizCheck(sensoryPrefs, isCorrect);
    if (autoReadFeedback && speechSupported) {
      speak(buildFeedbackSpeechText(isCorrect, currentQuestion.explanation), 'feedback');
    }
  };

  const handleFinish = () => {
    if (!allChecked) return;
    stopSpeech();

    let correctCount = 0;
    const answerMap: Record<number, number> = {};

    QUIZ_QUESTIONS.forEach((q) => {
      const sel = answers[q.id]?.selected ?? -1;
      answerMap[q.id] = sel;
      if (sel === q.correct) correctCount++;
    });

    const wrongCount = QUIZ_QUESTIONS.length - correctCount;
    const scorePercent = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);

    const mastery: QuizSubtopicMastery[] = SUBTOPIC_ORDER.map((subtopic) => {
      const groupQuestions = QUIZ_QUESTIONS.filter((q) => q.subtopicGroup === subtopic);
      const groupCorrect = groupQuestions.filter((q) => answers[q.id]?.selected === q.correct).length;
      const firstWrong = groupQuestions.find((q) => answers[q.id]?.selected !== q.correct);
      const recommendedSubmateriId =
        firstWrong?.recommendedSubmateriId ?? groupQuestions[0]?.recommendedSubmateriId ?? 1;

      return {
        subtopic,
        correctCount: groupCorrect,
        totalCount: groupQuestions.length,
        percentage: groupQuestions.length > 0 ? Math.round((groupCorrect / groupQuestions.length) * 100) : 100,
        recommendedSubmateriId,
        recommendationTip: SUBTOPIC_RECOMMENDATION_TIPS[subtopic] ?? '',
      };
    });

    const attempt: QuizAttempt = {
      id: `quiz-${Date.now()}`,
      completedAt: new Date().toISOString(),
      scorePercent,
      correctCount,
      wrongCount,
      totalQuestions: QUIZ_QUESTIONS.length,
      answers: answerMap,
      mastery,
    };

    feedbackQuizComplete(sensoryPrefs, scorePercent);
    onCompleteQuiz(attempt);
  };

  return (
    <div ref={rootRef} className="flex-1 flex flex-col">
      {/* Header Kuis */}
      <div className="bg-white border-b-[3px] border-black">
        <div data-gsap-mount className="max-w-4xl mx-auto px-lg md:px-2xl py-lg flex flex-wrap items-center justify-between gap-md">
          <div className="flex flex-col gap-xs min-w-0">
            <h1 className="font-headline font-black text-headline-lg-mobile md:text-headline-lg text-black">
              Kuis Evaluasi Pemahaman Himpunan
            </h1>
            <p className="font-body font-medium text-body-md text-black/80 text-pretty">
              10 Soal • Tanpa batas waktu • Jawaban terkunci setelah diperiksa
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-sm">
            <SensoryToggleButtons
              prefs={sensoryPrefs}
              onToggleSound={onToggleSound}
              onToggleHaptics={onToggleHaptics}
            />
            {speechSupported && (
              <NeoTooltip
                content="Bacakan umpan balik otomatis setelah memeriksa jawaban"
                placement="bottom"
              >
                <motion.button
                  type="button"
                  whileTap={{ x: 1.5, y: 1.5 }}
                  transition={{ duration: 0.08 }}
                  aria-pressed={autoReadFeedback}
                  onClick={() => setAutoReadFeedback((prev) => !prev)}
                  className={`inline-flex items-center gap-xs min-h-[42px] px-md py-xs rounded-md border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:shadow-none transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                    autoReadFeedback ? 'bg-[#A3E635] text-black' : 'bg-white text-black hover:bg-[#FFF9E6]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {autoReadFeedback ? 'record_voice_over' : 'voice_over_off'}
                  </span>
                  <span className="whitespace-nowrap">
                    {autoReadFeedback ? 'Suara Umpan Balik: Aktif' : 'Suara Umpan Balik: Mati'}
                  </span>
                </motion.button>
              </NeoTooltip>
            )}
            {hasPreviousAttempt && (
              <button
                type="button"
                onClick={onViewLastResult}
                className="inline-flex items-center gap-xs min-h-[42px] px-md py-xs rounded-md bg-[#BAE6FD] text-black border-[2.5px] border-black shadow-[3px_3px_0px_#000] font-headline font-extrabold text-label-md hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all duration-state-change"
              >
                <span className="material-symbols-outlined text-[18px] text-black" aria-hidden="true">
                  bar_chart
                </span>
                <span>Hasil Terakhir</span>
              </button>
            )}
            <div className="px-lg py-sm rounded-md bg-[#FFEE32] border-[2.5px] border-black shadow-[3px_3px_0px_#000] flex items-center gap-sm">
              <span className="material-symbols-outlined text-[20px] text-black" aria-hidden="true">
                fact_check
              </span>
              <span className="font-headline font-black text-label-lg text-black tabular-nums whitespace-nowrap">
                {checkedCount}/10 Diperiksa
              </span>
            </div>
          </div>
        </div>
      </div>

      <main id="kuis" className="flex-1 pt-xl pb-[calc(7rem+env(safe-area-inset-bottom))] md:py-2xl nb-grid-bg">
        <div className="max-w-4xl mx-auto px-lg md:px-2xl flex flex-col gap-xl">
          {/* 2. Navigator Nomor Soal (1 sampai 10) */}
          <section
            data-gsap-mount
            aria-label="Navigator nomor soal"
            className="bg-white border-[3px] border-black rounded-xl shadow-[6px_6px_0px_#000] p-lg md:p-xl flex flex-col gap-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h2 className="font-headline font-black text-title-md text-black">Navigator Soal</h2>
              {/* Status Legend */}
              <div className="flex flex-wrap items-center gap-md text-label-sm font-label font-bold text-black">
                <span className="inline-flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-black" aria-hidden="true">
                    edit
                  </span>{' '}
                  Aktif
                </span>
                <span className="inline-flex items-center gap-xs">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-[16px] text-[#15803D]"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>{' '}
                  Benar
                </span>
                <span className="inline-flex items-center gap-xs">
                  <span
                    className="material-symbols-outlined material-symbols-filled text-[16px] text-[#BE123C]"
                    aria-hidden="true"
                  >
                    cancel
                  </span>{' '}
                  Salah
                </span>
                <span className="inline-flex items-center gap-xs">
                  <span className="material-symbols-outlined text-[16px] text-black/45" aria-hidden="true">
                    radio_button_unchecked
                  </span>{' '}
                  Belum dijawab
                </span>
              </div>
            </div>

            <div
              className="grid grid-cols-5 md:grid-cols-10 gap-sm"
              role="navigation"
              aria-label="Daftar nomor soal 1 sampai 10"
            >
              {QUIZ_QUESTIONS.map((q, idx) => {
                const st = answers[q.id];
                const isActive = idx === currentIdx;
                const isChecked = Boolean(st?.checked);
                const isRight = isChecked && st?.selected === q.correct;

                let cls =
                  'min-h-[46px] px-xs py-xs rounded-md border-[2.5px] border-black font-headline font-black flex items-center justify-center gap-1 transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ';
                let iconName = 'radio_button_unchecked';
                let iconCls = 'text-black/45';

                if (isActive) {
                  cls += 'bg-[#FFEE32] text-black shadow-[3px_3px_0px_#000] -translate-x-[1px] -translate-y-[1px]';
                  iconName = 'edit';
                  iconCls = 'text-black';
                } else if (isChecked && isRight) {
                  cls += 'bg-[#A3E635] text-black shadow-[2px_2px_0px_#000]';
                  iconName = 'check_circle';
                  iconCls = 'material-symbols-filled text-black';
                } else if (isChecked && !isRight) {
                  cls += 'bg-[#FECDD3] text-black shadow-[2px_2px_0px_#000]';
                  iconName = 'cancel';
                  iconCls = 'material-symbols-filled text-black';
                } else if (st?.selected !== null && st?.selected !== undefined) {
                  cls += 'bg-[#BAE6FD] text-black shadow-[2px_2px_0px_#000]';
                  iconName = 'radio_button_checked';
                  iconCls = 'text-black';
                } else {
                  cls += 'bg-white text-black hover:bg-[#FFF9E6] shadow-[2px_2px_0px_#000]';
                }

                return (
                  <motion.button
                    key={q.id}
                    type="button"
                    whileTap={{ x: 1, y: 1 }}
                    transition={{ duration: 0.08 }}
                    aria-label={`Soal ${q.id}`}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => onSelectIndex(idx)}
                    className={cls}
                  >
                    <span className="tabular-nums text-label-md">{q.id}</span>
                    <span className={`material-symbols-outlined text-[15px] shrink-0 ${iconCls}`} aria-hidden="true">
                      {iconName}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </section>

          {/* 3. Kartu Soal Utama */}
          <section aria-label="Kartu soal utama" className="w-full flex flex-col gap-xl">
            <article data-gsap-mount className="bg-white border-[3px] border-black rounded-xl shadow-[8px_8px_0px_#000] p-xl md:p-2xl">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={NB_QUICK_TRANSITION}
                  className="flex flex-col gap-xl"
                >
                  {/* Metadata Soal */}
                  <header className="flex flex-wrap items-center justify-between gap-sm pb-md border-b-[2.5px] border-black">
                    <div className="flex flex-wrap items-center gap-sm">
                      <span className="px-md py-xs rounded-full bg-[#FFEE32] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-headline font-black text-label-md whitespace-nowrap">
                        Soal {currentQuestion.id} dari {QUIZ_QUESTIONS.length}
                      </span>
                      <span className="px-md py-xs rounded-full bg-[#BAE6FD] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-headline font-extrabold text-label-md">
                        {currentQuestion.topic}
                      </span>
                    </div>
                    <span className="px-md py-xs rounded-full bg-[#F472B6] border-2 border-black shadow-[2px_2px_0px_#000] text-black font-label font-extrabold text-label-md whitespace-nowrap">
                      {currentQuestion.type}
                    </span>
                  </header>

              {/* Teks Pertanyaan & Kontrol Narasi Suara */}
              <div className="flex flex-col gap-md min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-md">
                  <div className="flex flex-col gap-sm min-w-0 flex-1">
                    <h2 className="font-headline font-black text-headline-md text-black text-pretty break-words">
                      {currentQuestion.prompt}
                    </h2>
                    <p className="font-body font-medium text-body-md text-black/80 text-pretty break-words">
                      {currentQuestion.context}
                    </p>
                  </div>

                  {speechSupported ? (
                    <button
                      type="button"
                      onClick={handleToggleQuestionSpeech}
                      aria-pressed={speakingTarget === 'question'}
                      className={`self-start sm:self-auto shrink-0 inline-flex items-center justify-center gap-xs min-h-[44px] px-md py-xs rounded-md border-[2.5px] border-black font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                        speakingTarget === 'question'
                          ? 'bg-[#FB7185] text-black shadow-[2px_2px_0px_#000]'
                          : 'bg-[#FEF08A] text-black shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {speakingTarget === 'question' ? 'stop_circle' : 'volume_up'}
                      </span>
                      <span>{speakingTarget === 'question' ? 'Hentikan Suara' : 'Bacakan Soal'}</span>
                    </button>
                  ) : (
                    <span className="self-start sm:self-auto shrink-0 inline-flex items-center gap-xs px-md py-xs rounded-md bg-black/5 border-2 border-black/40 font-label font-semibold text-label-sm text-black/60 whitespace-nowrap">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        volume_off
                      </span>
                      <span>Audio tidak didukung</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Pilihan Jawaban */}
              <div role="radiogroup" aria-label="Pilihan jawaban" className="flex flex-col gap-sm">
                {currentQuestion.options.map((optText, idx) => {
                  const isSelected = currentState.selected === idx;
                  const isChecked = currentState.checked;
                  const isCorrectOpt = idx === currentQuestion.correct;

                  let cls =
                    'w-full min-h-[54px] p-md md:p-lg rounded-lg border-[2.5px] border-black text-left flex items-center justify-between gap-md transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ';
                  let iconName = 'radio_button_unchecked';
                  let iconCls = 'text-black/45';

                  if (isChecked) {
                    if (isCorrectOpt) {
                      cls += 'bg-[#A3E635] text-black shadow-[4px_4px_0px_#000]';
                      iconName = 'check_circle';
                      iconCls = 'material-symbols-filled text-black';
                    } else if (isSelected) {
                      cls += 'bg-[#FECDD3] text-black shadow-[4px_4px_0px_#000]';
                      iconName = 'cancel';
                      iconCls = 'material-symbols-filled text-black';
                    } else {
                      cls += 'bg-white/70 text-black/60';
                    }
                  } else if (isSelected) {
                    cls += 'bg-[#BAE6FD] text-black shadow-[4px_4px_0px_#000] -translate-x-[1px] -translate-y-[1px]';
                    iconName = 'radio_button_checked';
                    iconCls = 'text-black';
                  } else {
                    cls +=
                      'bg-white text-black hover:bg-[#FFF9E6] shadow-[3px_3px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 cursor-pointer';
                  }

                  return (
                    <motion.button
                      key={`${currentQuestion.id}-opt-${idx}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isChecked}
                      whileTap={!isChecked ? { x: 2, y: 2 } : undefined}
                      transition={{ duration: 0.08 }}
                      onClick={() => {
                        if (!isChecked) {
                          feedbackQuizSelect(sensoryPrefs);
                          onSelectOption(currentQuestion.id, idx);
                        }
                      }}
                      className={cls}
                    >
                      <span className="flex items-start sm:items-center gap-md min-w-0 flex-1">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border-2 border-black font-headline font-black text-label-lg text-black shrink-0">
                          {OPTION_LETTERS[idx]}
                        </span>
                        <span className="font-body font-semibold text-body-md md:text-body-lg break-words min-w-0">
                          {optText}
                        </span>
                      </span>
                      <span className={`material-symbols-outlined text-[20px] shrink-0 ${iconCls}`} aria-hidden="true">
                        {iconName}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Tombol Aksi Utama: Periksa Jawaban */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm sm:gap-md pt-sm">
                <span className="font-label font-semibold text-label-sm text-black/80 text-pretty leading-snug min-w-0 sm:flex-1">
                  {currentState.checked
                    ? 'Jawaban soal ini sudah diperiksa dan terkunci.'
                    : currentState.selected !== null
                      ? 'Tekan Periksa Jawaban untuk mengunci dan melihat pembahasan.'
                      : 'Pilih satu jawaban lalu tekan Periksa Jawaban.'}
                </span>

                <button
                  type="button"
                  disabled={currentState.checked || currentState.selected === null}
                  onClick={handleCheckAnswer}
                  className={`w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-xs min-h-[46px] px-xl py-sm rounded-md border-[3px] border-black font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 ${
                    !currentState.checked && currentState.selected !== null
                      ? 'bg-[#FFEE32] text-black shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none'
                      : 'bg-white/60 text-black/40 border-black/40 cursor-not-allowed'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    task_alt
                  </span>
                  <span>Periksa Jawaban</span>
                </button>
              </div>

              {/* 4. Kotak Umpan Balik & Pembahasan */}
              <AnimatePresence>
                {currentState.checked && (
                  <motion.div
                    key={`feedback-${currentQuestion.id}`}
                    role="status"
                    initial={{ opacity: 0, y: 6, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={NB_QUICK_TRANSITION}
                    className={`p-lg md:p-xl rounded-lg border-[3px] border-black shadow-[4px_4px_0px_#000] flex flex-col gap-md ${
                      currentState.selected === currentQuestion.correct ? 'bg-[#A3E635]' : 'bg-[#FECDD3]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
                      <div className="flex items-start sm:items-center gap-sm min-w-0">
                        <span
                          className="material-symbols-outlined material-symbols-filled text-[24px] text-black shrink-0 mt-0.5 sm:mt-0"
                          aria-hidden="true"
                        >
                          {currentState.selected === currentQuestion.correct ? 'check_circle' : 'cancel'}
                        </span>
                        <h3 className="font-headline font-black text-title-md text-black text-pretty">
                          {currentState.selected === currentQuestion.correct
                            ? 'Benar! Jawaban Anda Tepat'
                            : 'Belum Tepat — Simak Pembahasan'}
                        </h3>
                      </div>

                      {speechSupported && (
                        <button
                          type="button"
                          onClick={handleToggleFeedbackSpeech}
                          aria-pressed={speakingTarget === 'feedback'}
                          className={`self-start sm:self-auto shrink-0 inline-flex items-center justify-center gap-xs min-h-[44px] px-md py-xs rounded-md border-[2.5px] border-black font-headline font-extrabold text-label-md whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                            speakingTarget === 'feedback'
                              ? 'bg-[#FFEE32] text-black shadow-[2px_2px_0px_#000]'
                              : 'bg-white text-black shadow-[3px_3px_0px_#000] hover:bg-[#FFF9E6] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none'
                          }`}
                        >
                          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                            {speakingTarget === 'feedback' ? 'stop_circle' : 'volume_up'}
                          </span>
                          <span>
                            {speakingTarget === 'feedback' ? 'Hentikan Suara' : 'Bacakan Pembahasan'}
                          </span>
                        </button>
                      )}
                    </div>

                    <p className="w-full min-w-0 font-body font-semibold text-body-md leading-relaxed text-black text-pretty break-words">
                      {currentQuestion.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
                </motion.div>
              </AnimatePresence>
            </article>

            {/* 5. Navigasi Bawah Kuis */}
            <nav
              aria-label="Navigasi soal kuis"
              className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-sm sm:gap-md pb-xs"
            >
              <button
                type="button"
                disabled={currentIdx <= 0}
                onClick={() => currentIdx > 0 && onSelectIndex(currentIdx - 1)}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-xs min-h-[46px] px-md sm:px-xl py-sm rounded-md border-[3px] border-black font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ${
                  currentIdx > 0
                    ? 'bg-white text-black shadow-[4px_4px_0px_#000] hover:bg-[#BAE6FD] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black'
                    : 'bg-white/60 text-black/40 border-black/40 cursor-not-allowed'
                }`}
              >
                <span>← Sebelumnya</span>
              </button>

              <button
                type="button"
                disabled={currentIdx >= QUIZ_QUESTIONS.length - 1}
                onClick={() => currentIdx < QUIZ_QUESTIONS.length - 1 && onSelectIndex(currentIdx + 1)}
                className={`w-full sm:w-auto sm:ml-auto inline-flex items-center justify-center gap-xs min-h-[46px] px-md sm:px-xl py-sm rounded-md border-[3px] border-black font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change ${
                  currentIdx < QUIZ_QUESTIONS.length - 1
                    ? 'bg-[#BAE6FD] text-black shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black'
                    : 'bg-white/60 text-black/40 border-black/40 cursor-not-allowed'
                }`}
              >
                <span>Selanjutnya →</span>
              </button>

              <button
                type="button"
                disabled={!allChecked}
                onClick={handleFinish}
                className={`col-span-2 sm:col-span-1 w-full sm:w-auto inline-flex items-center justify-center gap-xs min-h-[46px] px-xl py-sm rounded-md border-[3px] border-black font-headline font-black text-label-lg whitespace-nowrap transition-all duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black ${
                  allChecked
                    ? 'bg-[#A3E635] text-black shadow-[4px_4px_0px_#000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none'
                    : 'bg-white/60 text-black/40 border-black/40 cursor-not-allowed'
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  emoji_events
                </span>
                <span>Selesaikan Kuis</span>
              </button>
            </nav>
          </section>
        </div>
      </main>
    </div>
  );
}

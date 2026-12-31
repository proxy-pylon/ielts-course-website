"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { useVocab } from "@/components/providers/VocabProvider";
import {
  checkAnswer,
  getCorrectAnswerDisplay,
} from "@/lib/engine/grade";
import {
  pickNextEndlessItem,
  type PracticeItem,
} from "@/lib/engine/selector";
import { TfngQuestion } from "./questions/TfngQuestion";
import { McqQuestion } from "./questions/McqQuestion";
import { ClozeQuestion } from "./questions/ClozeQuestion";
import { PunctuationQuestion } from "./questions/PunctuationQuestion";
import { SentenceCompletionQuestion } from "./questions/SentenceCompletionQuestion";
import { MatchingHeadingsQuestion } from "./questions/MatchingHeadingsQuestion";
import { ReadingMcqQuestion } from "./questions/ReadingMcqQuestion";
import { ListeningGapFillQuestion } from "./questions/ListeningGapFillQuestion";
import { cn } from "@/lib/utils";
import type { Lesson, Question } from "@/types";

export type { PracticeItem };

interface PracticeRunnerProps {
  title: string;
  backHref: string;
  backLabel: string;
  items: PracticeItem[];
  studyTip?: Lesson["studyTip"];
  mode: "endless" | "review";
}

const DIFFICULTY_LABEL: Record<Question["difficulty"], string> = {
  foundation: "Foundation",
  "band-7": "Intermediate",
  "band-8-plus": "Advanced",
};

export function PracticeRunner({
  title,
  backHref,
  backLabel,
  items,
  studyTip,
  mode,
}: PracticeRunnerProps) {
  const { progress, isLoaded, recordAttempt } = useProgress();
  const { miningEnabled, toggleMining, closeMinePopover } = useVocab();

  const [currentItem, setCurrentItem] = useState<PracticeItem | null>(
    items[0] ?? null
  );
  const [reviewQueue, setReviewQueue] = useState<PracticeItem[]>(items);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [recentIds, setRecentIds] = useState<string[]>(
    items[0] ? [items[0].question.id] : []
  );

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [hintsShown, setHintsShown] = useState(0);
  const [showStudyTip, setShowStudyTip] = useState(false);

  const [sessionSolved, setSessionSolved] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [lastIsCorrect, setLastIsCorrect] = useState<boolean | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  const initializedEndlessRef = useRef(false);

  useEffect(() => {
    if (mode !== "endless" || !isLoaded || initializedEndlessRef.current) {
      return;
    }
    initializedEndlessRef.current = true;
    const first = pickNextEndlessItem(items, progress.attempts, []);
    if (first) {
      setCurrentItem(first);
      setRecentIds([first.question.id]);
    }
  }, [mode, isLoaded, items, progress.attempts]);

  const activeItem =
    mode === "endless" ? currentItem : reviewQueue[reviewIndex] ?? null;
  const currentQuestion = activeItem?.question;
  const canCheck =
    selectedAnswer !== null &&
    !isChecked &&
    ((currentQuestion?.type !== "sentence-completion" &&
      currentQuestion?.type !== "listening-gapfill") ||
      selectedAnswer.trim().length > 0);

  const handleCheck = useCallback(() => {
    if (!activeItem || selectedAnswer === null || isChecked) return;

    const isCorrect = checkAnswer(activeItem.question, selectedAnswer);
    const usedHint = hintsShown > 0;
    const answeredAt = new Date().toISOString();

    recordAttempt({
      questionId: activeItem.question.id,
      lessonSlug: activeItem.lessonSlug,
      unitSlug: activeItem.unitSlug,
      isCorrect,
      usedHint,
      answeredAt,
    });

    setIsChecked(true);
    setLastIsCorrect(isCorrect);
    setSessionSolved((n) => n + 1);
    if (isCorrect) {
      setSessionCorrect((n) => n + 1);
      setCurrentStreak((s) => s + 1);
    } else {
      setCurrentStreak(0);
    }
  }, [activeItem, selectedAnswer, isChecked, hintsShown, recordAttempt]);

  const handleNext = useCallback(() => {
    if (!isChecked) return;

    closeMinePopover();
    setSelectedAnswer(null);
    setIsChecked(false);
    setLastIsCorrect(null);
    setHintsShown(0);

    if (mode === "review") {
      if (reviewIndex + 1 < reviewQueue.length) {
        setReviewIndex((i) => i + 1);
      } else {
        setShowSummary(true);
      }
      return;
    }

    const next = pickNextEndlessItem(items, progress.attempts, recentIds);
    if (next) {
      setCurrentItem(next);
      setRecentIds((prev) => [...prev.slice(-20), next.question.id]);
    }
  }, [
    isChecked,
    mode,
    reviewIndex,
    reviewQueue.length,
    items,
    progress.attempts,
    recentIds,
    closeMinePopover,
  ]);

  const handleContinueEndless = () => {
    setShowSummary(false);
    if (mode === "endless" && isChecked) {
      handleNext();
    } else if (mode === "review") {
      setReviewQueue(items);
      setReviewIndex(0);
      setSelectedAnswer(null);
      setIsChecked(false);
      setLastIsCorrect(null);
      setHintsShown(0);
    }
  };

  if (!activeItem || !currentQuestion) {
    return null;
  }

  const sessionAccuracy =
    sessionSolved > 0 ? Math.round((sessionCorrect / sessionSolved) * 100) : 0;

  if (showSummary) {
    return (
      <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <div className="border border-neutral-300/90 border-t-2 border-t-neutral-950 bg-[#fdfcf9] p-7 text-center sm:p-9 dark:border-neutral-800 dark:border-t-neutral-100 dark:bg-[#141413]">
          <div className="mx-auto flex h-10 w-10 items-center justify-center border border-neutral-300 text-neutral-900 dark:border-neutral-700 dark:text-neutral-100">
            <Award className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-neutral-950 dark:text-white">
            Session Recap
          </h1>
          <p className="mt-1 font-sans text-xs tracking-[0.08em] text-neutral-500 uppercase dark:text-neutral-400">
            {title}
          </p>

          <div className="mt-6 grid grid-cols-3 divide-x divide-neutral-200 border-y border-neutral-200 py-4 font-sans tabular-nums dark:divide-neutral-800 dark:border-neutral-800">
            <div>
              <p className="text-[11px] font-medium tracking-[0.1em] text-neutral-500 uppercase dark:text-neutral-400">
                Solved
              </p>
              <p className="mt-1 text-2xl font-bold text-neutral-950 dark:text-white">
                {sessionSolved}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.1em] text-neutral-500 uppercase dark:text-neutral-400">
                Correct
              </p>
              <p className="mt-1 text-2xl font-bold text-neutral-950 dark:text-white">
                {sessionCorrect}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium tracking-[0.1em] text-neutral-500 uppercase dark:text-neutral-400">
                Accuracy
              </p>
              <p className="mt-1 text-2xl font-bold text-neutral-950 dark:text-white">
                {sessionSolved > 0 ? `${sessionAccuracy}%` : "-"}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {mode === "endless" && (
              <button
                type="button"
                onClick={handleContinueEndless}
                className="inline-flex cursor-pointer items-center gap-2 border border-neutral-900 bg-transparent px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-neutral-950 uppercase transition-colors hover:bg-neutral-950 hover:text-white dark:border-neutral-300 dark:text-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-950"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Keep Practicing</span>
              </button>
            )}
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 border border-neutral-950 bg-neutral-950 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-white uppercase transition-colors hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              <span>{backLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isSplitPane =
    currentQuestion.type === "tfng" ||
    currentQuestion.type === "sentence-completion" ||
    currentQuestion.type === "matching-headings" ||
    currentQuestion.type === "reading-mcq";
  const contentWidthClass = isSplitPane ? "" : "mx-auto max-w-3xl";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 pb-10 sm:px-6">
      {/* Editorial Top Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-300/80 pb-4 dark:border-neutral-800">
        <div className="flex items-center gap-4">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold tracking-[0.11em] text-neutral-500 uppercase transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
          <div className="border-l border-neutral-300/90 pl-4 dark:border-neutral-800">
            <h1 className="font-display text-lg font-bold tracking-tight text-neutral-950 sm:text-xl dark:text-white">
              {title}
            </h1>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 font-sans text-[11px] tracking-[0.06em] text-neutral-500 uppercase dark:text-neutral-400">
              <span className="font-medium text-neutral-700 dark:text-neutral-300">
                {currentQuestion.skillTag}
              </span>
              <span>·</span>
              <span>{DIFFICULTY_LABEL[currentQuestion.difficulty]}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            aria-pressed={miningEnabled}
            onClick={toggleMining}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 font-sans text-[11px] font-medium tracking-[0.08em] uppercase transition-colors",
              miningEnabled
                ? "text-neutral-900 hover:text-neutral-600 dark:text-neutral-200 dark:hover:text-neutral-400"
                : "text-neutral-400 hover:text-neutral-800 dark:text-neutral-500 dark:hover:text-neutral-200"
            )}
            title="Toggle click-to-look-up and save words in sentences and passages"
          >
            <span
              className={cn(
                "h-1.5 w-1.5 rounded-full transition-colors",
                miningEnabled
                  ? "bg-neutral-900 dark:bg-neutral-100"
                  : "border border-neutral-400 bg-transparent dark:border-neutral-600"
              )}
              aria-hidden="true"
            />
            <BookOpen className="h-3.5 w-3.5" />
            <span>{miningEnabled ? "Dictionary: On" : "Dictionary: Off"}</span>
          </button>

          {studyTip && (
            <button
              type="button"
              onClick={() => setShowStudyTip((v) => !v)}
              className={cn(
                "cursor-pointer px-1.5 py-0.5 font-sans text-[11px] font-semibold tracking-[0.08em] uppercase transition-colors",
                showStudyTip
                  ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                  : "text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
              )}
            >
              {showStudyTip ? "Hide tips" : "Tips"}
            </button>
          )}

          <div className="flex items-center gap-2 font-sans text-[11px] font-medium tracking-[0.08em] text-neutral-500 uppercase tabular-nums dark:text-neutral-400">
            {mode === "review" ? (
              <span>
                {reviewIndex + 1} / {reviewQueue.length}
              </span>
            ) : (
              <>
                <span>Solved: {sessionSolved}</span>
                {sessionSolved > 0 && (
                  <>
                    <span className="text-neutral-300 dark:text-neutral-700">·</span>
                    <span className="font-semibold text-neutral-950 dark:text-neutral-100">
                      {sessionAccuracy}%
                    </span>
                  </>
                )}
                {currentStreak >= 2 && (
                  <>
                    <span className="text-neutral-300 dark:text-neutral-700">·</span>
                    <span className="inline-flex items-center gap-0.5 text-neutral-700 dark:text-neutral-300">
                      <Flame className="h-3.5 w-3.5" />
                      {currentStreak}
                    </span>
                  </>
                )}
              </>
            )}
          </div>

          {mode === "endless" && sessionSolved > 0 && (
            <button
              type="button"
              onClick={() => setShowSummary(true)}
              className="cursor-pointer border border-neutral-300 bg-transparent px-2.5 py-1 font-sans text-[11px] font-semibold tracking-[0.08em] text-neutral-700 uppercase transition-colors hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-200 dark:hover:text-white"
            >
              Finish
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Tips */}
      {studyTip && showStudyTip && (
        <div className="mb-5 border-l-2 border-neutral-950 bg-neutral-200/40 py-3.5 pr-4 pl-4 dark:border-neutral-200 dark:bg-neutral-900/70">
          <ul className="space-y-1.5 text-sm text-neutral-800 dark:text-neutral-300">
            {studyTip.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 bg-neutral-500 dark:bg-neutral-500" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Question Renderer (IELTS-style crisp sans-serif) */}
      <div className="font-sans">
        {currentQuestion.type === "tfng" && (
          <TfngQuestion
            question={currentQuestion}
            selected={selectedAnswer ?? ""}
            isChecked={isChecked}
            onSelect={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "mcq" && (
          <McqQuestion
            question={currentQuestion}
            selected={selectedAnswer ?? ""}
            isChecked={isChecked}
            onSelect={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "cloze" && (
          <ClozeQuestion
            question={currentQuestion}
            selected={selectedAnswer ?? ""}
            isChecked={isChecked}
            onSelect={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "punctuation" && (
          <PunctuationQuestion
            question={currentQuestion}
            selected={selectedAnswer}
            isChecked={isChecked}
            onSelect={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "sentence-completion" && (
          <SentenceCompletionQuestion
            question={currentQuestion}
            value={selectedAnswer ?? ""}
            isChecked={isChecked}
            onChange={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "matching-headings" && (
          <MatchingHeadingsQuestion
            question={currentQuestion}
            selected={selectedAnswer ?? ""}
            isChecked={isChecked}
            onSelect={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "reading-mcq" && (
          <ReadingMcqQuestion
            question={currentQuestion}
            selected={selectedAnswer ?? ""}
            isChecked={isChecked}
            onSelect={(val) => setSelectedAnswer(val)}
          />
        )}
        {currentQuestion.type === "listening-gapfill" && (
          <ListeningGapFillQuestion
            question={currentQuestion}
            value={selectedAnswer ?? ""}
            isChecked={isChecked}
            onChange={(val) => setSelectedAnswer(val)}
          />
        )}
      </div>

      {/* Revealed Hints */}
      {!isChecked && hintsShown > 0 && (
        <div className={cn("mt-4 space-y-2 font-sans", contentWidthClass)}>
          {currentQuestion.hints.slice(0, hintsShown).map((hint, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 border-l-2 border-neutral-900 bg-[#fdfcf9] px-4 py-3 text-sm text-neutral-800 dark:border-neutral-200 dark:bg-[#141413] dark:text-neutral-200"
            >
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
              <div>
                <span className="font-semibold text-neutral-950 dark:text-white">
                  Hint {idx + 1}:
                </span>{" "}
                {hint}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Post-Check Explanation */}
      {isChecked && lastIsCorrect !== null && (
        <div
          className={cn(
            "mt-5 border border-l-2 p-5 font-sans",
            contentWidthClass,
            lastIsCorrect
              ? "border-emerald-200 border-l-emerald-600 bg-emerald-50/70 dark:border-emerald-800/70 dark:border-l-emerald-500 dark:bg-emerald-950/35"
              : "border-rose-200 border-l-rose-600 bg-rose-50/70 dark:border-rose-800/70 dark:border-l-rose-500 dark:bg-rose-950/35"
          )}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            {lastIsCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
            )}
            <div className="space-y-1 text-sm">
              <p
                className={cn(
                  "font-semibold",
                  lastIsCorrect
                    ? "text-emerald-950 dark:text-emerald-200"
                    : "text-rose-950 dark:text-rose-200"
                )}
              >
                {lastIsCorrect
                  ? "Correct"
                  : `Answer: ${getCorrectAnswerDisplay(currentQuestion)}`}
              </p>
              <p className="leading-relaxed text-neutral-800 dark:text-neutral-200">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Inline Action Row */}
      <div
        className={cn(
          "mt-4 flex items-center justify-end gap-3",
          contentWidthClass
        )}
      >
        {!isChecked && hintsShown < currentQuestion.hints.length && (
          <button
            type="button"
            onClick={() => setHintsShown((h) => h + 1)}
            className="inline-flex cursor-pointer items-center gap-1.5 px-3 py-2 font-sans text-[11px] font-semibold tracking-[0.08em] text-neutral-500 uppercase transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {hintsShown === 0
                ? `Hint (1/${currentQuestion.hints.length})`
                : `Next hint (${hintsShown + 1}/${currentQuestion.hints.length})`}
            </span>
          </button>
        )}

        {!isChecked ? (
          <button
            type="button"
            disabled={!canCheck}
            onClick={handleCheck}
            className={cn(
              "inline-flex items-center gap-2 border px-5 py-2.5 font-sans text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors",
              canCheck
                ? "cursor-pointer border-neutral-950 bg-neutral-950 text-white hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
                : "cursor-not-allowed border-neutral-200 bg-neutral-200/70 text-neutral-400 dark:border-neutral-800 dark:bg-neutral-800 dark:text-neutral-600"
            )}
          >
            <span>Check Answer</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex cursor-pointer items-center gap-2 border border-neutral-950 bg-neutral-950 px-5 py-2.5 font-sans text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <span>
              {mode === "review" && reviewIndex + 1 >= reviewQueue.length
                ? "Finish Review"
                : "Next Question"}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

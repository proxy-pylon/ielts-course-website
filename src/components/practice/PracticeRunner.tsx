"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookmarkPlus,
  BookMarked,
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
  foundation: "Band 6.5",
  "band-7": "Band 7.5",
  "band-8-plus": "Band 8.5+",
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
        <div className="rounded-xl border border-neutral-200 bg-white p-7 text-center sm:p-9">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-900">
            <Award className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-semibold text-neutral-950">
            Session Recap
          </h1>
          <p className="mt-1 text-sm text-neutral-500">{title}</p>

          <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 font-sans tabular-nums">
            <div>
              <p className="text-xs font-medium text-neutral-500">Solved</p>
              <p className="mt-1 text-2xl font-bold text-neutral-950">
                {sessionSolved}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-500">Correct</p>
              <p className="mt-1 text-2xl font-bold text-neutral-950">
                {sessionCorrect}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-neutral-500">Accuracy</p>
              <p className="mt-1 text-2xl font-bold text-neutral-950">
                {sessionSolved > 0 ? `${sessionAccuracy}%` : "—"}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {mode === "endless" && (
              <button
                type="button"
                onClick={handleContinueEndless}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Keep Practicing</span>
              </button>
            )}
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              <span>{backLabel}</span>
              <ArrowRight className="h-4 w-4" />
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
      {/* Compact Top Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
          <div>
            <h1 className="font-serif text-base font-semibold text-neutral-950 sm:text-lg">
              {title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 font-sans text-xs text-neutral-500">
              <span className="font-medium text-neutral-600">
                {currentQuestion.skillTag}
              </span>
              <span>·</span>
              <span>{DIFFICULTY_LABEL[currentQuestion.difficulty]}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-pressed={miningEnabled}
            onClick={toggleMining}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
              miningEnabled
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
            )}
            title="Toggle click-to-save words in sentences and passages"
          >
            <BookmarkPlus className="h-3.5 w-3.5" />
            <span>{miningEnabled ? "Mine words: ON" : "Mine words"}</span>
          </button>

          {studyTip && (
            <button
              type="button"
              onClick={() => setShowStudyTip((v) => !v)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
                showStudyTip
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
              )}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>{showStudyTip ? "Hide tips" : "Tips"}</span>
            </button>
          )}

          <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 font-sans text-xs font-medium text-neutral-700 tabular-nums">
            {mode === "review" ? (
              <span>
                {reviewIndex + 1} / {reviewQueue.length}
              </span>
            ) : (
              <>
                <span>Solved: {sessionSolved}</span>
                {sessionSolved > 0 && (
                  <>
                    <span className="text-neutral-300">·</span>
                    <span className="font-semibold text-neutral-950">
                      {sessionAccuracy}%
                    </span>
                  </>
                )}
                {currentStreak >= 2 && (
                  <>
                    <span className="text-neutral-300">·</span>
                    <span className="inline-flex items-center gap-0.5 text-neutral-700">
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
              className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-medium text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
            >
              Finish
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Tips */}
      {studyTip && showStudyTip && (
        <div className="mb-5 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
          <ul className="space-y-1.5 text-sm text-neutral-700">
            {studyTip.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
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
        <div className={cn("mt-4 space-y-2", contentWidthClass)}>
          {currentQuestion.hints.slice(0, hintsShown).map((hint, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-800"
            >
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" />
              <div>
                <span className="font-semibold text-neutral-950">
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
            "mt-5 rounded-xl border p-5 font-sans",
            contentWidthClass,
            lastIsCorrect
              ? "border-emerald-200 bg-emerald-50/70"
              : "border-rose-200 bg-rose-50/70"
          )}
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            {lastIsCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            )}
            <div className="space-y-1 text-sm">
              <p
                className={cn(
                  "font-semibold",
                  lastIsCorrect ? "text-emerald-950" : "text-rose-950"
                )}
              >
                {lastIsCorrect
                  ? "Correct"
                  : `Answer: ${getCorrectAnswerDisplay(currentQuestion)}`}
              </p>
              <p className="leading-relaxed text-neutral-800">
                {currentQuestion.explanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Inline Action Row */}
      <div
        className={cn(
          "mt-4 flex items-center justify-between gap-3",
          contentWidthClass
        )}
      >
        <div>
          {!isChecked && hintsShown < currentQuestion.hints.length && (
            <button
              type="button"
              onClick={() => setHintsShown((h) => h + 1)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
            >
              <Lightbulb className="h-4 w-4 text-neutral-500" />
              <span>
                {hintsShown === 0
                  ? `Hint (1/${currentQuestion.hints.length})`
                  : `Next hint (${hintsShown + 1}/${currentQuestion.hints.length})`}
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          {!isChecked ? (
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheck}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors",
                canCheck
                  ? "cursor-pointer bg-neutral-900 text-white hover:bg-neutral-800"
                  : "cursor-not-allowed bg-neutral-200 text-neutral-400"
              )}
            >
              <span>Check Answer</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              <span>
                {mode === "review" && reviewIndex + 1 >= reviewQueue.length
                  ? "Finish Review"
                  : "Next Question"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

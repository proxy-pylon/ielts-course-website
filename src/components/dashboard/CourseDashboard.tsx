"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import {
  getAccuracyPercent,
  getMissedQuestionIds,
  getRecentLessonAccuracy,
  getUnitStats,
} from "@/lib/engine/mastery";
import { cn } from "@/lib/utils";
import type { Lesson, UnitMetadata, UnitSlug } from "@/types";

interface CourseDashboardProps {
  units: UnitMetadata[];
  lessons: Lesson[];
}

export function CourseDashboard({ units, lessons }: CourseDashboardProps) {
  const { progress, isLoaded, resetProgress } = useProgress();
  const [activeFilter, setActiveFilter] = useState<"all" | UnitSlug>("all");
  const [openTipKey, setOpenTipKey] = useState<string | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const totalAnswered = isLoaded ? progress.attempts.length : 0;
  const overallAccuracy = isLoaded
    ? getAccuracyPercent(progress.attempts)
    : null;
  const missedCount = isLoaded
    ? getMissedQuestionIds(progress.attempts).length
    : 0;

  const visibleUnits =
    activeFilter === "all"
      ? units
      : units.filter((u) => u.slug === activeFilter);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Editorial Minimalist Header */}
      <section className="mb-8 flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-neutral-800">
        <div>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
            Your daily dose of IELTS improvement
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-neutral-500 tabular-nums sm:text-sm dark:text-neutral-400">
            <span>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                {totalAnswered}
              </strong>{" "}
              solved
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">·</span>
            <span>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                {overallAccuracy !== null ? `${overallAccuracy}%` : "—"}
              </strong>{" "}
              accuracy
            </span>
            <span className="text-neutral-300 dark:text-neutral-700">·</span>
            <span>
              <strong className="font-semibold text-neutral-900 dark:text-neutral-100">
                {isLoaded ? progress.streakDays : 0}d
              </strong>{" "}
              streak
            </span>
            {isLoaded && totalAnswered > 0 && (
              <>
                <span className="text-neutral-300 dark:text-neutral-700">·</span>
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="cursor-pointer font-medium text-neutral-400 underline-offset-4 transition-colors hover:text-neutral-800 hover:underline dark:text-neutral-500 dark:hover:text-neutral-200"
                >
                  Reset
                </button>
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {missedCount > 0 && (
            <Link
              href="/review"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:text-white"
            >
              <span>Review Missed ({missedCount})</span>
            </Link>
          )}

          <Link
            href="/practice/all"
            className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <span>Start Mixed Practice</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 6-Pillar Filter Tabs */}
      <div
        className="mb-6 flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Filter by IELTS category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          className={cn(
            "shrink-0 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
            activeFilter === "all"
              ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950"
              : "text-neutral-500 hover:bg-neutral-200/60 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-white"
          )}
        >
          All
        </button>
        {units.map((unit) => (
          <button
            key={unit.slug}
            type="button"
            role="tab"
            aria-selected={activeFilter === unit.slug}
            onClick={() => setActiveFilter(unit.slug)}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm",
              activeFilter === unit.slug
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950"
                : "text-neutral-500 hover:bg-neutral-200/60 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800/80 dark:hover:text-white"
            )}
          >
            <span>{unit.shortTitle}</span>
            {unit.comingSoon && (
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  activeFilter === unit.slug
                    ? "bg-neutral-500 dark:bg-neutral-400"
                    : "bg-neutral-300 dark:bg-neutral-700"
                )}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      {/* Skill Categories */}
      <section aria-label="Practice Categories" className="space-y-5">
        {visibleUnits.map((unit) => {
          const unitLessons = lessons.filter((l) => l.unitSlug === unit.slug);
          const isComingSoon =
            Boolean(unit.comingSoon) || unitLessons.length === 0;
          const stats = isLoaded
            ? getUnitStats(unit.slug, progress.attempts)
            : { answered: 0, accuracy: null };

          if (isComingSoon) {
            return (
              <article
                key={unit.slug}
                className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-neutral-200 bg-white/60 px-5 py-4 sm:px-6 dark:border-neutral-800 dark:bg-[#141414]/60"
              >
                <h2 className="font-serif text-lg font-semibold text-neutral-500 dark:text-neutral-500">
                  {unit.title}
                </h2>
                <span className="text-xs font-medium text-neutral-400 dark:text-neutral-600">
                  Coming soon
                </span>
              </article>
            );
          }

          return (
            <article
              key={unit.slug}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-5 py-4 sm:px-6 dark:border-neutral-800/80">
                <div className="flex flex-wrap items-baseline gap-x-2.5">
                  <h2 className="font-serif text-lg font-semibold text-neutral-950 dark:text-white">
                    {unit.title}
                  </h2>
                  {stats.answered > 0 && (
                    <span className="font-sans text-xs text-neutral-400 tabular-nums dark:text-neutral-500">
                      {stats.answered} solved
                      {stats.accuracy !== null && ` · ${stats.accuracy}%`}
                    </span>
                  )}
                </div>

                <Link
                  href={`/practice/${unit.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
                >
                  <span>Practice All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {unitLessons.map((lesson) => {
                  const rowKey = `${lesson.unitSlug}/${lesson.slug}`;
                  const tipOpen = openTipKey === rowKey;
                  const recent = isLoaded
                    ? getRecentLessonAccuracy(
                        lesson.unitSlug,
                        lesson.slug,
                        progress.attempts
                      )
                    : null;

                  return (
                    <div key={lesson.slug}>
                      <div className="group flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-neutral-50 sm:px-6 dark:hover:bg-neutral-900/70">
                        <Link
                          href={`/practice/${lesson.unitSlug}/${lesson.slug}`}
                          className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-800 transition-colors group-hover:text-neutral-950 sm:text-[15px] dark:text-neutral-200 dark:group-hover:text-white"
                        >
                          {lesson.title}
                        </Link>

                        <div className="flex shrink-0 items-center gap-4">
                          {recent && (
                            <span
                              className="font-sans text-xs font-semibold text-neutral-700 tabular-nums dark:text-neutral-300"
                              title={`Accuracy over your most recent ${recent.count} ${
                                recent.count === 1 ? "answer" : "answers"
                              }`}
                            >
                              {recent.percent}%{" "}
                              <span className="font-normal text-neutral-400 dark:text-neutral-500">
                                ({recent.correct}/{recent.count})
                              </span>
                            </span>
                          )}

                          <button
                            type="button"
                            aria-expanded={tipOpen}
                            onClick={() =>
                              setOpenTipKey(tipOpen ? null : rowKey)
                            }
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium transition-colors",
                              tipOpen
                                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-950"
                                : "text-neutral-400 hover:text-neutral-900 dark:text-neutral-500 dark:hover:text-neutral-100"
                            )}
                          >
                            <span>Tips</span>
                            <ChevronDown
                              className={cn(
                                "h-3 w-3 transition-transform",
                                tipOpen && "rotate-180"
                              )}
                            />
                          </button>

                          <Link
                            href={`/practice/${lesson.unitSlug}/${lesson.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950 group-hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white dark:group-hover:text-white"
                          >
                            <span>Practice</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                        </div>
                      </div>

                      {tipOpen && (
                        <div className="border-t border-neutral-100 bg-neutral-50/70 px-5 py-3.5 sm:px-6 dark:border-neutral-800/80 dark:bg-neutral-900/50">
                          <ul className="space-y-1.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                            {lesson.studyTip.bullets.map((bullet, i) => (
                              <li key={i} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-600" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>

      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          onClick={() => setConfirmResetOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-stats-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-6 shadow-xl dark:border-neutral-800 dark:bg-[#141414]"
          >
            <h2
              id="reset-stats-title"
              className="font-serif text-lg font-semibold text-neutral-950 dark:text-white"
            >
              Reset all practice stats?
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              This permanently clears your solved count, accuracy, streak, and
              missed questions. Your Word Bank flashcards will not be affected.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-700 hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmResetOpen(false);
                }}
                className="cursor-pointer rounded-lg bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                Reset stats
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

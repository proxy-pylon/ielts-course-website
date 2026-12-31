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

const LEFT_COLUMN_SLUGS = new Set<UnitSlug>(["listening", "reading", "writing"]);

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

  const leftColumnUnits = units.filter((u) => LEFT_COLUMN_SLUGS.has(u.slug));
  const rightColumnUnits = units.filter((u) => !LEFT_COLUMN_SLUGS.has(u.slug));

  const renderUnitSection = (unit: UnitMetadata) => {
    const unitLessons = lessons.filter((l) => l.unitSlug === unit.slug);
    const isComingSoon = Boolean(unit.comingSoon) || unitLessons.length === 0;
    const stats = isLoaded
      ? getUnitStats(unit.slug, progress.attempts)
      : { answered: 0, accuracy: null };

    if (isComingSoon) {
      return (
        <article
          key={unit.slug}
          className="border-t border-dashed border-neutral-300 pt-3.5 pb-1 dark:border-neutral-700"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-sans text-[11px] font-bold tracking-[0.14em] text-neutral-400 uppercase dark:text-neutral-500">
              {unit.title}
            </h2>
            <span className="font-serif text-xs text-neutral-400 italic dark:text-neutral-500">
              Coming soon
            </span>
          </div>
        </article>
      );
    }

    return (
      <article
        key={unit.slug}
        className="border-t-2 border-neutral-950 pt-3 dark:border-neutral-200"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5">
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <h2 className="font-sans text-[11px] font-bold tracking-[0.14em] text-neutral-950 uppercase dark:text-neutral-100">
              {unit.title}
            </h2>
            {stats.answered > 0 && (
              <span className="font-sans text-[11px] text-neutral-400 tabular-nums dark:text-neutral-500">
                {stats.answered} solved
                {stats.accuracy !== null && ` · ${stats.accuracy}%`}
              </span>
            )}
          </div>

          <Link
            href={`/practice/${unit.slug}`}
            className="inline-flex items-center gap-1 font-sans text-[11px] font-semibold tracking-[0.08em] text-neutral-700 uppercase underline-offset-4 transition-colors hover:text-neutral-950 hover:underline dark:text-neutral-300 dark:hover:text-white"
          >
            <span>Practice all</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>

        <div className="divide-y divide-neutral-200/90 border-t border-neutral-200/90 dark:divide-neutral-800 dark:border-neutral-800">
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
                <div className="group flex items-baseline justify-between gap-3 py-3 transition-colors">
                  <Link
                    href={`/practice/${lesson.unitSlug}/${lesson.slug}`}
                    className="min-w-0 flex-1 font-serif text-[16px] leading-snug font-medium text-neutral-900 decoration-neutral-400 underline-offset-4 transition-colors group-hover:text-neutral-950 group-hover:underline dark:text-neutral-100 dark:decoration-neutral-600 dark:group-hover:text-white"
                  >
                    {lesson.title}
                  </Link>

                  <div className="flex shrink-0 items-center gap-3">
                    {recent && (
                      <span
                        className="font-sans text-[11px] font-semibold text-neutral-700 tabular-nums dark:text-neutral-300"
                        title={`Accuracy over your most recent ${recent.count} ${
                          recent.count === 1 ? "answer" : "answers"
                        }`}
                      >
                        {recent.percent}%
                      </span>
                    )}

                    <button
                      type="button"
                      aria-expanded={tipOpen}
                      onClick={() => setOpenTipKey(tipOpen ? null : rowKey)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-0.5 px-1.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.08em] uppercase transition-colors",
                        tipOpen
                          ? "bg-neutral-950 text-white dark:bg-neutral-100 dark:text-neutral-950"
                          : "text-neutral-400 hover:text-neutral-950 dark:text-neutral-500 dark:hover:text-neutral-100"
                      )}
                    >
                      <span>Tips</span>
                      <ChevronDown
                        className={cn(
                          "h-2.5 w-2.5 transition-transform",
                          tipOpen && "rotate-180"
                        )}
                      />
                    </button>

                    <Link
                      href={`/practice/${lesson.unitSlug}/${lesson.slug}`}
                      aria-label={`Practice ${lesson.title}`}
                      className="inline-flex items-center text-neutral-400 transition-all group-hover:translate-x-0.5 group-hover:text-neutral-950 dark:text-neutral-500 dark:group-hover:text-white"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {tipOpen && (
                  <div className="mb-3 border-l-2 border-neutral-900 bg-neutral-200/40 py-2.5 pr-3 pl-3.5 dark:border-neutral-200 dark:bg-neutral-900/70">
                    <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                      {lesson.studyTip.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 bg-neutral-500 dark:bg-neutral-500" />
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
  };

  return (
    <div className="mx-auto max-w-5xl px-4 pt-4 pb-8 sm:px-6">
      {/* Front-Page Edition Stats & Action Strip */}
      <section className="flex flex-col gap-3.5 border-b border-neutral-300/90 pb-4 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-[11px] font-medium tracking-[0.11em] text-neutral-500 uppercase tabular-nums dark:text-neutral-400">
          <span>
            <strong className="font-semibold text-neutral-950 dark:text-neutral-100">
              {totalAnswered}
            </strong>{" "}
            solved
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">·</span>
          <span>
            <strong className="font-semibold text-neutral-950 dark:text-neutral-100">
              {overallAccuracy !== null ? `${overallAccuracy}%` : "-"}
            </strong>{" "}
            accuracy
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">·</span>
          <span>
            <strong className="font-semibold text-neutral-950 dark:text-neutral-100">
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
                className="cursor-pointer font-medium text-neutral-400 underline-offset-4 transition-colors hover:text-neutral-950 hover:underline dark:text-neutral-500 dark:hover:text-neutral-200"
              >
                Reset
              </button>
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {missedCount > 0 && (
            <Link
              href="/review"
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-transparent px-3.5 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-neutral-950 uppercase transition-colors hover:bg-neutral-950 hover:text-white dark:border-neutral-300 dark:text-neutral-100 dark:hover:bg-neutral-100 dark:hover:text-neutral-950"
            >
              <span>Review Missed ({missedCount})</span>
            </Link>
          )}

          <Link
            href="/practice/all"
            className="inline-flex items-center gap-1.5 border border-neutral-950 bg-neutral-950 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-white uppercase transition-colors hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <span>Start Mixed Practice</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Broadsheet Section Index Bar */}
      <div
        className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-neutral-200/90 py-3 dark:border-neutral-800"
        role="tablist"
        aria-label="Filter by IELTS category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          className={cn(
            "shrink-0 cursor-pointer pb-1 font-sans text-[11px] tracking-[0.12em] uppercase transition-colors",
            activeFilter === "all"
              ? "border-b-2 border-neutral-950 font-bold text-neutral-950 dark:border-neutral-100 dark:text-white"
              : "font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
          )}
        >
          All Sections
        </button>
        {units.map((unit) => (
          <button
            key={unit.slug}
            type="button"
            role="tab"
            aria-selected={activeFilter === unit.slug}
            onClick={() => setActiveFilter(unit.slug)}
            className={cn(
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 pb-1 font-sans text-[11px] tracking-[0.12em] uppercase transition-colors",
              activeFilter === unit.slug
                ? "border-b-2 border-neutral-950 font-bold text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "font-medium text-neutral-500 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            <span>{unit.shortTitle}</span>
            {unit.comingSoon && (
              <span
                className="h-1 w-1 rounded-full bg-neutral-400 dark:bg-neutral-600"
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      {/* Broadsheet Content: 2-Column Newspaper Grid on Desktop when All, Single Feature Column when Filtered */}
      {activeFilter === "all" ? (
        <section
          aria-label="Practice Categories"
          className="grid grid-cols-1 gap-y-9 md:grid-cols-2 md:gap-y-0"
        >
          <div className="space-y-9 md:border-r md:border-neutral-200/90 md:pr-8 dark:md:border-neutral-800">
            {leftColumnUnits.map(renderUnitSection)}
          </div>
          <div className="space-y-9 md:pl-8">
            {rightColumnUnits.map(renderUnitSection)}
          </div>
        </section>
      ) : (
        <section aria-label="Practice Categories" className="max-w-3xl space-y-8">
          {visibleUnits.map(renderUnitSection)}
        </section>
      )}

      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          onClick={() => setConfirmResetOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-stats-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm border border-neutral-300 border-t-2 border-t-neutral-950 bg-[#fdfcf9] p-6 shadow-xl dark:border-neutral-800 dark:border-t-neutral-100 dark:bg-[#141413]"
          >
            <h2
              id="reset-stats-title"
              className="font-display text-xl font-bold text-neutral-950 dark:text-white"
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
                className="cursor-pointer border border-neutral-300 bg-transparent px-3.5 py-2 font-sans text-[11px] font-semibold tracking-[0.08em] text-neutral-700 uppercase hover:border-neutral-950 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:border-neutral-200 dark:hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmResetOpen(false);
                }}
                className="cursor-pointer border border-neutral-950 bg-neutral-950 px-3.5 py-2 font-sans text-[11px] font-semibold tracking-[0.08em] text-white uppercase hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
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

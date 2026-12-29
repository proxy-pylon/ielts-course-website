"use client";

import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Infinity as InfinityIcon,
  RotateCcw,
  Target,
  Trash2,
} from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import {
  getAccuracyPercent,
  getMissedQuestionIds,
  getRecentLessonAccuracy,
  getUnitStats,
} from "@/lib/engine/mastery";
import { UnitIcon } from "@/components/ui/UnitIcon";
import { cn } from "@/lib/utils";
import type { Lesson, UnitMetadata } from "@/types";

interface CourseDashboardProps {
  units: UnitMetadata[];
  lessons: Lesson[];
}

export function CourseDashboard({ units, lessons }: CourseDashboardProps) {
  const { progress, isLoaded, resetProgress } = useProgress();

  const totalAnswered = isLoaded ? progress.attempts.length : 0;
  const overallAccuracy = isLoaded
    ? getAccuracyPercent(progress.attempts)
    : null;
  const missedCount = isLoaded
    ? getMissedQuestionIds(progress.attempts).length
    : 0;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Compact Top Bar */}
      <section className="mb-7 flex flex-col gap-5 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            IELTS Practice
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <Link
              href="/practice/all"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
            >
              <InfinityIcon className="h-4 w-4" />
              <span>Start Mixed Practice</span>
            </Link>

            {missedCount > 0 && (
              <Link
                href="/review"
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-100"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Review Missed ({missedCount})</span>
              </Link>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-center">
            <p className="text-[11px] font-medium text-slate-500 uppercase">
              Solved
            </p>
            <p className="mt-0.5 text-lg font-bold text-slate-900">
              {totalAnswered}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-center">
            <p className="text-[11px] font-medium text-slate-500 uppercase">
              Accuracy
            </p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-lg font-bold text-slate-900">
              <Target className="h-4 w-4 text-emerald-600" />
              <span>
                {overallAccuracy !== null ? `${overallAccuracy}%` : "—"}
              </span>
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-center">
            <p className="text-[11px] font-medium text-slate-500 uppercase">
              Streak
            </p>
            <p className="mt-0.5 flex items-center justify-center gap-1 text-lg font-bold text-slate-900">
              <Flame className="h-4 w-4 text-amber-500" />
              <span>{isLoaded ? progress.streakDays : 0}d</span>
            </p>
          </div>
        </div>
      </section>

      {/* Skill Categories */}
      <section aria-label="Practice Categories" className="space-y-4">
        {units.map((unit) => {
          const unitLessons = lessons.filter((l) => l.unitSlug === unit.slug);
          const stats = isLoaded
            ? getUnitStats(unit.slug, progress.attempts)
            : { answered: 0, accuracy: null };

          return (
            <article
              key={unit.slug}
              className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3.5">
                  <UnitIcon icon={unit.icon} accent={unit.accent} size="md" />
                  <div>
                    <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                      <Link
                        href={`/units/${unit.slug}`}
                        className="hover:text-blue-700 hover:underline"
                      >
                        {unit.title}
                      </Link>
                    </h2>
                    {stats.answered > 0 && (
                      <p className="text-xs text-slate-500">
                        {stats.answered} solved
                        {stats.accuracy !== null && ` · ${stats.accuracy}% accuracy`}
                      </p>
                    )}
                  </div>
                </div>

                <Link
                  href={`/practice/${unit.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 sm:text-sm"
                >
                  <span>Practice All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {unitLessons.map((lesson) => {
                  const recent = isLoaded
                    ? getRecentLessonAccuracy(
                        lesson.unitSlug,
                        lesson.slug,
                        progress.attempts
                      )
                    : null;

                  return (
                    <div
                      key={lesson.slug}
                      className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/70 sm:px-6"
                    >
                      <span className="truncate text-sm font-medium text-slate-800 sm:text-base">
                        {lesson.title}
                      </span>

                      <div className="flex shrink-0 items-center gap-3">
                        {recent && (
                          <span
                            className={cn(
                              "text-xs font-semibold tabular-nums",
                              recent.percent >= 80
                                ? "text-emerald-700"
                                : recent.percent >= 50
                                ? "text-amber-700"
                                : "text-rose-700"
                            )}
                            title={`Accuracy over your most recent ${recent.count} ${
                              recent.count === 1 ? "answer" : "answers"
                            }`}
                          >
                            {recent.percent}%{" "}
                            <span className="font-normal text-slate-400">
                              ({recent.correct}/{recent.count})
                            </span>
                          </span>
                        )}
                        <Link
                          href={`/practice/${lesson.unitSlug}/${lesson.slug}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                        >
                          <span>Practice</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>

      {isLoaded && totalAnswered > 0 && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Reset all locally saved practice history and stats?"
                )
              ) {
                resetProgress();
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Reset stats</span>
          </button>
        </div>
      )}
    </div>
  );
}

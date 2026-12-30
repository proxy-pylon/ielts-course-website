"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookMarked,
  ChevronDown,
  Infinity as InfinityIcon,
  RotateCcw,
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
import type { Lesson, UnitMetadata, UnitSlug } from "@/types";

interface CourseDashboardProps {
  units: UnitMetadata[];
  lessons: Lesson[];
}

export function CourseDashboard({ units, lessons }: CourseDashboardProps) {
  const { progress, isLoaded, resetProgress } = useProgress();
  const [activeFilter, setActiveFilter] = useState<"all" | UnitSlug>("all");
  const [openTipKey, setOpenTipKey] = useState<string | null>(null);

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
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      {/* Editorial Minimalist Header */}
      <section className="mb-7 flex flex-col gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-[26px]">
            IELTS Practice
          </h1>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-neutral-500 tabular-nums sm:text-sm">
            <span>
              <strong className="font-semibold text-neutral-900">
                {totalAnswered}
              </strong>{" "}
              solved
            </span>
            <span className="text-neutral-300">·</span>
            <span>
              <strong className="font-semibold text-neutral-900">
                {overallAccuracy !== null ? `${overallAccuracy}%` : "—"}
              </strong>{" "}
              accuracy
            </span>
            <span className="text-neutral-300">·</span>
            <span>
              <strong className="font-semibold text-neutral-900">
                {isLoaded ? progress.streakDays : 0}d
              </strong>{" "}
              streak
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {missedCount > 0 && (
            <Link
              href="/review"
              className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50"
            >
              <RotateCcw className="h-3.5 w-3.5 text-neutral-500" />
              <span>Review Missed ({missedCount})</span>
            </Link>
          )}

          <Link
            href="/practice/all"
            className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
          >
            <InfinityIcon className="h-4 w-4" />
            <span>Start Mixed Practice</span>
          </Link>
        </div>
      </section>

      {/* 6-Pillar Filter Tabs */}
      <div
        className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Filter by IELTS category"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeFilter === "all"}
          onClick={() => setActiveFilter("all")}
          className={cn(
            "shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
            activeFilter === "all"
              ? "bg-neutral-900 text-white"
              : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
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
              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:text-sm",
              activeFilter === unit.slug
                ? "bg-neutral-900 text-white"
                : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-950"
            )}
          >
            <span>{unit.shortTitle}</span>
            {unit.comingSoon && (
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  activeFilter === unit.slug
                    ? "bg-neutral-500"
                    : "bg-neutral-300"
                )}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      {/* Skill Categories */}
      <section aria-label="Practice Categories" className="space-y-4">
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
                className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-neutral-200 bg-white/60 px-5 py-4 sm:px-6"
              >
                <div className="flex items-center gap-3.5 opacity-60">
                  <UnitIcon icon={unit.icon} accent={unit.accent} size="md" />
                  <h2 className="text-base font-semibold text-neutral-700 sm:text-lg">
                    {unit.title}
                  </h2>
                </div>
                <span className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-500">
                  Coming soon
                </span>
              </article>
            );
          }

          return (
            <article
              key={unit.slug}
              className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-100 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3.5">
                  <UnitIcon icon={unit.icon} accent={unit.accent} size="md" />
                  <div>
                    <h2 className="text-base font-semibold text-neutral-950 sm:text-lg">
                      {unit.title}
                    </h2>
                    {stats.answered > 0 && (
                      <p className="text-xs text-neutral-500 tabular-nums">
                        {stats.answered} solved
                        {stats.accuracy !== null &&
                          ` · ${stats.accuracy}% accuracy`}
                      </p>
                    )}
                  </div>
                </div>

                <Link
                  href={`/practice/${unit.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-neutral-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-700 sm:text-sm"
                >
                  <span>Practice All</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-neutral-100">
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
                      <div className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-neutral-50/80 sm:px-6">
                        <span className="truncate text-sm font-medium text-neutral-800 sm:text-[15px]">
                          {lesson.title}
                        </span>

                        <div className="flex shrink-0 items-center gap-2">
                          {recent && (
                            <span
                              className="mr-1 text-xs font-semibold text-neutral-700 tabular-nums"
                              title={`Accuracy over your most recent ${recent.count} ${
                                recent.count === 1 ? "answer" : "answers"
                              }`}
                            >
                              {recent.percent}%{" "}
                              <span className="font-normal text-neutral-400">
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
                              "inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors",
                              tipOpen
                                ? "border-neutral-900 bg-neutral-900 text-white"
                                : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
                            )}
                          >
                            <BookMarked className="h-3.5 w-3.5" />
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
                            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-800 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                          >
                            <span>Practice</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>

                      {tipOpen && (
                        <div className="border-t border-neutral-100 bg-neutral-50/80 px-5 py-3.5 sm:px-6">
                          <ul className="space-y-1.5 text-sm text-neutral-600">
                            {lesson.studyTip.bullets.map((bullet, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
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

      {isLoaded && totalAnswered > 0 && (
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => {
              if (
                window.confirm(
                  "Reset all saved practice history and stats?"
                )
              ) {
                resetProgress();
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Reset stats</span>
          </button>
        </div>
      )}
    </div>
  );
}

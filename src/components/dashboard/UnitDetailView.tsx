"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookMarked, ChevronDown } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import {
  getRecentLessonAccuracy,
  getUnitStats,
} from "@/lib/engine/mastery";
import { UnitIcon } from "@/components/ui/UnitIcon";
import { cn } from "@/lib/utils";
import type { Lesson, UnitMetadata } from "@/types";

interface UnitDetailViewProps {
  unit: UnitMetadata;
  lessons: Lesson[];
}

export function UnitDetailView({ unit, lessons }: UnitDetailViewProps) {
  const { progress, isLoaded } = useProgress();
  const [openTipSlug, setOpenTipSlug] = useState<string | null>(null);
  const isComingSoon = Boolean(unit.comingSoon) || lessons.length === 0;
  const stats = isLoaded
    ? getUnitStats(unit.slug, progress.attempts)
    : { answered: 0, accuracy: null };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All skills</span>
      </Link>

      <header className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
        <div className="flex items-center gap-3.5">
          <UnitIcon icon={unit.icon} accent={unit.accent} size="lg" />
          <div>
            <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
              {unit.title}
            </h1>
            {stats.answered > 0 && (
              <p className="mt-0.5 text-xs text-slate-500">
                {stats.answered} solved
                {stats.accuracy !== null && ` · ${stats.accuracy}% accuracy`}
              </p>
            )}
          </div>
        </div>

        {isComingSoon ? (
          <span className="rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-500">
            Coming soon
          </span>
        ) : (
          <Link
            href={`/practice/${unit.slug}`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700"
          >
            <span>Practice All</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </header>

      {isComingSoon ? (
        <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-600">
            {unit.title} practice is coming soon.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {lessons.map((lesson) => {
            const recent = isLoaded
              ? getRecentLessonAccuracy(
                  lesson.unitSlug,
                  lesson.slug,
                  progress.attempts
                )
              : null;
            const tipOpen = openTipSlug === lesson.slug;

            return (
              <section
                key={lesson.slug}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      {lesson.title}
                    </h2>
                    {recent && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        Last {recent.count}:{" "}
                        <span
                          className={cn(
                            "font-semibold",
                            recent.percent >= 80
                              ? "text-emerald-700"
                              : recent.percent >= 50
                              ? "text-amber-700"
                              : "text-rose-700"
                          )}
                        >
                          {recent.percent}%
                        </span>{" "}
                        ({recent.correct}/{recent.count})
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenTipSlug(tipOpen ? null : lesson.slug)
                      }
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                    >
                      <BookMarked className="h-3.5 w-3.5 text-blue-600" />
                      <span>Tips</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform",
                          tipOpen && "rotate-180"
                        )}
                      />
                    </button>
                    <Link
                      href={`/practice/${lesson.unitSlug}/${lesson.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600 sm:text-sm"
                    >
                      <span>Practice</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {tipOpen && (
                  <div className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <ul className="space-y-1.5 text-sm text-slate-600">
                      {lesson.studyTip.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

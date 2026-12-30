"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import type { SupabaseClient } from "@supabase/supabase-js";
import { cn } from "@/lib/utils";

interface StudentStatRow {
  user_id: string;
  email: string;
  provider: string;
  created_at: string;
  streak_days: number;
  total_solved: number;
  accuracy_pct: number | null;
  vocab_cards_count: number;
  last_practiced: string | null;
}

interface HardestQuestionRow {
  question_id: string;
  unit_slug: string;
  lesson_slug: string;
  attempts_count: number;
  accuracy_pct: number;
}

interface StudentsAnalyticsTabProps {
  supabase: SupabaseClient | null;
  onEditQuestionById: (questionId: string) => void;
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
}

export function StudentsAnalyticsTab({
  supabase,
  onEditQuestionById,
}: StudentsAnalyticsTabProps) {
  const [students, setStudents] = useState<StudentStatRow[]>([]);
  const [hardest, setHardest] = useState<HardestQuestionRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAnalytics = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError(null);

    const [studentsRes, hardestRes] = await Promise.all([
      supabase.rpc("get_admin_student_stats"),
      supabase.rpc("get_admin_hardest_questions"),
    ]);

    setLoading(false);

    if (studentsRes.error || hardestRes.error) {
      const msg =
        studentsRes.error?.message ??
        hardestRes.error?.message ??
        "Could not load analytics.";
      setError(
        `${msg}. Run the updated supabase/schema.sql in Supabase SQL Editor to install the admin analytics functions.`
      );
      return;
    }

    setStudents((studentsRes.data ?? []) as StudentStatRow[]);
    setHardest((hardestRes.data ?? []) as HardestQuestionRow[]);
  }, [supabase]);

  useEffect(() => {
    void loadAnalytics();
  }, [loadAnalytics]);

  const totalSolvedAll = students.reduce(
    (sum, s) => sum + Number(s.total_solved ?? 0),
    0
  );
  const totalVocabAll = students.reduce(
    (sum, s) => sum + Number(s.vocab_cards_count ?? 0),
    0
  );

  return (
    <section className="mt-6 space-y-6 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-neutral-500 tabular-nums dark:text-neutral-400">
          <span>
            <strong className="font-semibold text-neutral-950 dark:text-white">
              {students.length}
            </strong>{" "}
            users
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">·</span>
          <span>
            <strong className="font-semibold text-neutral-950 dark:text-white">
              {totalSolvedAll}
            </strong>{" "}
            solved
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">·</span>
          <span>
            <strong className="font-semibold text-neutral-950 dark:text-white">
              {totalVocabAll}
            </strong>{" "}
            saved words
          </span>
        </p>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadAnalytics()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-400 hover:text-neutral-950 disabled:opacity-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white"
        >
          <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-neutral-300 bg-neutral-100 px-4 py-3 text-xs text-neutral-800 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200">
          {error}
        </div>
      )}

      {/* Students Table */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414]">
        <div className="border-b border-neutral-100 px-5 py-3.5 dark:border-neutral-800/80">
          <h2 className="font-serif text-base font-semibold text-neutral-950 dark:text-white">
            Student Progress
          </h2>
        </div>

        {students.length === 0 && !loading ? (
          <p className="p-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
            No registered students yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-neutral-100 text-xs font-medium text-neutral-400 dark:border-neutral-800/80 dark:text-neutral-500">
                <tr>
                  <th className="px-5 py-3 font-medium">Email</th>
                  <th className="px-3 py-3 font-medium">Sign-in</th>
                  <th className="px-3 py-3 text-right font-medium">Solved</th>
                  <th className="px-3 py-3 text-right font-medium">Accuracy</th>
                  <th className="px-3 py-3 text-right font-medium">Streak</th>
                  <th className="px-3 py-3 text-right font-medium">Words</th>
                  <th className="px-5 py-3 text-right font-medium">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {students.map((s) => (
                  <tr
                    key={s.user_id}
                    className="transition-colors hover:bg-neutral-50/80 dark:hover:bg-neutral-900/60"
                  >
                    <td className="px-5 py-3 font-medium text-neutral-900 dark:text-neutral-100">
                      {s.email}
                    </td>
                    <td className="px-3 py-3 text-xs text-neutral-500 capitalize dark:text-neutral-400">
                      {s.provider}
                    </td>
                    <td className="px-3 py-3 text-right font-medium text-neutral-800 tabular-nums dark:text-neutral-200">
                      {s.total_solved}
                    </td>
                    <td className="px-3 py-3 text-right font-medium text-neutral-800 tabular-nums dark:text-neutral-200">
                      {s.accuracy_pct !== null ? (
                        <span>{s.accuracy_pct}%</span>
                      ) : (
                        <span className="text-neutral-400 dark:text-neutral-600">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right text-neutral-600 tabular-nums dark:text-neutral-400">
                      {s.streak_days}d
                    </td>
                    <td className="px-3 py-3 text-right text-neutral-600 tabular-nums dark:text-neutral-400">
                      {s.vocab_cards_count}
                    </td>
                    <td className="px-5 py-3 text-right text-xs text-neutral-500 dark:text-neutral-400">
                      {formatDate(s.last_practiced)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Hardest Questions */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#141414]">
        <div className="border-b border-neutral-100 px-5 py-3.5 dark:border-neutral-800/80">
          <h2 className="font-serif text-base font-semibold text-neutral-950 dark:text-white">
            Lowest Accuracy Questions
          </h2>
          <p className="mt-0.5 text-xs text-neutral-400 dark:text-neutral-500">
            Questions with 2+ student attempts
          </p>
        </div>

        {hardest.length === 0 ? (
          <p className="p-6 text-center text-sm text-neutral-500 dark:text-neutral-400">
            Questions with 2 or more student attempts will appear here.
          </p>
        ) : (
          <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
            {hardest.map((row) => (
              <div
                key={row.question_id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 transition-colors hover:bg-neutral-50/80 dark:hover:bg-neutral-900/60"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-mono font-semibold text-neutral-900 dark:text-neutral-100">
                    {row.question_id}
                  </span>
                  <span>·</span>
                  <span>
                    {row.unit_slug} / {row.lesson_slug}
                  </span>
                  <span>·</span>
                  <span className="tabular-nums">
                    {row.attempts_count} attempts
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold text-neutral-800 tabular-nums dark:text-neutral-200">
                    {row.accuracy_pct}%
                  </span>
                  <button
                    type="button"
                    onClick={() => onEditQuestionById(row.question_id)}
                    className="cursor-pointer text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
                  >
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

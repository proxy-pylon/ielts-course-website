"use client";

import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  Flame,
  Pencil,
  RefreshCw,
  Users,
} from "lucide-react";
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
    <section className="mt-5 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid flex-1 grid-cols-3 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <p className="text-xs font-medium text-slate-500">
              Registered Users
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold text-slate-900">
              <Users className="h-5 w-5 text-blue-600" />
              <span>{students.length}</span>
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <p className="text-xs font-medium text-slate-500">Total Solved</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">
              {totalSolvedAll}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
            <p className="text-xs font-medium text-slate-500">
              Mined Vocab Cards
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold text-slate-900">
              <Bookmark className="h-5 w-5 text-amber-500" />
              <span>{totalVocabAll}</span>
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={() => void loadAnalytics()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw className={cn("h-3.5 w-3.5", loading && "animate-spin")} />
          <span>Refresh</span>
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
          {error}
        </div>
      )}

      {/* Students Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="border-b border-slate-100 px-5 py-3.5">
          <h2 className="text-sm font-bold text-slate-900">
            Student Progress
          </h2>
        </div>

        {students.length === 0 && !loading ? (
          <p className="p-6 text-center text-sm text-slate-500">
            No registered students yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-xs font-semibold text-slate-500">
                <tr>
                  <th className="px-5 py-3">Email</th>
                  <th className="px-3 py-3">Sign-in</th>
                  <th className="px-3 py-3 text-right">Solved</th>
                  <th className="px-3 py-3 text-right">Accuracy</th>
                  <th className="px-3 py-3 text-right">Streak</th>
                  <th className="px-3 py-3 text-right">Words</th>
                  <th className="px-5 py-3 text-right">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((s) => (
                  <tr key={s.user_id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3 font-medium text-slate-900">
                      {s.email}
                    </td>
                    <td className="px-3 py-3">
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 capitalize">
                        {s.provider}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums text-slate-800">
                      {s.total_solved}
                    </td>
                    <td className="px-3 py-3 text-right font-semibold tabular-nums">
                      {s.accuracy_pct !== null ? (
                        <span
                          className={cn(
                            Number(s.accuracy_pct) >= 80
                              ? "text-emerald-700"
                              : Number(s.accuracy_pct) >= 50
                              ? "text-amber-700"
                              : "text-rose-700"
                          )}
                        >
                          {s.accuracy_pct}%
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-slate-700">
                      <span className="inline-flex items-center gap-0.5">
                        <Flame className="h-3.5 w-3.5 text-amber-500" />
                        {s.streak_days}d
                      </span>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-slate-700">
                      {s.vocab_cards_count}
                    </td>
                    <td className="px-5 py-3 text-right text-xs text-slate-500">
                      {formatDate(s.last_practiced)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Hardest / Most-Missed Questions (quality signal!) */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3.5">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          <h2 className="text-sm font-bold text-slate-900">
            Hardest Questions (Lowest Accuracy · 2+ Attempts)
          </h2>
        </div>

        {hardest.length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-500">
            Questions with 2 or more student attempts will appear here so you
            can spot confusing prompts or weak distractors.
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {hardest.map((row) => (
              <div
                key={row.question_id}
                className="flex items-center justify-between gap-3 px-5 py-3"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-semibold text-slate-800">
                    {row.question_id}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                    {row.unit_slug} / {row.lesson_slug}
                  </span>
                  <span className="text-slate-400">
                    {row.attempts_count} attempts
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      "text-xs font-bold tabular-nums",
                      Number(row.accuracy_pct) < 50
                        ? "text-rose-700"
                        : "text-amber-700"
                    )}
                  >
                    {row.accuracy_pct}% accuracy
                  </span>
                  <button
                    type="button"
                    onClick={() => onEditQuestionById(row.question_id)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Pencil className="h-3 w-3" />
                    <span>Inspect / Edit</span>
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

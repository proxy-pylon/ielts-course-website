import type { SupabaseClient } from "@supabase/supabase-js";
import { UnitSlugSchema } from "@/lib/schemas/content";
import { calculateRollingSkillLevel } from "@/lib/engine/mastery";
import {
  createEmptyProgressState,
  makeLessonKey,
} from "./progress-repository";
import { mergeGuestProgress } from "./remote-repo";
import type {
  LessonProgress,
  QuestionAttempt,
  UserProgressState,
} from "@/types";

interface AttemptRow {
  question_id: string;
  unit_slug: string;
  lesson_slug: string;
  is_correct: boolean;
  used_hint: boolean;
  answered_at: string;
}

interface StatsRow {
  streak_days: number;
  last_active_date: string | null;
}

export function buildLessonsMapFromAttempts(
  attempts: QuestionAttempt[]
): Record<string, LessonProgress> {
  const grouped = new Map<string, QuestionAttempt[]>();
  for (const attempt of attempts) {
    const key = makeLessonKey(attempt.unitSlug, attempt.lessonSlug);
    const list = grouped.get(key) ?? [];
    list.push(attempt);
    grouped.set(key, list);
  }

  const lessons: Record<string, LessonProgress> = {};
  for (const [key, list] of grouped.entries()) {
    const latest = list[list.length - 1];
    const totalAnswered = list.length;
    const totalCorrect = list.filter((a) => a.isCorrect).length;
    const accuracy = Math.round((totalCorrect / totalAnswered) * 100);
    lessons[key] = {
      lessonSlug: latest.lessonSlug,
      unitSlug: latest.unitSlug,
      mastery: calculateRollingSkillLevel(list),
      bestScore: accuracy,
      attemptsCount: totalAnswered,
      totalAnswered,
      totalCorrect,
      lastPracticedAt: latest.answeredAt,
    };
  }
  return lessons;
}

export async function fetchRemoteProgress(
  supabase: SupabaseClient,
  userId: string
): Promise<UserProgressState> {
  const [attemptsRes, statsRes] = await Promise.all([
    supabase
      .from("question_attempts")
      .select(
        "question_id, unit_slug, lesson_slug, is_correct, used_hint, answered_at"
      )
      .eq("user_id", userId)
      .order("answered_at", { ascending: false })
      .limit(1000),
    supabase
      .from("user_stats")
      .select("streak_days, last_active_date")
      .eq("user_id", userId)
      .maybeSingle(),
  ]);

  if (attemptsRes.error) {
    throw attemptsRes.error;
  }
  if (statsRes.error) {
    throw statsRes.error;
  }

  const rows = ((attemptsRes.data ?? []) as AttemptRow[]).reverse();
  const attempts: QuestionAttempt[] = [];
  for (const row of rows) {
    const parsedUnit = UnitSlugSchema.safeParse(row.unit_slug);
    if (!parsedUnit.success) continue;
    attempts.push({
      questionId: row.question_id,
      unitSlug: parsedUnit.data,
      lessonSlug: row.lesson_slug,
      isCorrect: row.is_correct,
      usedHint: row.used_hint,
      answeredAt: row.answered_at,
    });
  }

  const stats = statsRes.data as StatsRow | null;
  return {
    version: 1,
    userId,
    lessons: buildLessonsMapFromAttempts(attempts),
    attempts,
    streakDays: stats?.streak_days ?? 0,
    lastActiveDate: stats?.last_active_date ?? null,
  };
}

export async function saveRemoteAttempt(
  supabase: SupabaseClient,
  userId: string,
  attempt: QuestionAttempt,
  streakDays: number,
  lastActiveDate: string
): Promise<void> {
  const [attemptRes, statsRes] = await Promise.all([
    supabase.from("question_attempts").upsert(
      {
        user_id: userId,
        question_id: attempt.questionId,
        unit_slug: attempt.unitSlug,
        lesson_slug: attempt.lessonSlug,
        is_correct: attempt.isCorrect,
        used_hint: attempt.usedHint,
        answered_at: attempt.answeredAt,
      },
      {
        onConflict: "user_id,question_id,answered_at",
        ignoreDuplicates: true,
      }
    ),
    supabase.from("user_stats").upsert(
      {
        user_id: userId,
        streak_days: streakDays,
        last_active_date: lastActiveDate,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    ),
  ]);

  if (attemptRes.error) throw attemptRes.error;
  if (statsRes.error) throw statsRes.error;
}

export async function migrateGuestToRemote(
  supabase: SupabaseClient,
  userId: string,
  guestState: UserProgressState
): Promise<UserProgressState> {
  const remoteState = await fetchRemoteProgress(supabase, userId);

  if (guestState.attempts.length === 0) {
    return remoteState;
  }

  const merged = mergeGuestProgress(guestState, remoteState);

  const attemptRows = guestState.attempts.map((a) => ({
    user_id: userId,
    question_id: a.questionId,
    unit_slug: a.unitSlug,
    lesson_slug: a.lessonSlug,
    is_correct: a.isCorrect,
    used_hint: a.usedHint,
    answered_at: a.answeredAt,
  }));

  const [attemptsRes, statsRes] = await Promise.all([
    supabase.from("question_attempts").upsert(attemptRows, {
      onConflict: "user_id,question_id,answered_at",
      ignoreDuplicates: true,
    }),
    supabase.from("user_stats").upsert(
      {
        user_id: userId,
        streak_days: merged.streakDays,
        last_active_date: merged.lastActiveDate,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    ),
  ]);

  if (attemptsRes.error) throw attemptsRes.error;
  if (statsRes.error) throw statsRes.error;

  return {
    ...merged,
    lessons: buildLessonsMapFromAttempts(merged.attempts),
  };
}

export async function resetRemoteProgress(
  supabase: SupabaseClient,
  userId: string
): Promise<UserProgressState> {
  const [attemptsRes, statsRes] = await Promise.all([
    supabase.from("question_attempts").delete().eq("user_id", userId),
    supabase.from("user_stats").delete().eq("user_id", userId),
  ]);

  if (attemptsRes.error) throw attemptsRes.error;
  if (statsRes.error) throw statsRes.error;

  return createEmptyProgressState(userId);
}

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getAllLessons, getLesson, getLessonsByUnit } from "@/lib/content-loader";
import {
  parseQuestionRows,
  type QuestionRow,
} from "@/lib/questions-codec";
import type { PracticeItem } from "@/lib/engine/selector";
import type { UnitSlug } from "@/types";

function getFallbackItems(filter?: {
  unitSlug?: UnitSlug;
  lessonSlug?: string;
}): PracticeItem[] {
  if (filter?.unitSlug && filter?.lessonSlug) {
    const lesson = getLesson(filter.unitSlug, filter.lessonSlug);
    if (!lesson) return [];
    return lesson.questions.map((question) => ({
      question,
      unitSlug: lesson.unitSlug,
      lessonSlug: lesson.slug,
    }));
  }

  if (filter?.unitSlug) {
    return getLessonsByUnit(filter.unitSlug).flatMap((lesson) =>
      lesson.questions.map((question) => ({
        question,
        unitSlug: lesson.unitSlug,
        lessonSlug: lesson.slug,
      }))
    );
  }

  return getAllLessons().flatMap((lesson) =>
    lesson.questions.map((question) => ({
      question,
      unitSlug: lesson.unitSlug,
      lessonSlug: lesson.slug,
    }))
  );
}

/**
 * Loads live questions from Supabase `public.questions` when populated,
 * falling back seamlessly to built-in `src/content/` questions if the DB table
 * is empty or unreachable.
 */
export async function loadPracticeItems(filter?: {
  unitSlug?: UnitSlug;
  lessonSlug?: string;
}): Promise<PracticeItem[]> {
  const fallback = getFallbackItems(filter);

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return fallback;

    let query = supabase
      .from("questions")
      .select("id, unit_slug, lesson_slug, type, difficulty, status, payload, created_at")
      .eq("status", "published")
      .order("created_at", { ascending: true });

    if (filter?.unitSlug) {
      query = query.eq("unit_slug", filter.unitSlug);
    }
    if (filter?.lessonSlug) {
      query = query.eq("lesson_slug", filter.lessonSlug);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return fallback;
    }

    const parsed = parseQuestionRows(data as QuestionRow[]);
    return parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

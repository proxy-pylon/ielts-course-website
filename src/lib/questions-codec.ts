import { z } from "zod";
import {
  normalizeUnitSlug,
  QuestionSchema,
  UnitSlugSchema,
} from "@/lib/schemas/content";
import type { PracticeItem } from "@/lib/engine/selector";
import type { Question, UnitSlug } from "@/types";

export type QuestionStatus = "draft" | "published";

export interface QuestionRow {
  id: string;
  unit_slug: string;
  lesson_slug: string;
  type: string;
  difficulty: string;
  status?: string | null;
  payload: unknown;
  created_at?: string;
}

export interface ManagedQuestionItem extends PracticeItem {
  status: QuestionStatus;
  createdAt?: string;
}

export const BulkQuestionItemSchema = z.object({
  unitSlug: UnitSlugSchema,
  lessonSlug: z.string().min(1),
  question: QuestionSchema,
});

export type BulkQuestionItem = z.infer<typeof BulkQuestionItemSchema>;

export function normalizeQuestionStatus(raw?: string | null): QuestionStatus {
  return raw === "draft" ? "draft" : "published";
}

export function toQuestionRow(
  item: PracticeItem,
  status: QuestionStatus = "published"
): {
  id: string;
  unit_slug: UnitSlug;
  lesson_slug: string;
  type: Question["type"];
  difficulty: Question["difficulty"];
  status: QuestionStatus;
  payload: Question;
  updated_at: string;
} {
  return {
    id: item.question.id,
    unit_slug: item.unitSlug,
    lesson_slug: item.lessonSlug,
    type: item.question.type,
    difficulty: item.question.difficulty,
    status,
    payload: item.question,
    updated_at: new Date().toISOString(),
  };
}

export function parseQuestionRows(rows: QuestionRow[]): PracticeItem[] {
  const items: PracticeItem[] = [];
  for (const row of rows) {
    const unitSlug = normalizeUnitSlug(row.unit_slug);
    if (!unitSlug) continue;
    const parsedQuestion = QuestionSchema.safeParse(row.payload);
    if (!parsedQuestion.success) continue;
    items.push({
      unitSlug,
      lessonSlug: row.lesson_slug,
      question: parsedQuestion.data,
    });
  }
  return items;
}

export function parseManagedQuestionRows(
  rows: QuestionRow[]
): ManagedQuestionItem[] {
  const items: ManagedQuestionItem[] = [];
  for (const row of rows) {
    const unitSlug = normalizeUnitSlug(row.unit_slug);
    if (!unitSlug) continue;
    const parsedQuestion = QuestionSchema.safeParse(row.payload);
    if (!parsedQuestion.success) continue;
    items.push({
      unitSlug,
      lessonSlug: row.lesson_slug,
      question: parsedQuestion.data,
      status: normalizeQuestionStatus(row.status),
      createdAt: row.created_at,
    });
  }
  return items;
}

export interface BulkValidationResult {
  valid: PracticeItem[];
  errors: Array<{ index: number; message: string }>;
}

/**
 * Validates raw JSON array for bulk import. Supports either:
 * 1) [{ unitSlug, lessonSlug, question: { ... } }]
 * 2) [{ unitSlug, lessonSlug, id, type, prompt, ... }] (flat format)
 */
export function validateBulkImportJson(
  rawJson: string,
  defaultUnitSlug?: UnitSlug,
  defaultLessonSlug?: string
): BulkValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    return {
      valid: [],
      errors: [
        {
          index: 0,
          message: `Invalid JSON: ${
            err instanceof Error ? err.message : "parse error"
          }`,
        },
      ],
    };
  }

  const list = Array.isArray(parsed) ? parsed : [parsed];
  const valid: PracticeItem[] = [];
  const errors: Array<{ index: number; message: string }> = [];

  list.forEach((entry, index) => {
    if (typeof entry !== "object" || entry === null) {
      errors.push({ index, message: "Item must be a JSON object." });
      return;
    }

    const record = entry as Record<string, unknown>;
    const rawUnit =
      typeof record.unitSlug === "string"
        ? record.unitSlug
        : defaultUnitSlug ?? "";
    const rawLesson =
      typeof record.lessonSlug === "string"
        ? record.lessonSlug
        : defaultLessonSlug ?? "";

    const unitSlug = normalizeUnitSlug(rawUnit);
    if (!unitSlug) {
      errors.push({
        index,
        message: `Invalid or missing unitSlug ("${rawUnit}"). Expected reading, writing, grammar, or vocabulary.`,
      });
      return;
    }
    if (!rawLesson.trim()) {
      errors.push({ index, message: "Missing lessonSlug." });
      return;
    }

    const candidateQuestion =
      typeof record.question === "object" && record.question !== null
        ? record.question
        : record;

    const checked = QuestionSchema.safeParse(candidateQuestion);
    if (!checked.success) {
      const summary = checked.error.issues
        .map((i) => `${i.path.join(".") || "question"}: ${i.message}`)
        .join("; ");
      errors.push({ index, message: summary });
      return;
    }

    valid.push({
      unitSlug,
      lessonSlug: rawLesson.trim(),
      question: checked.data,
    });
  });

  return { valid, errors };
}

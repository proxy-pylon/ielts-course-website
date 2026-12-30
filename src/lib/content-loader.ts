import { LessonSchema, UnitMetadataSchema } from "@/lib/schemas/content";
import { UNITS } from "@/content/curriculum";
import { listeningLessons } from "@/content/listening";
import { readingTfngLessons } from "@/content/reading-tfng";
import { grammarLessons } from "@/content/grammar";
import { punctuationLessons } from "@/content/punctuation";
import { linkingWordsLessons } from "@/content/linking-words";
import { vocabularyLessons } from "@/content/vocabulary";
import { readingExtraByLesson } from "@/content/expansions/reading-extra";
import { writingExtraByLesson } from "@/content/expansions/writing-extra";
import { grammarExtraByLesson } from "@/content/expansions/grammar-extra";
import { vocabularyExtraByLesson } from "@/content/expansions/vocabulary-extra";
import type { Lesson, Question, UnitMetadata, UnitSlug } from "@/types";

const BASE_LESSONS: Lesson[] = [
  ...listeningLessons,
  ...readingTfngLessons,
  ...grammarLessons,
  ...punctuationLessons,
  ...linkingWordsLessons,
  ...vocabularyLessons,
];

const EXTRA_BY_LESSON: Record<string, Question[]> = {
  ...readingExtraByLesson,
  ...writingExtraByLesson,
  ...grammarExtraByLesson,
  ...vocabularyExtraByLesson,
};

const MERGED_LESSONS: Lesson[] = BASE_LESSONS.map((lesson) => {
  const extras = EXTRA_BY_LESSON[lesson.slug];
  if (!extras || extras.length === 0) return lesson;
  return {
    ...lesson,
    questions: [...lesson.questions, ...extras],
  };
});

let cachedLessons: Lesson[] | null = null;
let cachedUnits: UnitMetadata[] | null = null;

export function getAllUnits(): UnitMetadata[] {
  if (!cachedUnits) {
    cachedUnits = UNITS.map((u) => UnitMetadataSchema.parse(u));
  }
  return cachedUnits;
}

export function getUnitBySlug(slug: string): UnitMetadata | undefined {
  return getAllUnits().find((u) => u.slug === slug);
}

export function getAllLessons(): Lesson[] {
  if (!cachedLessons) {
    cachedLessons = MERGED_LESSONS.map((lesson) => LessonSchema.parse(lesson));
  }
  return cachedLessons;
}

export function getLessonsByUnit(unitSlug: UnitSlug): Lesson[] {
  return getAllLessons().filter((lesson) => lesson.unitSlug === unitSlug);
}

export function getLesson(
  unitSlug: string,
  lessonSlug: string
): Lesson | undefined {
  return getAllLessons().find(
    (lesson) => lesson.unitSlug === unitSlug && lesson.slug === lessonSlug
  );
}

export interface QuestionWithLocation {
  question: Question;
  unitSlug: UnitSlug;
  lessonSlug: string;
  lessonTitle: string;
}

export function getQuestionsByIds(ids: string[]): QuestionWithLocation[] {
  const index = new Map<string, QuestionWithLocation>();
  for (const lesson of getAllLessons()) {
    for (const question of lesson.questions) {
      index.set(question.id, {
        question,
        unitSlug: lesson.unitSlug,
        lessonSlug: lesson.slug,
        lessonTitle: lesson.title,
      });
    }
  }
  const result: QuestionWithLocation[] = [];
  for (const id of ids) {
    const found = index.get(id);
    if (found) result.push(found);
  }
  return result;
}

import { describe, expect, it } from "vitest";
import { getAllLessons, getAllUnits } from "@/lib/content-loader";

describe("IELTS drill content integrity", () => {
  it("loads all 5 curriculum units with valid metadata", () => {
    const units = getAllUnits();
    expect(units.map((u) => u.slug)).toEqual([
      "reading-tfng",
      "grammar",
      "punctuation",
      "linking-words",
      "vocabulary",
    ]);
  });

  it("validates every lesson and ensures unique question IDs across the entire bank", () => {
    const lessons = getAllLessons();
    expect(lessons.length).toBeGreaterThanOrEqual(10);

    const seenIds = new Set<string>();
    const seenLessonKeys = new Set<string>();

    for (const lesson of lessons) {
      const lessonKey = `${lesson.unitSlug}/${lesson.slug}`;
      expect(seenLessonKeys.has(lessonKey)).toBe(false);
      seenLessonKeys.add(lessonKey);

      for (const question of lesson.questions) {
        expect(seenIds.has(question.id)).toBe(false);
        seenIds.add(question.id);
      }
    }
  });

  it("ensures every unit has at least one lesson", () => {
    const units = getAllUnits();
    const lessons = getAllLessons();
    for (const unit of units) {
      const unitLessons = lessons.filter((l) => l.unitSlug === unit.slug);
      expect(unitLessons.length).toBeGreaterThan(0);
    }
  });
});

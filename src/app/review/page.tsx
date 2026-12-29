import { ReviewClient } from "@/components/practice/ReviewClient";
import { getAllLessons } from "@/lib/content-loader";
import type { PracticeItem } from "@/components/practice/PracticeRunner";

export default function ReviewPage() {
  const allItems: PracticeItem[] = getAllLessons().flatMap((lesson) =>
    lesson.questions.map((question) => ({
      question,
      unitSlug: lesson.unitSlug,
      lessonSlug: lesson.slug,
    }))
  );

  return <ReviewClient allItems={allItems} />;
}

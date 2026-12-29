import {
  PracticeRunner,
  type PracticeItem,
} from "@/components/practice/PracticeRunner";
import { getAllLessons } from "@/lib/content-loader";

export default function PracticeAllPage() {
  const items: PracticeItem[] = getAllLessons().flatMap((lesson) =>
    lesson.questions.map((question) => ({
      question,
      unitSlug: lesson.unitSlug,
      lessonSlug: lesson.slug,
    }))
  );

  return (
    <PracticeRunner
      title="Mixed IELTS Practice"
      backHref="/"
      backLabel="All Skills"
      items={items}
      mode="endless"
    />
  );
}

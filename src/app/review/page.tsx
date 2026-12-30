import { ReviewClient } from "@/components/practice/ReviewClient";
import { loadPracticeItems } from "@/lib/questions-db";

export const dynamic = "force-dynamic";

export default async function ReviewPage() {
  const allItems = await loadPracticeItems();
  return <ReviewClient allItems={allItems} />;
}

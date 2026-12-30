import { PracticeRunner } from "@/components/practice/PracticeRunner";
import { loadPracticeItems } from "@/lib/questions-db";

export const dynamic = "force-dynamic";

export default async function PracticeAllPage() {
  const items = await loadPracticeItems();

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

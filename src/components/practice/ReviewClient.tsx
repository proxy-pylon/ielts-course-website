"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useProgress } from "@/hooks/use-progress";
import { getMissedQuestionIds } from "@/lib/engine/mastery";
import { PracticeRunner, type PracticeItem } from "./PracticeRunner";

interface ReviewClientProps {
  allItems: PracticeItem[];
}

export function ReviewClient({ allItems }: ReviewClientProps) {
  const { progress, isLoaded } = useProgress();

  if (!isLoaded) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 text-center text-sm text-neutral-500 dark:text-neutral-400">
        Loading review queue…
      </div>
    );
  }

  const missedIds = new Set(getMissedQuestionIds(progress.attempts));
  const itemsToReview = allItems.filter((item) =>
    missedIds.has(item.question.id)
  );

  if (itemsToReview.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
        <div className="border border-neutral-300/90 border-t-2 border-t-neutral-950 bg-[#fdfcf9] p-8 text-center dark:border-neutral-800 dark:border-t-neutral-100 dark:bg-[#141413]">
          <div className="mx-auto flex h-10 w-10 items-center justify-center border border-neutral-300 text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-xl font-bold text-neutral-950 dark:text-white">
            No missed questions to review
          </h1>
          <Link
            href="/practice/all"
            className="mt-5 inline-flex items-center gap-2 border border-neutral-950 bg-neutral-950 px-4 py-2 font-sans text-[11px] font-semibold tracking-[0.09em] text-white uppercase transition-colors hover:bg-neutral-800 dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            <span>Start Mixed Practice</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <PracticeRunner
      title="Missed Questions"
      backHref="/"
      backLabel="All Skills"
      items={itemsToReview}
      mode="review"
    />
  );
}

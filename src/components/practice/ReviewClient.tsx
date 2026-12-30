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
      <div className="mx-auto max-w-3xl px-4 py-14 text-center text-sm text-slate-500">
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
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 text-neutral-700">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-lg font-semibold text-neutral-950">
            No missed questions to review
          </h1>
          <Link
            href="/practice/all"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
          >
            <span>Start Mixed Practice</span>
            <ArrowRight className="h-4 w-4" />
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

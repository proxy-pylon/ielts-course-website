"use client";

import { useState } from "react";
import { CheckCircle2, SkipForward } from "lucide-react";
import { TfngQuestion } from "@/components/practice/questions/TfngQuestion";
import { McqQuestion } from "@/components/practice/questions/McqQuestion";
import { ClozeQuestion } from "@/components/practice/questions/ClozeQuestion";
import { PunctuationQuestion } from "@/components/practice/questions/PunctuationQuestion";
import { SentenceCompletionQuestion } from "@/components/practice/questions/SentenceCompletionQuestion";
import { MatchingHeadingsQuestion } from "@/components/practice/questions/MatchingHeadingsQuestion";
import { ReadingMcqQuestion } from "@/components/practice/questions/ReadingMcqQuestion";
import { ListeningGapFillQuestion } from "@/components/practice/questions/ListeningGapFillQuestion";
import { getCorrectAnswerDisplay } from "@/lib/engine/grade";
import type { ManagedQuestionItem } from "@/lib/questions-codec";

interface DraftReviewQueueProps {
  drafts: ManagedQuestionItem[];
  busy: boolean;
  onApprove: (item: ManagedQuestionItem) => Promise<void>;
  onReject: (item: ManagedQuestionItem) => Promise<void>;
  onEdit: (item: ManagedQuestionItem) => void;
  onGoToBulkImport: () => void;
}

const noop = () => {};

export function DraftReviewQueue({
  drafts,
  busy,
  onApprove,
  onReject,
  onEdit,
  onGoToBulkImport,
}: DraftReviewQueueProps) {
  const [index, setIndex] = useState(0);

  if (drafts.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center dark:border-neutral-800 dark:bg-[#141414]">
        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h2 className="mt-4 font-serif text-lg font-semibold text-neutral-950 dark:text-white">
          Review queue is clear
        </h2>
        <p className="mx-auto mt-1.5 max-w-md font-sans text-sm text-neutral-500 dark:text-neutral-400">
          Import AI-generated JSON batches as <strong>Draft</strong> in Bulk
          JSON to inspect them here one by one before publishing.
        </p>
        <button
          type="button"
          onClick={onGoToBulkImport}
          className="mt-5 cursor-pointer rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
        >
          Import Draft Batch
        </button>
      </div>
    );
  }

  const safeIdx = Math.min(index, drafts.length - 1);
  const current = drafts[safeIdx];
  const q = current.question;

  const selectedForPreview =
    q.type === "tfng"
      ? q.answer
      : q.type === "mcq" || q.type === "reading-mcq"
      ? q.answerId
      : q.type === "cloze"
      ? q.answer
      : q.type === "punctuation"
      ? q.answer
      : q.type === "sentence-completion" || q.type === "listening-gapfill"
      ? q.acceptedAnswers[0]
      : q.answerId;

  return (
    <section className="mt-6 space-y-5">
      {/* Queue Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-3.5 font-sans dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-semibold text-neutral-950 tabular-nums dark:text-white">
            Draft {safeIdx + 1} / {drafts.length}
          </span>
          <span>·</span>
          <span className="font-mono text-neutral-700 dark:text-neutral-300">
            {q.id}
          </span>
          <span>·</span>
          <span>
            {current.unitSlug} / {current.lessonSlug}
          </span>
          <span>·</span>
          <span>{q.skillTag}</span>
          <span>·</span>
          <span>
            {q.difficulty === "foundation"
              ? "Foundation"
              : q.difficulty === "band-7"
              ? "Intermediate"
              : "Advanced"}
          </span>
        </div>

        <button
          type="button"
          disabled={drafts.length <= 1}
          onClick={() => setIndex((i) => (i + 1) % drafts.length)}
          className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-40 dark:text-neutral-400 dark:hover:text-white"
        >
          <span>Skip</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Live Student-View Preview */}
      <div className="font-sans">
        {q.type === "tfng" && (
          <TfngQuestion
            question={q}
            selected={selectedForPreview}
            isChecked={true}
            onSelect={noop}
          />
        )}
        {q.type === "mcq" && (
          <McqQuestion
            question={q}
            selected={selectedForPreview}
            isChecked={true}
            onSelect={noop}
          />
        )}
        {q.type === "cloze" && (
          <ClozeQuestion
            question={q}
            selected={selectedForPreview}
            isChecked={true}
            onSelect={noop}
          />
        )}
        {q.type === "punctuation" && (
          <PunctuationQuestion
            question={q}
            selected={selectedForPreview}
            isChecked={true}
            onSelect={noop}
          />
        )}
        {q.type === "sentence-completion" && (
          <SentenceCompletionQuestion
            question={q}
            value={selectedForPreview}
            isChecked={true}
            onChange={noop}
          />
        )}
        {q.type === "matching-headings" && (
          <MatchingHeadingsQuestion
            question={q}
            selected={selectedForPreview}
            isChecked={true}
            onSelect={noop}
          />
        )}
        {q.type === "reading-mcq" && (
          <ReadingMcqQuestion
            question={q}
            selected={selectedForPreview}
            isChecked={true}
            onSelect={noop}
          />
        )}
        {q.type === "listening-gapfill" && (
          <ListeningGapFillQuestion
            question={q}
            value={selectedForPreview}
            isChecked={true}
            onChange={noop}
          />
        )}
      </div>

      {/* Answer, Hints, Explanation */}
      <div className="grid gap-5 rounded-xl border border-neutral-200 bg-white p-5 font-sans sm:grid-cols-2 dark:border-neutral-800 dark:bg-[#141414]">
        <div>
          <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
            Answer &amp; Explanation
          </p>
          <p className="mt-1.5 text-sm font-semibold text-neutral-950 dark:text-white">
            {getCorrectAnswerDisplay(q)}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
            {q.explanation}
          </p>
        </div>

        <div>
          <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
            Hints ({q.hints.length})
          </p>
          <ul className="mt-1.5 space-y-1 text-sm text-neutral-600 dark:text-neutral-300">
            {q.hints.map((h, i) => (
              <li key={i}>
                <span className="font-medium text-neutral-400">{i + 1}.</span>{" "}
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Editorial Decision Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          disabled={busy}
          onClick={() => void onReject(current)}
          className="cursor-pointer rounded-lg px-3 py-2 text-xs font-medium text-neutral-500 transition-colors hover:text-rose-600 disabled:opacity-50 dark:text-neutral-400 dark:hover:text-rose-400"
        >
          Reject &amp; Delete
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => onEdit(current)}
            className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:text-neutral-950 disabled:opacity-50 dark:border-neutral-800 dark:bg-[#141414] dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:text-white"
          >
            Edit
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => void onApprove(current)}
            className="cursor-pointer rounded-lg bg-neutral-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:opacity-50 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200"
          >
            Approve &amp; Publish
          </button>
        </div>
      </div>
    </section>
  );
}

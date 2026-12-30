"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Lightbulb,
  Pencil,
  SkipForward,
  Sparkles,
  Trash2,
} from "lucide-react";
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
      <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-base font-bold text-slate-900">
          Review queue is clear
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500">
          Import AI-generated JSON batches as <strong>Draft</strong> in Bulk
          JSON Import to inspect them here one by one before publishing to
          students.
        </p>
        <button
          type="button"
          onClick={onGoToBulkImport}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-xs hover:bg-blue-700"
        >
          <Sparkles className="h-4 w-4" />
          <span>Import Draft Batch</span>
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
    <section className="mt-5 space-y-4">
      {/* Queue Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 font-bold text-amber-900">
            Draft {safeIdx + 1} of {drafts.length}
          </span>
          <span className="font-mono font-semibold text-slate-700">{q.id}</span>
          <span className="text-slate-400">·</span>
          <span className="font-semibold text-slate-800">
            {current.unitSlug} / {current.lessonSlug}
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-600">{q.skillTag}</span>
          <span className="rounded-full bg-white px-2 py-0.5 font-medium text-slate-600 ring-1 ring-slate-200">
            {q.difficulty}
          </span>
        </div>

        <button
          type="button"
          disabled={drafts.length <= 1}
          onClick={() => setIndex((i) => (i + 1) % drafts.length)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Skip</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Live Student-View Preview (with answer & evidence revealed) */}
      <div>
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

      {/* Quality Check Card: Answer, Hints, Explanation */}
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold tracking-wide text-emerald-700 uppercase">
            Correct Answer &amp; Explanation
          </p>
          <p className="mt-1.5 text-sm font-bold text-slate-900">
            {getCorrectAnswerDisplay(q)}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700">
            {q.explanation}
          </p>
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-amber-700 uppercase">
            <Lightbulb className="h-3.5 w-3.5" />
            <span>Hints ({q.hints.length})</span>
          </p>
          <ul className="mt-1.5 space-y-1 text-sm text-slate-700">
            {q.hints.map((h, i) => (
              <li key={i}>
                <span className="font-semibold text-slate-500">{i + 1}.</span>{" "}
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Editorial Decision Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <button
          type="button"
          disabled={busy}
          onClick={() => void onReject(current)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 hover:bg-rose-100 disabled:opacity-60"
        >
          <Trash2 className="h-4 w-4" />
          <span>Reject &amp; Delete</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={busy}
            onClick={() => onEdit(current)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={() => void onApprove(current)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-emerald-700 disabled:opacity-60"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Approve &amp; Publish</span>
          </button>
        </div>
      </div>
    </section>
  );
}

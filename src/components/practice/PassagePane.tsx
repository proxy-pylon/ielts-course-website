import { BookOpen } from "lucide-react";
import { getEvidenceSegments } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { TfngQuestion } from "@/types";

interface PassagePaneProps {
  question: TfngQuestion;
  showEvidence: boolean;
}

export function PassagePane({ question, showEvidence }: PassagePaneProps) {
  const segments = showEvidence
    ? getEvidenceSegments(question.passage, question.evidenceQuote)
    : [{ text: question.passage, highlighted: false }];

  const isNotGiven = question.answer === "NOT GIVEN";

  let offset = 0;
  const segmentsWithOffsets = segments.map((seg) => {
    const start = offset;
    offset += seg.text.length;
    return { ...seg, start };
  });

  return (
    <div className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-neutral-400 uppercase">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Reading Passage</span>
        </div>
        <span className="text-[11px] font-medium tracking-wide text-neutral-400">
          {question.mode === "tfng"
            ? "TRUE / FALSE / NOT GIVEN"
            : "YES / NO / NOT GIVEN"}
        </span>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-neutral-950 sm:text-xl">
        {question.passageTitle}
      </h3>

      <p className="mt-3.5 text-[15.5px] leading-[1.8] text-neutral-800 sm:text-[16px]">
        {segmentsWithOffsets.map((seg, idx) =>
          seg.highlighted ? (
            <mark
              key={idx}
              className={cn(
                "rounded-xs px-1 py-0.5 text-slate-900 transition-colors",
                isNotGiven
                  ? "bg-amber-100 ring-1 ring-amber-300/80"
                  : "bg-emerald-100 ring-1 ring-emerald-300/80"
              )}
            >
              <MineableText
                text={seg.text}
                fullText={question.passage}
                baseOffset={seg.start}
                sourceTitle={question.passageTitle}
              />
            </mark>
          ) : (
            <span key={idx}>
              <MineableText
                text={seg.text}
                fullText={question.passage}
                baseOffset={seg.start}
                sourceTitle={question.passageTitle}
              />
            </span>
          )
        )}
      </p>

      {showEvidence && question.evidenceQuote && (
        <div
          className={cn(
            "mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed",
            isNotGiven
              ? "border-amber-200 bg-amber-50/70 text-amber-900"
              : "border-emerald-200 bg-emerald-50/70 text-emerald-900"
          )}
        >
          <span className="font-semibold">
            {isNotGiven ? "Closest reference highlighted:" : "Evidence highlighted:"}
          </span>{" "}
          {isNotGiven
            ? "The highlighted line is the nearest related point in the passage—notice what the statement claims is missing."
            : "Compare the highlighted text with the statement on the right."}
        </div>
      )}
    </div>
  );
}

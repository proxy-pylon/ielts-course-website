import { BookOpen, CheckCircle2, XCircle } from "lucide-react";
import { getEvidenceSegments } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { MatchingHeadingsQuestion as MatchingHeadingsQuestionType } from "@/types";

interface MatchingHeadingsQuestionProps {
  question: MatchingHeadingsQuestionType;
  selected: string;
  isChecked: boolean;
  onSelect: (headingId: string) => void;
}

export function MatchingHeadingsQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: MatchingHeadingsQuestionProps) {
  const segments = isChecked
    ? getEvidenceSegments(question.paragraph, question.evidenceQuote)
    : [{ text: question.paragraph, highlighted: false }];

  let offset = 0;
  const segmentsWithOffsets = segments.map((seg) => {
    const start = offset;
    offset += seg.text.length;
    return { ...seg, start };
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Paragraph */}
      <div className="lg:col-span-7">
        <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-blue-700 uppercase">
              <BookOpen className="h-4 w-4" />
              <span>{question.passageTitle}</span>
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
              {question.paragraphLabel}
            </span>
          </div>

          <p className="mt-4 font-serif text-[16px] leading-[1.85] text-slate-800 sm:text-[17px]">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-slate-900 ring-1 ring-emerald-300/80"
                >
                  <MineableText
                    text={seg.text}
                    fullText={question.paragraph}
                    baseOffset={seg.start}
                    sourceTitle={question.passageTitle}
                  />
                </mark>
              ) : (
                <span key={idx}>
                  <MineableText
                    text={seg.text}
                    fullText={question.paragraph}
                    baseOffset={seg.start}
                    sourceTitle={question.passageTitle}
                  />
                </span>
              )
            )}
          </p>

          <p className="mt-3 text-[11px] text-slate-400">
            Click any word to save it to your Word Bank.
          </p>

          {isChecked && question.evidenceQuote && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-900">
              <span className="font-semibold">Main idea highlighted:</span>{" "}
              Match the heading to the overall theme of the paragraph rather
              than a single minor detail.
            </div>
          )}
        </div>
      </div>

      {/* Right: List of Headings */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            {question.prompt}
          </p>

          <div
            className="mt-4 space-y-2.5"
            role="radiogroup"
            aria-label="List of headings"
          >
            {question.headings.map((heading) => {
              const isSelected = selected === heading.id;
              const isCorrectHeading = heading.id === question.answerId;

              let stateStyle =
                "border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/40";
              if (!isChecked && isSelected) {
                stateStyle =
                  "border-blue-600 bg-blue-50/70 ring-1 ring-blue-600";
              } else if (isChecked && isCorrectHeading) {
                stateStyle =
                  "border-emerald-500 bg-emerald-50/80 ring-1 ring-emerald-500";
              } else if (isChecked && isSelected && !isCorrectHeading) {
                stateStyle =
                  "border-rose-400 bg-rose-50/80 ring-1 ring-rose-400";
              } else if (isChecked) {
                stateStyle = "border-slate-200 bg-slate-50/40 opacity-70";
              }

              return (
                <button
                  key={heading.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isChecked}
                  onClick={() => onSelect(heading.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                    stateStyle,
                    !isChecked && "cursor-pointer"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md border px-1.5 font-serif text-xs font-bold",
                      !isChecked && isSelected
                        ? "border-blue-600 bg-blue-600 text-white"
                        : isChecked && isCorrectHeading
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : isChecked && isSelected && !isCorrectHeading
                        ? "border-rose-600 bg-rose-600 text-white"
                        : "border-slate-300 bg-slate-50 text-slate-700"
                    )}
                  >
                    {heading.id}
                  </span>
                  <span className="flex-1 text-sm leading-snug font-medium text-slate-800">
                    {heading.text}
                  </span>
                  {isChecked && isCorrectHeading && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {isChecked && isSelected && !isCorrectHeading && (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

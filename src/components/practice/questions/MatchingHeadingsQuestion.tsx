import { CheckCircle2, XCircle } from "lucide-react";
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
        <div className="flex h-full flex-col border border-neutral-300/90 bg-[#fdfcf9] p-6 sm:p-7 dark:border-neutral-800 dark:bg-[#141413]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-neutral-950 sm:text-xl dark:text-white">
              {question.passageTitle}
            </h3>
            <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500">
              {question.paragraphLabel}
            </span>
          </div>

          <p className="mt-3.5 text-[15.5px] leading-[1.8] text-neutral-800 sm:text-[16px] dark:text-neutral-200">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-neutral-950 ring-1 ring-emerald-300/80 dark:bg-emerald-900/60 dark:text-emerald-50 dark:ring-emerald-700/80"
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

          {isChecked && question.evidenceQuote && (
            <div className="mt-4 border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200">
              <span className="font-semibold">Main idea highlighted:</span>{" "}
              Match the heading to the overall theme of the paragraph rather
              than a single minor detail.
            </div>
          )}
        </div>
      </div>

      {/* Right: List of Headings */}
      <div className="flex flex-col justify-between border border-neutral-300/90 bg-[#fdfcf9] p-6 sm:p-7 lg:col-span-5 dark:border-neutral-800 dark:bg-[#141413]">
        <div>
          <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase dark:text-neutral-500">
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
                "border-neutral-300/80 bg-transparent hover:border-neutral-900 hover:bg-neutral-100/50 dark:border-neutral-800 dark:bg-transparent dark:hover:border-neutral-500 dark:hover:bg-neutral-900";
              if (!isChecked && isSelected) {
                stateStyle =
                  "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900 dark:border-neutral-200 dark:bg-neutral-900 dark:ring-neutral-200";
              } else if (isChecked && isCorrectHeading) {
                stateStyle =
                  "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500 dark:border-emerald-600 dark:bg-emerald-950/40 dark:ring-emerald-600";
              } else if (isChecked && isSelected && !isCorrectHeading) {
                stateStyle =
                  "border-rose-400 bg-rose-50/70 ring-1 ring-rose-400 dark:border-rose-600 dark:bg-rose-950/40 dark:ring-rose-600";
              } else if (isChecked) {
                stateStyle =
                  "border-neutral-200 bg-neutral-50/40 opacity-65 dark:border-neutral-800 dark:bg-neutral-900/40";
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
                    "flex w-full items-start gap-3 border p-3.5 text-left transition-all",
                    stateStyle,
                    !isChecked && "cursor-pointer"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 min-w-6 shrink-0 items-center justify-center border px-1.5 font-serif text-xs font-semibold",
                      !isChecked && isSelected
                        ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-100 dark:bg-neutral-100 dark:text-neutral-950"
                        : isChecked && isCorrectHeading
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : isChecked && isSelected && !isCorrectHeading
                        ? "border-rose-600 bg-rose-600 text-white"
                        : "border-neutral-300 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400"
                    )}
                  >
                    {heading.id}
                  </span>
                  <span className="flex-1 text-sm leading-snug font-medium text-neutral-800 dark:text-neutral-200">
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

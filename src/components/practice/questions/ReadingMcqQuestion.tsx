import { BookOpen, CheckCircle2, XCircle } from "lucide-react";
import { getEvidenceSegments } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { ReadingMcqQuestion as ReadingMcqQuestionType } from "@/types";

interface ReadingMcqQuestionProps {
  question: ReadingMcqQuestionType;
  selected: string;
  isChecked: boolean;
  onSelect: (choiceId: string) => void;
}

const LETTERS = ["A", "B", "C", "D"];

export function ReadingMcqQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: ReadingMcqQuestionProps) {
  const segments = isChecked
    ? getEvidenceSegments(question.passage, question.evidenceQuote)
    : [{ text: question.passage, highlighted: false }];

  let offset = 0;
  const segmentsWithOffsets = segments.map((seg) => {
    const start = offset;
    offset += seg.text.length;
    return { ...seg, start };
  });

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Reading Passage */}
      <div className="lg:col-span-7">
        <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-3 text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            <BookOpen className="h-4 w-4" />
            <span>Reading Passage</span>
          </div>

          <h3 className="mt-4 font-serif text-lg font-semibold text-neutral-950 sm:text-xl">
            {question.passageTitle}
          </h3>

          <p className="mt-3 font-serif text-[16px] leading-[1.85] text-neutral-800 sm:text-[17px]">
            {segmentsWithOffsets.map((seg, idx) =>
              seg.highlighted ? (
                <mark
                  key={idx}
                  className="rounded-xs bg-emerald-100 px-1 py-0.5 text-slate-900 ring-1 ring-emerald-300/80"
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

          {isChecked && question.evidenceQuote && (
            <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-900">
              <span className="font-semibold">Key evidence highlighted:</span>{" "}
              Compare how the writer expresses this point with the paraphrase in
              the correct option.
            </div>
          )}
        </div>
      </div>

      {/* Right: IELTS Multiple Choice */}
      <div className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 lg:col-span-5">
        <div>
          <p className="text-xs font-semibold tracking-wide text-neutral-500 uppercase">
            Choose the correct letter, A, B, C or D.
          </p>

          <h4 className="mt-3 text-base font-semibold leading-snug text-neutral-950">
            {question.prompt}
          </h4>

          <div
            className="mt-4 space-y-2.5"
            role="radiogroup"
            aria-label="Reading multiple choice options"
          >
            {question.choices.map((choice, idx) => {
              const isSelected = selected === choice.id;
              const isCorrectChoice = choice.id === question.answerId;

              let stateStyle =
                "border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50/70";
              if (!isChecked && isSelected) {
                stateStyle =
                  "border-neutral-900 bg-neutral-50 ring-1 ring-neutral-900";
              } else if (isChecked && isCorrectChoice) {
                stateStyle =
                  "border-emerald-500 bg-emerald-50/70 ring-1 ring-emerald-500";
              } else if (isChecked && isSelected && !isCorrectChoice) {
                stateStyle =
                  "border-rose-400 bg-rose-50/70 ring-1 ring-rose-400";
              } else if (isChecked) {
                stateStyle = "border-neutral-200 bg-neutral-50/40 opacity-65";
              }

              return (
                <button
                  key={choice.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isChecked}
                  onClick={() => onSelect(choice.id)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                    stateStyle,
                    !isChecked && "cursor-pointer"
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                      !isChecked && isSelected
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : isChecked && isCorrectChoice
                        ? "border-emerald-600 bg-emerald-600 text-white"
                        : isChecked && isSelected && !isCorrectChoice
                        ? "border-rose-600 bg-rose-600 text-white"
                        : "border-neutral-300 bg-neutral-50 text-neutral-700"
                    )}
                  >
                    {LETTERS[idx] ?? choice.id.toUpperCase()}
                  </span>
                  <span className="flex-1 text-sm leading-snug font-medium text-neutral-800">
                    {choice.text}
                  </span>
                  {isChecked && isCorrectChoice && (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {isChecked && isSelected && !isCorrectChoice && (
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

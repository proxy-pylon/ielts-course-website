import { CheckCircle2, XCircle } from "lucide-react";
import { formatPunctuatedSentence } from "@/lib/engine/grade";
import { MineableText } from "@/components/vocab/MineableText";
import { cn } from "@/lib/utils";
import type { PunctuationQuestion as PunctuationQuestionType } from "@/types";

interface PunctuationQuestionProps {
  question: PunctuationQuestionType;
  selected: string | null;
  isChecked: boolean;
  onSelect: (value: string) => void;
}

export function PunctuationQuestion({
  question,
  selected,
  isChecked,
  onSelect,
}: PunctuationQuestionProps) {
  const hasSelection = selected !== null;
  const isCorrect = selected === question.answer;
  const fullSentence = formatPunctuatedSentence(
    question.beforeSlot,
    isChecked ? question.answer : selected ?? "",
    question.afterSlot
  );

  const renderSlotChip = (value: string | null) => {
    if (value === null) return " ? ";
    if (value === "") return "∅";
    return value;
  };

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-neutral-200 bg-white p-6 sm:p-8">
      <p className="text-xs font-medium tracking-wide text-neutral-400 uppercase">
        {question.prompt}
      </p>

      {/* Interactive live sentence preview */}
      <div className="mt-4 border-b border-neutral-100 pb-6">
        <p className="font-serif text-lg leading-[1.95] text-neutral-950 sm:text-xl">
          <span>
            <MineableText
              text={question.beforeSlot}
              fullText={fullSentence}
              baseOffset={0}
              sourceTitle={question.skillTag}
            />
          </span>
          <span
            className={cn(
              "mx-1 inline-flex min-w-8 items-center justify-center rounded-md border px-2 py-0.5 font-mono text-base font-bold transition-all",
              !hasSelection &&
                "border-dashed border-neutral-400 bg-white text-neutral-500",
              hasSelection &&
                !isChecked &&
                "border-neutral-900 bg-neutral-900 text-white",
              isChecked &&
                isCorrect &&
                "border-emerald-600 bg-emerald-100 text-emerald-900",
              isChecked &&
                !isCorrect &&
                "border-rose-500 bg-rose-100 text-rose-900 line-through"
            )}
          >
            {renderSlotChip(selected)}
          </span>
          {isChecked && !isCorrect && (
            <span className="mr-1 inline-flex min-w-8 items-center justify-center rounded-md border border-emerald-600 bg-emerald-100 px-2 py-0.5 font-mono text-base font-bold text-emerald-900">
              {renderSlotChip(question.answer)}
            </span>
          )}
          <span>
            <MineableText
              text={question.afterSlot}
              fullText={fullSentence}
              baseOffset={Math.max(0, fullSentence.indexOf(question.afterSlot))}
              sourceTitle={question.skillTag}
            />
          </span>
        </p>
        <p className="mt-3 text-xs text-slate-500">
          Select an option below to preview how the punctuation affects the sentence rhythm.
        </p>
      </div>

      {/* Punctuation options */}
      <div
        className="mt-6 grid gap-3 sm:grid-cols-2"
        role="radiogroup"
        aria-label="Punctuation choices"
      >
        {question.options.map((opt) => {
          const isSelected = selected === opt.value;
          const isCorrectOption = opt.value === question.answer;

          let stateStyle =
            "border-neutral-200 bg-white text-neutral-800 hover:border-neutral-400 hover:bg-neutral-50/70";
          if (!isChecked && isSelected) {
            stateStyle =
              "border-neutral-900 bg-neutral-50 text-neutral-950 ring-1 ring-neutral-900";
          } else if (isChecked && isCorrectOption) {
            stateStyle =
              "border-emerald-500 bg-emerald-50/70 text-emerald-950 ring-1 ring-emerald-500";
          } else if (isChecked && isSelected && !isCorrectOption) {
            stateStyle =
              "border-rose-400 bg-rose-50/70 text-rose-950 ring-1 ring-rose-400";
          } else if (isChecked) {
            stateStyle = "border-neutral-200 bg-neutral-50/40 text-neutral-500 opacity-65";
          }

          return (
            <button
              key={opt.label}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isChecked}
              onClick={() => onSelect(opt.value)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-all sm:text-base",
                stateStyle,
                !isChecked && "cursor-pointer"
              )}
            >
              <span>{opt.label}</span>
              {isChecked && isCorrectOption && (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
              )}
              {isChecked && isSelected && !isCorrectOption && (
                <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
